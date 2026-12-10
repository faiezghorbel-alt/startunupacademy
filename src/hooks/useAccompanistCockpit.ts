import { useMemo } from "react";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import {
  activeDeals,
  followedStartups,
  labelPassRate,
  staleItems,
  type AccompanistRole,
  type Tracked,
} from "@/lib/accompanistCockpit";

interface Args {
  userId: string | null;
  role: AccompanistRole;
  /** Funding program used as cohort filter; null = everything. */
  programId: string | null;
}

/**
 * Indicators of the support cockpit. Every query runs with the signed-in user's own access:
 * an administrator sees the whole platform, anyone else the records they own or that are public.
 */
export function useAccompanistCockpit({ userId, role, programId }: Args) {
  const programs = useQuery({
    queryKey: ["accompanist", "programs"],
    enabled: !!userId,
    queryFn: async () => {
      const { data, error } = await supabase.from("funding_programs").select("id,name,organization").eq("is_active", true).order("name");
      if (error) throw error;
      return data || [];
    },
  });

  // Founders who applied to the selected program: the cohort.
  const cohort = useQuery({
    queryKey: ["accompanist", "cohort", programId],
    enabled: !!userId && !!programId,
    queryFn: async () => {
      const { data, error } = await supabase.from("funding_applications").select("user_id").eq("program_id", programId!);
      if (error) throw error;
      return Array.from(new Set((data || []).map((a) => a.user_id)));
    },
  });
  const cohortUserIds: string[] | null = programId ? cohort.data ?? [] : null;

  const tracked = useQuery({
    queryKey: ["accompanist", "tracked", role, userId],
    enabled: !!userId,
    queryFn: async (): Promise<Tracked[]> => {
      if (role === "mentor") {
        const { data: mentor } = await supabase.from("mentors").select("id").eq("user_id", userId!).maybeSingle();
        if (!mentor) return [];
        const { data, error } = await supabase.from("mentor_sessions").select("startup_user_id,scheduled_at,status").eq("mentor_id", mentor.id);
        if (error) throw error;
        // One item per startup, dated by its latest session that was not cancelled.
        const latest = new Map<string, string | null>();
        (data || []).forEach((s: any) => {
          const prev = latest.get(s.startup_user_id) ?? null;
          const date: string | null = s.status === "cancelled" ? null : s.scheduled_at;
          latest.set(s.startup_user_id, date && (!prev || date > prev) ? date : prev);
        });
        return Array.from(latest, ([ownerId, lastActivity]) => ({ id: ownerId, ownerId, lastActivity }));
      }
      if (role === "investor") {
        const { data, error } = await supabase.from("deal_room_deals").select("id,user_id,pipeline_stage,updated_at");
        if (error) throw error;
        return activeDeals(data || []).map((d) => ({ id: d.id, ownerId: d.user_id, lastActivity: d.updated_at }));
      }
      const { data, error } = await supabase.from("incubation_projects").select("id,user_id,updated_at");
      if (error) throw error;
      return (data || []).map((p) => ({ id: p.id, ownerId: p.user_id, lastActivity: p.updated_at }));
    },
  });

  const legal = useQuery({
    queryKey: ["accompanist", "legal", userId],
    enabled: !!userId,
    queryFn: async () => {
      const { data, error } = await supabase
        .from("startup_legal_compliance")
        .select("user_id,startup_act_labeled,startup_act_application_date,startup_act_verified");
      if (error) throw error;
      return data || [];
    },
  });

  const deals = useQuery({
    queryKey: ["accompanist", "deals", userId],
    enabled: !!userId,
    queryFn: async () => {
      const { data, error } = await supabase.from("deal_room_deals").select("id,user_id,pipeline_stage");
      if (error) throw error;
      return data || [];
    },
  });

  const kpis = useMemo(() => {
    const inCohort = (ownerId: string) => !cohortUserIds || cohortUserIds.includes(ownerId);
    const items = (tracked.data || []).filter((i) => inCohort(i.ownerId));
    const owners = new Set(items.map((i) => i.ownerId));
    // Label rate on the followed startups; on every visible file when none is followed yet.
    const files = (legal.data || []).filter((r) => (owners.size ? owners.has(r.user_id) : inCohort(r.user_id)));
    return {
      followed: followedStartups(items),
      alerts: staleItems(items).length,
      label: labelPassRate(files),
      deals: activeDeals(deals.data).filter((d) => inCohort(d.user_id)).length,
    };
  }, [tracked.data, legal.data, deals.data, cohortUserIds]);

  return {
    programs: programs.data || [],
    cohortUserIds,
    kpis,
    loading: programs.isLoading || tracked.isLoading || legal.isLoading || deals.isLoading || (!!programId && cohort.isLoading),
    failed: programs.isError || tracked.isError || legal.isError || deals.isError || cohort.isError,
  };
}
