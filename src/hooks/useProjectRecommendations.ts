import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/useAuth";
import { useProjectContext } from "@/hooks/useProjectContext";

export interface ProjectRecommendation {
  id: string;
  mode: string;
  prompt: string | null;
  content: string;
  created_at: string;
}

/** AI recommendations saved in the active project ("Insérer dans mon projet"). */
export function useProjectRecommendations() {
  const { user } = useAuth();
  const { active } = useProjectContext();
  const qc = useQueryClient();
  const userId = user?.id ?? null;
  const projectId = active?.projectId ?? null;
  const key = ["project-ai-recommendations", userId, projectId];

  const list = useQuery({
    queryKey: key,
    enabled: !!userId && !!projectId,
    queryFn: async () => {
      const { data, error } = await supabase
        .from("project_ai_recommendations")
        .select("id,mode,prompt,content,created_at")
        .eq("project_id", projectId!)
        .order("created_at", { ascending: false });
      if (error) throw error;
      return (data || []) as ProjectRecommendation[];
    },
  });

  const save = useMutation({
    mutationFn: async (input: { mode: string; prompt: string | null; content: string }) => {
      if (!userId || !active) throw new Error("Connectez-vous et choisissez un projet pour enregistrer.");
      const { error } = await supabase.from("project_ai_recommendations").insert({
        user_id: userId,
        project_id: active.projectId,
        project_source: active.source,
        project_name: active.name,
        mode: input.mode,
        prompt: input.prompt,
        content: input.content.slice(0, 20000),
      });
      if (error) throw error;
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: key }),
  });

  const remove = useMutation({
    mutationFn: async (id: string) => {
      const { error } = await supabase.from("project_ai_recommendations").delete().eq("id", id);
      if (error) throw error;
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: key }),
  });

  return { canSave: !!userId && !!active, signedIn: !!userId, project: active, items: list.data ?? [], loading: list.isLoading && !!projectId && !!userId, save, remove };
}
