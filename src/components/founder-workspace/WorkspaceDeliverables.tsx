import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, CheckCircle2, Circle, CircleDot, Download, Users } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Skeleton } from "@/components/ui/skeleton";
import { useToast } from "@/hooks/use-toast";
import { CAPITAL_STAGE_LABEL } from "@/utils/stageTaxonomy";
import type { FounderWorkspaceData } from "@/hooks/useFounderWorkspace";
import { KEY_TEAM_ROLES, projectSummary, teamCoverage, type WorkspaceTab } from "@/lib/founderWorkspace";

const STATE_ICON = { done: CheckCircle2, current: CircleDot, upcoming: Circle } as const;
const STATE_TEXT = { done: "Terminé", current: "À faire maintenant", upcoming: "Ensuite" } as const;

/** Deliverables in order (Lean Canvas, Startup Act, Pitch), key team roles and the project summary export. */
export default function WorkspaceDeliverables({ data, onOpenTab }: { data: FounderWorkspaceData; onOpenTab: (t: WorkspaceTab) => void }) {
  const { toast } = useToast();
  const [exporting, setExporting] = useState(false);
  const { deliverables, team, mvpId, active, loading } = data;
  const coverage = teamCoverage(team);

  const exportSummary = async () => {
    setExporting(true);
    try {
      const sections = projectSummary({
        project: active ? { name: active.name, sector: active.sector, stage: CAPITAL_STAGE_LABEL[active.capitalStage] } : null,
        maturity: data.stats.maturity,
        deliverables,
        legal: data.eligibility,
        experiments: data.fieldTests,
        dealRoom: data.readiness,
        applications: data.applications,
        team,
        nextAction: data.action,
      });
      const { exportProjectSummaryToPDF } = await import("@/utils/exportUtils");
      exportProjectSummaryToPDF(active?.name || "Projet", sections);
      toast({ title: "Récapitulatif exporté", description: "Le fichier PDF a été téléchargé." });
    } catch {
      toast({ title: "L'export a échoué", description: "Réessayez dans un instant.", variant: "destructive" });
    } finally {
      setExporting(false);
    }
  };

  if (loading) return <Skeleton className="h-44 rounded-lg" />;

  return (
    <section aria-label="Livrables du projet" data-testid="workspace-deliverables">
      <Card className="p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="min-w-0">
            <h2 className="text-lg font-bold">Livrables du projet</h2>
            <p className="text-sm text-muted-foreground">Dans l'ordre : Lean Canvas, préparation Startup Act, puis Pitch.</p>
          </div>
          <Button variant="outline" className="min-h-11 gap-2" onClick={exportSummary} disabled={exporting || !active}>
            <Download className="h-4 w-4" /> Exporter le récapitulatif (PDF)
          </Button>
        </div>

        <div className="flex items-center gap-3">
          <Progress value={deliverables.progress} className="h-2 flex-1" aria-label="Progression des livrables" />
          <span className="text-sm font-semibold tabular-nums" data-testid="deliverables-progress">{deliverables.progress} %</span>
        </div>

        <ol className="grid gap-3 md:grid-cols-3">
          {deliverables.items.map((d, index) => {
            const Icon = STATE_ICON[d.state];
            return (
              <li key={d.id} className={`rounded-md border p-4 flex flex-col gap-2 ${d.state === "current" ? "border-cta/50" : ""}`} data-testid={`deliverable-${d.id}`} data-state={d.state}>
                <div className="flex items-center gap-2">
                  <Icon className={`h-5 w-5 shrink-0 ${d.state === "done" ? "text-status-success" : d.state === "current" ? "text-cta" : "text-muted-foreground"}`} />
                  <p className="font-semibold">{index + 1}. {d.label}</p>
                </div>
                <p className="text-xs font-medium text-muted-foreground">{STATE_TEXT[d.state]} · {d.done}/{d.total}</p>
                <p className="text-sm text-muted-foreground">{d.detail}</p>
                {d.state !== "done" && active && (
                  <Button asChild size="sm" variant={d.state === "current" ? "default" : "outline"} className="mt-auto min-h-11 gap-2 self-start">
                    <Link to={d.to}>{d.cta} <ArrowRight className="h-4 w-4 rtl:rotate-180" /></Link>
                  </Button>
                )}
              </li>
            );
          })}
        </ol>

        <div className="flex flex-wrap items-center gap-x-4 gap-y-2 border-t pt-3 text-sm" data-testid="workspace-team">
          <span className="inline-flex items-center gap-2 font-semibold"><Users className="h-4 w-4 text-primary" /> Équipe</span>
          {mvpId ? (
            <>
              {KEY_TEAM_ROLES.map((role) => {
                const held = !coverage.missing.includes(role);
                return (
                  <span key={role} className={`inline-flex items-center gap-1.5 ${held ? "text-foreground" : "text-muted-foreground"}`}>
                    {held ? <CheckCircle2 className="h-4 w-4 text-status-success" /> : <Circle className="h-4 w-4" />} {role}
                  </span>
                );
              })}
              <span className="text-muted-foreground">{team.length} membre{team.length > 1 ? "s" : ""}</span>
              <button type="button" onClick={() => onOpenTab("execution")} className="ms-auto inline-flex min-h-11 items-center gap-1 font-medium text-primary hover:underline">
                Fiche équipe <ArrowRight className="h-3.5 w-3.5 rtl:rotate-180" />
              </button>
            </>
          ) : (
            <span className="text-muted-foreground">La fiche équipe s'ouvre avec l'espace de validation MVP du projet.</span>
          )}
        </div>
      </Card>
    </section>
  );
}
