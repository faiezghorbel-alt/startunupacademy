import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, CheckCircle2, Circle, Compass, FolderOpen, Plus } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import StageStepper from "@/components/journey/StageStepper";
import { JOURNEY_STAGES } from "@/data/journeyStages";
import { CAPITAL_STAGE_LABEL } from "@/utils/stageTaxonomy";
import type { FounderWorkspaceData } from "@/hooks/useFounderWorkspace";
import type { WorkspaceTab } from "@/lib/founderWorkspace";

const SOURCE_LABEL: Record<string, string> = {
  incubation: "Incubation",
  mvp: "MVP Validator",
  strategic: "Pôle Stratégique",
};

interface Props {
  data: FounderWorkspaceData;
  onOpenTab: (tab: WorkspaceTab) => void;
}

/** Level 1 — where the project stands right now and what to do next. */
export default function WorkspaceBanner({ data, onOpenTab }: Props) {
  const { completed, active, projects, setActiveId, stats, action, loading } = data;
  const [stageId, setStageId] = useState(stats.currentStageId);
  useEffect(() => setStageId(stats.currentStageId), [stats.currentStageId]);
  const stage = JOURNEY_STAGES.find((s) => s.id === stageId) || JOURNEY_STAGES[0];

  return (
    <section aria-label="État du projet" className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_22rem]">
      <Card className="p-5 space-y-5 min-w-0">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="min-w-0">
            <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">Mon projet</p>
            <h1 className="text-2xl md:text-3xl font-bold text-primary truncate" data-testid="workspace-project-name">
              {loading && !active ? <Skeleton className="h-8 w-56" /> : active ? active.name : "Aucun projet actif"}
            </h1>
            {active && (
              <div className="mt-2 flex flex-wrap gap-1.5">
                {active.sector && <Badge variant="outline">{active.sector}</Badge>}
                <Badge variant="outline">Stade : {CAPITAL_STAGE_LABEL[active.capitalStage]}</Badge>
                <Badge variant="secondary">{SOURCE_LABEL[active.source]}</Badge>
                {active.bmValidated && <Badge variant="green">Modèle validé</Badge>}
              </div>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {projects.length > 0 && active && (
              <Select value={active.projectId} onValueChange={setActiveId}>
                <SelectTrigger className="w-56 min-h-11" aria-label="Changer de projet actif">
                  <SelectValue placeholder="Choisir un projet" />
                </SelectTrigger>
                <SelectContent>
                  {projects.map((p) => (
                    <SelectItem key={p.projectId + p.source} value={p.projectId}>
                      {p.name} · {SOURCE_LABEL[p.source]}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            )}
            <Button asChild variant="outline" className="min-h-11 gap-2">
              <Link to="/pole-strategique">
                <FolderOpen className="h-4 w-4" /> Tous mes projets
              </Link>
            </Button>
            <Button asChild variant="outline" className="min-h-11 gap-2">
              <Link to="/pole-strategique/new">
                <Plus className="h-4 w-4" /> Nouveau
              </Link>
            </Button>
          </div>
        </div>

        <div className="border-t border-border/60 pt-4 space-y-3">
          <StageStepper
            stages={JOURNEY_STAGES}
            activeStage={stageId}
            stageProgress={stats.stageProgress}
            stageUnlocked={stats.stageUnlocked}
            onSelect={setStageId}
          />
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm" data-testid="workspace-stage-tasks">
            <span className="font-semibold">
              {stage.name} — {stats.stageProgress(stage.id)}%
            </span>
            {stage.tasks.map((t) => {
              const done = completed.has(`${stage.id}:${t.id}`);
              return (
                <span key={t.id} className={`inline-flex items-center gap-1.5 ${done ? "text-foreground" : "text-muted-foreground"}`}>
                  {done ? <CheckCircle2 className="h-4 w-4 text-status-success" /> : <Circle className="h-4 w-4" />}
                  {t.label}
                </span>
              );
            })}
            <Link to="/roadmap" className="ms-auto inline-flex items-center gap-1 font-medium text-primary hover:underline">
              Mon parcours <ArrowRight className="h-3.5 w-3.5 rtl:rotate-180" />
            </Link>
          </div>
        </div>
      </Card>

      <Card className="p-5 flex flex-col gap-3 border-cta/40 bg-cta/5" data-testid="next-best-action">
        <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          <Compass className="h-4 w-4 text-cta" /> Prochaine action recommandée
        </div>
        {loading ? (
          <div className="space-y-2">
            <Skeleton className="h-6 w-3/4" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-11 w-40" />
          </div>
        ) : (
          <>
            <h2 className="text-xl font-bold leading-snug">{action.title}</h2>
            <p className="text-sm text-muted-foreground">{action.description}</p>
            <div className="mt-auto pt-2">
              {action.to ? (
                <Button asChild className="min-h-11 gap-2">
                  <Link to={action.to}>
                    {action.cta} <ArrowRight className="h-4 w-4 rtl:rotate-180" />
                  </Link>
                </Button>
              ) : (
                <Button className="min-h-11 gap-2" onClick={() => action.tab && onOpenTab(action.tab)}>
                  {action.cta} <ArrowRight className="h-4 w-4 rtl:rotate-180" />
                </Button>
              )}
            </div>
          </>
        )}
      </Card>
    </section>
  );
}
