import { useCallback, useEffect, useRef, useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/useAuth";
import { useProjectContext } from "@/hooks/useProjectContext";
import {
  accessLevelForScore,
  emptyWorkbook,
  freezeRound,
  parseWorkbook,
  type WorkbookData,
} from "@/lib/course";

type SaveState = "idle" | "saving" | "saved" | "error";
type Pending = { userId: string; projectKey: string; data: WorkbookData };

/** The learner's workshop answers, one workbook per course and active project. */
export function useCourseWorkbook(slug: string) {
  const { user, loading: authLoading } = useAuth();
  const { active, loading: projectLoading } = useProjectContext();
  const queryClient = useQueryClient();
  const userId = user?.id ?? null;
  const projectKey = active?.projectId ?? "";
  const scope = `${userId}:${projectKey}`;
  const queryKey = ["course-workbook", slug, userId, projectKey];

  const query = useQuery({
    queryKey,
    enabled: !!userId && !projectLoading,
    queryFn: async () => {
      const { data, error } = await supabase
        .from("course_workbooks")
        .select("data")
        .eq("user_id", userId!)
        .eq("course_slug", slug)
        .eq("project_key", projectKey)
        .maybeSingle();
      if (error) throw error;
      return parseWorkbook(data?.data);
    },
  });

  const [draft, setDraft] = useState<{ scope: string; data: WorkbookData }>();
  const [saveState, setSaveState] = useState<SaveState>("idle");
  const pending = useRef<Pending | null>(null);
  const timer = useRef<number>();
  const data = draft?.scope === scope ? draft.data : query.data ?? emptyWorkbook();
  // Signed-in learners must not type before their saved answers arrive.
  const ready = !authLoading && (!userId || query.isSuccess);

  const flush = useCallback(async () => {
    window.clearTimeout(timer.current);
    const job = pending.current;
    if (!job) return;
    pending.current = null;
    setSaveState("saving");
    const { error } = await supabase.from("course_workbooks").upsert(
      { user_id: job.userId, course_slug: slug, project_key: job.projectKey, data: job.data as never },
      { onConflict: "user_id,course_slug,project_key" },
    );
    if (error) {
      setSaveState("error");
      return;
    }
    queryClient.setQueryData(["course-workbook", slug, job.userId, job.projectKey], job.data);
    setSaveState("saved");
  }, [slug, queryClient]);

  // Save what is still waiting when the learner leaves the course or switches project.
  useEffect(() => () => void flush(), [scope, flush]);

  const commit = (next: WorkbookData) => {
    setDraft({ scope, data: next });
    if (!userId) return;
    pending.current = { userId, projectKey, data: next };
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => void flush(), 1200);
  };

  return {
    data,
    ready,
    loadFailed: query.isError,
    signedIn: !!userId,
    saveState,
    setAnswer: (field: string, value: string) =>
      commit({ ...data, current: { ...data.current, [field]: value } }),
    freeze: () => commit(freezeRound(data, new Date().toISOString())),
    retry: () => {
      if (userId) commit(data);
    },
  };
}

/** Records and reads the learner's success in a course (formations + formation_completions). */
export function useCourseCompletion(slug: string) {
  const { user } = useAuth();
  const queryClient = useQueryClient();
  const queryKey = ["course-completion", slug, user?.id ?? null];

  const findFormation = async () => {
    const { data, error } = await supabase
      .from("formations")
      .select("id, domain")
      .eq("slug", slug)
      .maybeSingle();
    if (error) throw error;
    if (!data) throw new Error("Formation introuvable dans le catalogue.");
    return data;
  };

  const completion = useQuery({
    queryKey,
    enabled: !!user,
    queryFn: async () => {
      const formation = await findFormation();
      const { data, error } = await supabase
        .from("formation_completions")
        .select("score, completed_at")
        .eq("user_id", user!.id)
        .eq("formation_id", formation.id)
        .maybeSingle();
      if (error) throw error;
      return data;
    },
  });

  const record = useMutation({
    mutationFn: async (score: number) => {
      const formation = await findFormation();
      const { error } = await supabase.from("formation_completions").insert({
        user_id: user!.id,
        formation_id: formation.id,
        domain: formation.domain,
        score,
        access_level: accessLevelForScore(score),
      });
      // 23505: already recorded by an earlier success, which stays.
      if (error && error.code !== "23505") throw error;
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey }),
  });

  return { completion: completion.data ?? null, record };
}
