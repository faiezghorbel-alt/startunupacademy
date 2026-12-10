import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { Trash2 } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { modeConfig, type CopilotMode } from "@/lib/aiCopilot";
import { useProjectRecommendations } from "@/hooks/useProjectRecommendations";

/** Recommendations saved with "Insérer dans mon projet", for the active project. */
export default function SavedRecommendations() {
  const { items, loading, remove, project, signedIn } = useProjectRecommendations();

  if (!signedIn) return <p className="text-sm text-muted-foreground">Connectez-vous pour retrouver les recommandations enregistrées dans vos projets.</p>;
  if (!project) return <p className="text-sm text-muted-foreground">Créez ou sélectionnez un projet pour y enregistrer des recommandations.</p>;
  if (loading) return <Skeleton className="h-24 w-full" />;
  if (items.length === 0)
    return (
      <p className="text-sm text-muted-foreground">
        Aucune recommandation enregistrée pour « {project.name} ». Dans le Copilote IA, utilisez « Insérer dans mon projet » sous une réponse.
      </p>
    );

  return (
    <ul className="space-y-3">
      {items.map((r) => (
        <li key={r.id} className="rounded-lg border border-border bg-card p-3" data-testid="saved-recommendation">
          <div className="mb-2 flex items-start justify-between gap-2">
            <div className="min-w-0">
              <p className="text-xs font-semibold text-primary">{modeConfig(r.mode as CopilotMode).label}</p>
              <p className="text-xs text-muted-foreground">
                {new Date(r.created_at).toLocaleDateString("fr-FR", { day: "numeric", month: "long", year: "numeric" })}
                {r.prompt ? ` · ${r.prompt}` : ""}
              </p>
            </div>
            <Button
              variant="ghost"
              size="icon"
              className="h-9 w-9 shrink-0"
              aria-label="Retirer cette recommandation"
              disabled={remove.isPending}
              onClick={() => remove.mutate(r.id, { onError: () => toast.error("La recommandation n'a pas pu être retirée.") })}
            >
              <Trash2 className="h-4 w-4" />
            </Button>
          </div>
          <div className="copilot-markdown">
            <ReactMarkdown remarkPlugins={[remarkGfm]}>{r.content}</ReactMarkdown>
          </div>
        </li>
      ))}
    </ul>
  );
}
