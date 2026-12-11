import { lazy, useState, type ReactNode } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { AlertTriangle, Briefcase, GraduationCap, Kanban, Network, ShieldCheck, Users } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { supabase } from "@/integrations/supabase/client";
import Foldable from "@/components/shared/Foldable";
import RoleSwitcher from "@/components/mission-control/RoleSwitcher";
import MentorView from "@/components/mission-control/views/MentorView";
import InvestorView from "@/components/mission-control/views/InvestorView";
import IncubatorView from "@/components/mission-control/views/IncubatorView";
import { useAccompanistCockpit } from "@/hooks/useAccompanistCockpit";
import type { RoleType } from "@/hooks/useUserRoles";
import {
  ACCOMPANIST_ROLES,
  ALERT_DAYS,
  DEFAULT_TAB,
  ROLE_TITLES,
  parseCockpitTab,
  type AccompanistRole,
  type CockpitTab,
} from "@/lib/accompanistCockpit";

const ApplicationsPipeline = lazy(() => import("@/components/admin/ApplicationsPipeline"));
const CohortAnalytics = lazy(() => import("@/components/admin/CohortAnalytics"));
const MentorWorkspace = lazy(() => import("@/components/mission-control/MentorWorkspace"));
const CoachWorkspace = lazy(() => import("@/components/mission-control/CoachWorkspace"));
const FormationEvaluationSpace = lazy(() => import("@/components/formation/FormationEvaluationSpace"));
const PeerReviewCaseStudy = lazy(() => import("@/components/formation/PeerReviewCaseStudy"));
const DealsPipeline = lazy(() => import("@/components/deal-room/DealsPipeline"));
const InvestorInterests = lazy(() => import("@/components/deal-room/InvestorInterests"));

const ROLE_ICON: Record<AccompanistRole, typeof Network> = { incubator: Network, mentor: GraduationCap, investor: Briefcase };
const ALL = "all";

interface Props {
  userId: string;
  role: AccompanistRole;
  roles: { role_type: RoleType; is_primary: boolean }[];
  activeRole: RoleType | null;
  onRoleChange: (role: RoleType) => void;
}

function Kpi({ line, label, value, detail, testId, onClick }: { line: string; label: string; value: ReactNode; detail: string; testId: string; onClick: () => void }) {
  return (
    <button type="button" onClick={onClick} className="group block h-full w-full rounded-lg text-start focus-visible:outline-none">
      <Card className={`${line} h-full p-4 flex flex-col gap-2 transition-shadow group-hover:shadow-md group-focus-visible:ring-2 group-focus-visible:ring-ring`} data-testid={testId}>
        <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">{label}</p>
        <p className="text-2xl md:text-3xl font-bold leading-none">{value}</p>
        <p className="text-xs text-muted-foreground mt-auto">{detail}</p>
      </Card>
    </button>
  );
}

/** Peer-reviewed case study needs a formation: pick one among the scheduled formations. */
function PeerReviewPanel() {
  const [formationId, setFormationId] = useState<string | null>(null);
  const formations = useQuery({
    queryKey: ["accompanist", "formations"],
    queryFn: async () => {
      const { data, error } = await supabase.rpc("get_safe_forum_threads");
      if (error) throw error;
      return (data || []).filter((t: any) => t.category === "formation").map((t: any) => ({ id: t.id as string, title: t.title as string }));
    },
  });
  const selected = formations.data?.find((f) => f.id === formationId) || null;
  if (formations.isLoading) return <Skeleton className="h-11 w-72" />;
  if (!formations.data?.length) return <p className="text-sm text-muted-foreground">Aucune formation programmée pour l'instant : l'étude de cas s'ouvre dès qu'une formation existe.</p>;
  return (
    <div className="space-y-4">
      <Select value={formationId ?? undefined} onValueChange={setFormationId}>
        <SelectTrigger className="w-full sm:w-96 min-h-11" aria-label="Formation évaluée"><SelectValue placeholder="Choisir une formation" /></SelectTrigger>
        <SelectContent>{formations.data.map((f) => <SelectItem key={f.id} value={f.id}>{f.title}</SelectItem>)}</SelectContent>
      </Select>
      {selected && <PeerReviewCaseStudy formationId={selected.id} formationTitle={selected.title} />}
    </div>
  );
}

/** Support cockpit for incubators, mentors and investors: banner, four indicators, three operational tabs. */
export default function AccompanistCockpit({ userId, role, roles, activeRole, onRoleChange }: Props) {
  const [params, setParams] = useSearchParams();
  const programId = params.get("program");
  const tab = parseCockpitTab(params.get("tab")) ?? DEFAULT_TAB[role];
  const setParam = (key: string, value: string | null) =>
    setParams((prev) => {
      const p = new URLSearchParams(prev);
      if (value) p.set(key, value); else p.delete(key);
      return p;
    }, { replace: true });
  const openTab = (t: CockpitTab) => {
    setParam("tab", t);
    document.getElementById("cockpit-tabs")?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const { programs, cohortUserIds, kpis, loading, failed } = useAccompanistCockpit({ userId, role, programId });
  const holdsRole = roles.some((r) => r.role_type === role);

  return (
    <div className="space-y-6">
      {/* Level 1 — who am I acting as, on which cohort */}
      <section aria-label="Rôle et cohorte">
        <Card className="p-5 space-y-4">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">Mission Control</p>
              <h1 className="text-2xl md:text-3xl font-bold text-primary" data-testid="cockpit-role-title">{ROLE_TITLES[role]}</h1>
            </div>
            <RoleSwitcher roles={roles} activeRole={activeRole} onChange={onRoleChange} />
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <div role="group" aria-label="Rôle actif" className="inline-flex flex-wrap gap-1 rounded-lg bg-muted p-1">
              {ACCOMPANIST_ROLES.map((r) => {
                const Icon = ROLE_ICON[r];
                const on = r === role;
                return (
                  <button
                    key={r}
                    type="button"
                    aria-pressed={on}
                    onClick={() => onRoleChange(r)}
                    className={`inline-flex min-h-11 items-center gap-2 rounded-md px-3 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${on ? "bg-background text-foreground shadow-sm border-b-2 border-cta" : "text-muted-foreground hover:text-foreground"}`}
                  >
                    <Icon className="h-4 w-4" /> {ROLE_TITLES[r]}
                  </button>
                );
              })}
            </div>
            <Select value={programId ?? ALL} onValueChange={(v) => setParam("program", v === ALL ? null : v)}>
              <SelectTrigger className="w-full sm:w-72 min-h-11" aria-label="Filtrer par cohorte ou programme">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value={ALL}>Toutes les cohortes / programmes</SelectItem>
                {programs.map((p: any) => <SelectItem key={p.id} value={p.id}>{p.name}{p.organization ? ` · ${p.organization}` : ""}</SelectItem>)}
              </SelectContent>
            </Select>
          </div>
          {!holdsRole && (
            <p className="text-sm text-muted-foreground">
              Ce rôle n'est pas encore activé sur votre compte. <Link to="/profil/roles" className="font-medium text-primary underline">Gérer mes rôles</Link>
            </p>
          )}
          {failed && <p role="alert" className="text-sm text-status-danger">Certaines données n'ont pas pu être chargées. Rechargez la page pour réessayer.</p>}
        </Card>
      </section>

      {/* Level 2 — four priority indicators */}
      <section aria-label="Indicateurs prioritaires" className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4">
        {loading ? (
          [0, 1, 2, 3].map((i) => <Skeleton key={i} className="h-32 rounded-lg" />)
        ) : (
          <>
            <Kpi line="pole-line-academy" label="Startups suivies" value={kpis.followed} testId="kpi-followed" onClick={() => openTab(DEFAULT_TAB[role])}
              detail={programId ? "Dans la cohorte sélectionnée" : "Dans votre périmètre"} />
            <Kpi line="pole-line-ai" label="Projets en alerte" testId="kpi-alerts" onClick={() => openTab(DEFAULT_TAB[role])}
              value={<span className={kpis.alerts > 0 ? "text-status-danger inline-flex items-center gap-2" : ""}>{kpis.alerts > 0 && <AlertTriangle className="h-5 w-5" />}{kpis.alerts}</span>}
              detail={`Aucune activité depuis plus de ${ALERT_DAYS} jours`} />
            <Kpi line="pole-line-legal" label="Pré-label → Label Startup Act" testId="kpi-label" onClick={() => openTab("pipeline")}
              value={kpis.label.rate === null ? "—" : `${kpis.label.rate}%`}
              detail={kpis.label.preLabel ? `${kpis.label.labeled} labellisée${kpis.label.labeled > 1 ? "s" : ""} sur ${kpis.label.preLabel} pré-label` : "Aucun dossier pré-label visible"} />
            <Kpi line="pole-line-green" label="Opportunités Deal Room actives" value={kpis.deals} testId="kpi-deals" onClick={() => openTab("deals")}
              detail="Deals ouverts, ni gagnés ni perdus" />
          </>
        )}
      </section>

      {/* Level 3 — operational tabs */}
      <section aria-label="Espace opérationnel" id="cockpit-tabs" className="scroll-mt-24">
        <Tabs value={tab} onValueChange={(v) => setParam("tab", v)}>
          <TabsList className="grid h-auto w-full grid-cols-1 gap-1 sm:grid-cols-3">
            <TabsTrigger value="pipeline" className="min-h-11 gap-2"><Kanban className="h-4 w-4" /> Pipeline & Cohortes</TabsTrigger>
            <TabsTrigger value="sessions" className="min-h-11 gap-2"><Users className="h-4 w-4" /> Sessions & Évaluations</TabsTrigger>
            <TabsTrigger value="deals" className="min-h-11 gap-2"><ShieldCheck className="h-4 w-4" /> Deal Room</TabsTrigger>
          </TabsList>

          <TabsContent value="pipeline" className="mt-4 space-y-4">
            {role === "incubator" && <IncubatorView userId={userId} />}
            <Foldable title="Pipeline des candidatures" defaultOpen>
              <ApplicationsPipeline key={programId ?? ALL} programId={programId} />
            </Foldable>
            <Foldable title="Analyse de cohorte" defaultOpen>
              <CohortAnalytics userIds={cohortUserIds} />
            </Foldable>
          </TabsContent>

          <TabsContent value="sessions" className="mt-4 space-y-4">
            {role === "mentor" && <MentorView userId={userId} />}
            <Foldable id="sessions-disponibilites" title="Sessions, disponibilités et avis" defaultOpen={role === "mentor"}>
              <MentorWorkspace />
            </Foldable>
            <Foldable id="startups-accompagnees" title="Startups accompagnées et notes privées" defaultOpen={role === "mentor"}>
              <CoachWorkspace />
            </Foldable>
            <Foldable title="Évaluation des formations" defaultOpen={role !== "mentor"}>
              <FormationEvaluationSpace />
            </Foldable>
            <Foldable title="Étude de cas évaluée par les pairs">
              <PeerReviewPanel />
            </Foldable>
          </TabsContent>

          <TabsContent value="deals" className="mt-4 space-y-4">
            {role === "investor" && <InvestorView userId={userId} />}
            <Foldable title="Pipeline des deals" defaultOpen>
              <DealsPipeline userId={userId} />
            </Foldable>
            <Foldable title="Intérêts des investisseurs" defaultOpen>
              <InvestorInterests userId={userId} />
            </Foldable>
          </TabsContent>
        </Tabs>
      </section>
    </div>
  );
}
