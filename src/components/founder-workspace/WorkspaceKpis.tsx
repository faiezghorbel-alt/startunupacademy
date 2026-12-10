import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { Card } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Skeleton } from "@/components/ui/skeleton";
import MaturityGauge from "@/components/journey/MaturityGauge";
import type { FounderWorkspaceData } from "@/hooks/useFounderWorkspace";
import { pct, type WorkspaceTab } from "@/lib/founderWorkspace";

interface KpiProps {
  line: string;
  label: string;
  value: ReactNode;
  detail: string;
  progress?: number;
  testId: string;
  children?: ReactNode;
}

function KpiCard({ line, label, value, detail, progress, testId, children }: KpiProps) {
  return (
    <Card className={`${line} h-full p-4 flex flex-col gap-2 text-start transition-shadow group-hover:shadow-md group-focus-visible:ring-2 group-focus-visible:ring-ring`} data-testid={testId}>
      <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">{label}</p>
      {children}
      <p className="text-2xl md:text-3xl font-bold leading-none">{value}</p>
      {progress !== undefined && <Progress value={progress} className="h-1.5" />}
      <p className="text-xs text-muted-foreground mt-auto">{detail}</p>
    </Card>
  );
}

/** Level 2 — four summary indicators, each opening the matching workspace tab. */
export default function WorkspaceKpis({ data, onOpenTab }: { data: FounderWorkspaceData; onOpenTab: (t: WorkspaceTab) => void }) {
  const { stats, eligibility, fieldTests, readiness, matched, mvpProject, active, loading } = data;

  if (loading) {
    return (
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4">
        {[0, 1, 2, 3].map((i) => <Skeleton key={i} className="h-40 rounded-lg" />)}
      </div>
    );
  }

  const trigger = "group block h-full w-full rounded-lg focus-visible:outline-none";

  return (
    <section aria-label="Indicateurs clés" className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4">
      <Link to="/roadmap" className={trigger}>
        <KpiCard line="pole-line-academy" label="Maturité globale" value={null} detail="Selon les étapes de votre parcours" testId="kpi-maturity">
          <div className="flex justify-center"><MaturityGauge score={stats.maturity} label="" size={104} /></div>
        </KpiCard>
      </Link>

      <button type="button" className={trigger} onClick={() => onOpenTab("legal")}>
        <KpiCard
          line="pole-line-legal"
          label="Éligibilité Startup Act"
          value={<>{eligibility.done}<span className="text-base text-muted-foreground">/{eligibility.total}</span></>}
          progress={pct(eligibility.done, eligibility.total)}
          detail={eligibility.missing.length ? `À faire : ${eligibility.missing[0]}` : "Tous les critères sont validés"}
          testId="kpi-startup-act"
        />
      </button>

      <button type="button" className={trigger} onClick={() => onOpenTab("execution")}>
        <KpiCard
          line="pole-line-ai"
          label="Validation terrain & MVP"
          value={<>{fieldTests.done}<span className="text-base text-muted-foreground">/{fieldTests.total}</span></>}
          progress={pct(fieldTests.done, fieldTests.total)}
          detail={
            !active ? "Aucun projet actif"
            : !mvpProject ? "Espace de tests non ouvert"
            : fieldTests.total === 0 ? "Aucune expérience lancée"
            : `${fieldTests.passed} expérience${fieldTests.passed > 1 ? "s" : ""} réussie${fieldTests.passed > 1 ? "s" : ""}`
          }
          testId="kpi-validation"
        />
      </button>

      <button type="button" className={trigger} onClick={() => onOpenTab("funding")}>
        <KpiCard
          line="pole-line-green"
          label="Financement & Deal Room"
          value={<>{readiness.done}<span className="text-base text-muted-foreground">/{readiness.total}</span></>}
          progress={pct(readiness.done, readiness.total)}
          detail={`Rubriques documentées · ${matched.length} programme${matched.length > 1 ? "s" : ""} compatible${matched.length > 1 ? "s" : ""}`}
          testId="kpi-funding"
        />
      </button>
    </section>
  );
}
