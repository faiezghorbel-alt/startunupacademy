import { useMemo } from "react";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/useAuth";
import { useProjectContext } from "@/hooks/useProjectContext";
import { computeMatchScore, MATCH_THRESHOLD } from "@/lib/fundingMatch";
import {
  dealRoomReadiness,
  experimentProgress,
  journeyStats,
  nextBestAction,
  projectDeliverables,
  startupActEligibility,
} from "@/lib/founderWorkspace";

const db = supabase as any;

/** Everything the founder cockpit shows, keyed on the active project so a switch refreshes it all. */
export function useFounderWorkspace() {
  const { user, loading: authLoading } = useAuth();
  const { loading: projectsLoading, projects, active, setActiveId } = useProjectContext();
  const userId = user?.id ?? null;
  const projectId = active?.projectId ?? null;

  const journey = useQuery({
    queryKey: ["founder-workspace", "journey", userId],
    enabled: !!userId,
    queryFn: async () => {
      const { data, error } = await supabase
        .from("startup_journey_progress")
        .select("phase_id,milestone_id,completed")
        .eq("user_id", userId!);
      if (error) throw error;
      return (data || []).filter((r: any) => r.completed).map((r: any) => `${r.phase_id}:${r.milestone_id}`);
    },
  });

  const legal = useQuery({
    queryKey: ["founder-workspace", "legal", userId],
    enabled: !!userId,
    queryFn: async () => {
      const { data, error } = await supabase.rpc("get_startup_legal_status", { _user_id: userId! });
      if (error) throw error;
      return ((data?.[0] as unknown) as Record<string, unknown>) || null;
    },
  });

  // The validation tools work on an MVP Validator project: the active one, or the one with the same name.
  const mvpProject = useQuery({
    queryKey: ["founder-workspace", "mvp-project", userId, projectId, active?.source, active?.name],
    enabled: !!userId && !!active,
    queryFn: async () => {
      const { data, error } = await db.from("mvp_validator_projects").select("*").eq("user_id", userId);
      if (error) throw error;
      const list = (data || []) as any[];
      if (active!.source === "mvp") return list.find((p) => p.id === active!.projectId) || null;
      const name = active!.name.trim().toLowerCase();
      return list.find((p) => (p.name || "").trim().toLowerCase() === name) || null;
    },
  });
  const mvpId: string | null = mvpProject.data?.id ?? null;

  const experiments = useQuery({
    queryKey: ["founder-workspace", "experiments", mvpId],
    enabled: !!mvpId,
    queryFn: async () => {
      const { data, error } = await db.from("mvp_test_results").select("status").eq("project_id", mvpId);
      if (error) throw error;
      return (data || []) as Array<{ status: string | null }>;
    },
  });

  const team = useQuery({
    queryKey: ["founder-workspace", "team", mvpId],
    enabled: !!mvpId,
    queryFn: async () => {
      const { data, error } = await db.from("mvp_team_members").select("id,name,role").eq("project_id", mvpId).order("created_at");
      if (error) throw error;
      return (data || []) as Array<{ id: string; name: string | null; role: string | null }>;
    },
  });

  const dossier = useQuery({
    queryKey: ["founder-workspace", "dossier", userId],
    enabled: !!userId,
    queryFn: async () => {
      const [docs, apps, prof] = await Promise.all([
        supabase.from("deal_room_documents").select("id,category").eq("user_id", userId!),
        supabase.from("funding_applications").select("id").eq("user_id", userId!),
        supabase.from("profiles").select("wilaya").eq("user_id", userId!).maybeSingle(),
      ]);
      if (docs.error) throw docs.error;
      if (apps.error) throw apps.error;
      return { docs: docs.data || [], applications: apps.data?.length || 0, wilaya: prof.data?.wilaya || null };
    },
  });

  const programs = useQuery({
    queryKey: ["founder-workspace", "programs"],
    enabled: !!userId,
    queryFn: async () => {
      const { data, error } = await supabase.from("funding_programs").select("*").eq("is_active", true).order("name");
      if (error) throw error;
      return data || [];
    },
  });

  const wilaya = dossier.data?.wilaya ?? null;
  const matched = useMemo(() => {
    if (!active) return [];
    const profile = {
      stage: active.productStage || undefined,
      sector: active.sector || undefined,
      wilaya: active.governorate || wilaya || undefined,
      bmValidated: active.bmValidated,
      mvpScore: active.mvpScore,
      capitalStage: active.capitalStage,
    };
    return (programs.data || [])
      .map((p: any) => ({ ...p, _score: computeMatchScore(p, profile) }))
      .filter((p: any) => (p._score ?? 0) >= MATCH_THRESHOLD)
      .sort((a: any, b: any) => (b._score || 0) - (a._score || 0));
  }, [programs.data, active, wilaya]);

  const journeyKeys = journey.data;
  const completed = useMemo(() => new Set<string>(journeyKeys || []), [journeyKeys]);
  const stats = useMemo(() => journeyStats(completed), [completed]);
  const eligibility = useMemo(() => startupActEligibility(legal.data), [legal.data]);
  const fieldTests = useMemo(() => experimentProgress(mvpId ? experiments.data : []), [mvpId, experiments.data]);
  const readiness = useMemo(() => dealRoomReadiness(dossier.data?.docs), [dossier.data]);
  const applications = dossier.data?.applications ?? 0;
  const pitchDocuments = useMemo(() => (dossier.data?.docs || []).filter((d: any) => d.category === "pitch").length, [dossier.data]);
  const deliverables = useMemo(
    () =>
      projectDeliverables({
        project: active ? { id: active.projectId, source: active.source, bmValidated: active.bmValidated } : null,
        legal: eligibility,
        pitchDocuments,
      }),
    [active, eligibility, pitchDocuments]
  );

  const loading =
    authLoading ||
    (!!userId &&
      (projectsLoading || journey.isLoading || legal.isLoading || dossier.isLoading || programs.isLoading ||
        (!!active && mvpProject.isLoading) || (!!mvpId && experiments.isLoading)));

  const action = useMemo(
    () =>
      nextBestAction({
        project: active ? { id: active.projectId, source: active.source, bmValidated: active.bmValidated } : null,
        hasMvpSpace: !!mvpId,
        experiments: fieldTests,
        legal: eligibility,
        dealRoom: readiness,
        matchedPrograms: matched.length,
        applications,
      }),
    [active, mvpId, fieldTests, eligibility, readiness, matched.length, applications]
  );

  return {
    user,
    authLoading,
    loading,
    failed: journey.isError || legal.isError || dossier.isError || programs.isError || mvpProject.isError || experiments.isError || team.isError,
    projects,
    active,
    setActiveId,
    mvpProject: (mvpProject.data as any) || null,
    completed,
    stats,
    eligibility,
    fieldTests,
    readiness,
    matched,
    applications,
    action,
    deliverables,
    team: mvpId ? team.data || [] : [],
    mvpId,
  };
}

export type FounderWorkspaceData = ReturnType<typeof useFounderWorkspace>;
