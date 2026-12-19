import { lazy, Suspense, useState, type ReactNode } from "react";
import { Link } from "react-router-dom";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { ArrowRight, ChevronDown, FlaskConical, LineChart, Loader2, Scale, Wallet } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import { supabase } from "@/integrations/supabase/client";
import LegalStatusCard from "@/components/legal/LegalStatusCard";
import SuggestedDocuments from "@/components/deal-room/SuggestedDocuments";
import type { FounderWorkspaceData } from "@/hooks/useFounderWorkspace";
import type { WorkspaceTab } from "@/lib/founderWorkspace";

const ScrumBoard = lazy(() => import("@/components/mvp-validator/ScrumBoard"));
const V1TestSpace = lazy(() => import("@/components/mvp-validator/V1TestSpace"));
const MvpValidationDashboard = lazy(() => import("@/components/mvp-validator/MvpValidationDashboard"));
const MvpTeamEvaluation = lazy(() => import("@/components/mvp-validator/MvpTeamEvaluation"));
const MvpMetricsDashboard = lazy(() => import("@/components/mvp-validator/MvpMetricsDashboard"));
const StartupActMaturityDashboard = lazy(() => import("@/components/mvp-validator/StartupActMaturityDashboard"));
const MvpReportPDF = lazy(() => import("@/components/mvp-validator/MvpReportPDF"));
const ReportExport = lazy(() => import("@/components/strategic/ReportExport"));

const Loading = () => (
  <div className="flex justify-center py-10" role="status" aria-label="Chargement">
    <Loader2 className="h-6 w-6 animate-spin text-primary" />
  </div>
);

function Section({ title, description, action, children }: { title: string; description?: string; action?: ReactNode; children: ReactNode }) {
  return (
    <Card>
      <CardHeader className="flex flex-row flex-wrap items-start justify-between gap-3 pb-3">
        <div>
          <CardTitle className="text-base">{title}</CardTitle>
          {description && <CardDescription>{description}</CardDescription>}
        </div>
        {action}
      </CardHeader>
      <CardContent>{children}</CardContent>
    </Card>
  );
}

function Foldable({ title, defaultOpen = false, children }: { title: string; defaultOpen?: boolean; children: ReactNode }) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <Collapsible open={open} onOpenChange={setOpen}>
      <Card>
        <CollapsibleTrigger asChild>
          <button type="button" className="flex w-full min-h-11 items-center justify-between gap-3 p-4 text-start font-semibold">
            {title}
            <ChevronDown className={`h-4 w-4 shrink-0 transition-transform ${open ? "rotate-180" : ""}`} />
          </button>
        </CollapsibleTrigger>
        <CollapsibleContent>
          <CardContent>{open && <Suspense fallback={<Loading />}>{children}</Suspense>}</CardContent>
        </CollapsibleContent>
      </Card>
    </Collapsible>
  );
}

function linkTo(to: string, label: string, primary = false) {
  return (
    <Button asChild variant={primary ? "default" : "outline"} className="min-h-11 gap-2">
      <Link to={to}>
        {label} <ArrowRight className="h-4 w-4 rtl:rotate-180" />
      </Link>
    </Button>
  );
}

/** Shown in the tabs that need the project's MVP validation space when it does not exist yet. */
function NoMvpSpace({ data }: { data: FounderWorkspaceData }) {
  const { active } = data;
  if (!active) {
    return (
      <Section title="Aucun projet actif" description="Créez un projet pour ouvrir son espace de travail.">
        {linkTo("/pole-strategique/new", "Créer un projet", true)}
      </Section>
    );
  }
  return (
    <Section
      title="Espace de validation MVP non ouvert"
      description={`« ${active.name} » n'a pas encore d'espace de tests. Ouvrez-le pour suivre sprints, hypothèses et indicateurs ici.`}
    >
      {linkTo(active.source === "incubation" ? `/strategic-console/${active.projectId}` : "/pole-strategique", "Ouvrir l'espace MVP")}
    </Section>
  );
}

function useIncubationProject(data: FounderWorkspaceData) {
  const { active } = data;
  const id = active?.source === "incubation" ? active.projectId : null;
  return useQuery({
    queryKey: ["founder-workspace", "incubation", id],
    enabled: !!id,
    queryFn: async () => {
      const [project, steps] = await Promise.all([
        supabase.from("incubation_projects").select("*").eq("id", id!).maybeSingle(),
        supabase.from("incubation_steps").select("*").eq("project_id", id!).order("step_number", { ascending: true }),
      ]);
      if (project.error) throw project.error;
      return { project: project.data, steps: steps.data || [] };
    },
  });
}

function ExecutionTab({ data }: { data: FounderWorkspaceData }) {
  const { mvpProject, fieldTests } = data;
  const queryClient = useQueryClient();
  const incubation = useIncubationProject(data);
  if (!mvpProject) return <NoMvpSpace data={data} />;
  return (
    <div className="space-y-4">
      <Foldable title={`Tests terrain V1 — ${fieldTests.done}/${fieldTests.total} terminés`} defaultOpen={fieldTests.done < fieldTests.total || fieldTests.total === 0}>
        <V1TestSpace projectId={mvpProject.id} incubationProjectData={incubation.data?.project} incubationSteps={incubation.data?.steps} />
      </Foldable>
      <Foldable title="Tableau Scrum" defaultOpen>
        <ScrumBoard projectId={mvpProject.id} projectName={mvpProject.name} sector={mvpProject.sector} />
      </Foldable>
      <Foldable title="Hypothèses, fonctionnalités et personas">
        <MvpValidationDashboard projectId={mvpProject.id} />
      </Foldable>
      <Foldable title="Fiche équipe — rôles, compétences et disponibilité">
        <MvpTeamEvaluation projectId={mvpProject.id} onChange={() => queryClient.invalidateQueries({ queryKey: ["founder-workspace", "team"] })} />
      </Foldable>
    </div>
  );
}

const CANVAS_FIELDS: Array<[string, string]> = [
  ["problem_description", "Problème"],
  ["target_customers", "Segments de clients"],
  ["solution_description", "Solution"],
  ["differentiator", "Proposition de valeur unique"],
  ["business_model", "Sources de revenus"],
  ["competitors", "Alternatives existantes"],
];

function BusinessTab({ data }: { data: FounderWorkspaceData }) {
  const { active, mvpProject } = data;
  const incubation = useIncubationProject(data);
  const project: any = incubation.data?.project;
  const filled = project ? CANVAS_FIELDS.filter(([k]) => (Array.isArray(project[k]) ? project[k].length : project[k])) : [];

  return (
    <div className="space-y-4">
      <Section
        title="Synthèse du Lean Canvas"
        description={active ? `Projet : ${active.name}` : undefined}
        action={linkTo("/communaute/lean-canvas-lab", "Lean Canvas Lab")}
      >
        {incubation.isLoading ? (
          <Loading />
        ) : project ? (
          <>
            <p className="text-sm text-muted-foreground mb-3">{filled.length}/{CANVAS_FIELDS.length} blocs renseignés</p>
            <dl className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {CANVAS_FIELDS.map(([key, label]) => {
                const raw = project[key];
                const value = Array.isArray(raw) ? raw.join(", ") : raw;
                return (
                  <div key={key} className="rounded-md border border-border/60 p-3">
                    <dt className="text-xs font-medium uppercase tracking-wide text-muted-foreground">{label}</dt>
                    <dd className={`mt-1 text-sm ${value ? "" : "text-muted-foreground italic"}`}>{value || "À compléter"}</dd>
                  </div>
                );
              })}
            </dl>
          </>
        ) : (
          <p className="text-sm text-muted-foreground">
            {active
              ? "La synthèse est disponible pour les projets d'incubation. Pour ce projet, travaillez votre canevas dans le Lean Canvas Lab."
              : "Aucun projet actif."}
          </p>
        )}
      </Section>

      {mvpProject ? (
        <Section title="Indicateurs clés" description="Revenus, MRR, LTV/CAC et churn du projet actif.">
          <Suspense fallback={<Loading />}>
            <MvpMetricsDashboard projectId={mvpProject.id} />
          </Suspense>
        </Section>
      ) : (
        <NoMvpSpace data={data} />
      )}
    </div>
  );
}

function LegalTab({ data }: { data: FounderWorkspaceData }) {
  const { user, mvpProject, eligibility } = data;
  return (
    <div className="space-y-4">
      <Section
        title="Critères Startup Act"
        description={`${eligibility.done}/${eligibility.total} critères validés`}
        action={linkTo("/profil/conformite", "Mettre à jour ma conformité")}
      >
        {user && <LegalStatusCard userId={user.id} variant="full" />}
      </Section>
      {mvpProject ? (
        <Suspense fallback={<Loading />}>
          <StartupActMaturityDashboard projectId={mvpProject.id} sector={mvpProject.sector} scenario={mvpProject.scenario} />
        </Suspense>
      ) : (
        <NoMvpSpace data={data} />
      )}
    </div>
  );
}

function FundingTab({ data }: { data: FounderWorkspaceData }) {
  const { user, active, mvpProject, matched, applications } = data;
  const strategicId = active && active.source !== "mvp" ? active.projectId : null;
  const messages = useQuery({
    queryKey: ["founder-workspace", "messages", strategicId],
    enabled: !!strategicId,
    queryFn: async () => {
      const { data: rows, error } = await supabase
        .from("strategic_messages")
        .select("role, content, phase")
        .eq("project_id", strategicId!)
        .order("created_at", { ascending: true });
      if (error) throw error;
      return rows || [];
    },
  });

  return (
    <div className="space-y-4">
      <Section
        title="Programmes compatibles"
        description={`${matched.length} programme${matched.length > 1 ? "s" : ""} pour ce projet · ${applications} candidature${applications > 1 ? "s" : ""}`}
        action={linkTo("/financement", "Tous les programmes")}
      >
        {matched.length === 0 ? (
          <p className="text-sm text-muted-foreground">
            {active ? "Aucun programme ne correspond encore au stade et au secteur de ce projet." : "Aucun projet actif."}
          </p>
        ) : (
          <ul className="divide-y divide-border/60" data-testid="matched-programs">
            {matched.slice(0, 5).map((p: any) => (
              <li key={p.id} className="flex flex-wrap items-center justify-between gap-2 py-2.5">
                <div className="min-w-0">
                  <p className="font-medium truncate">{p.name}</p>
                  {p.organization && <p className="text-xs text-muted-foreground truncate">{p.organization}</p>}
                </div>
                <Badge variant="green">{p._score}% compatible</Badge>
              </li>
            ))}
          </ul>
        )}
        <div className="mt-4 flex flex-wrap gap-2">
          {linkTo("/candidatures", "Mes candidatures")}
          {linkTo("/deal-room", "Deal Room")}
          {linkTo("/market-intelligence", "Market Intelligence")}
        </div>
      </Section>

      {user && <SuggestedDocuments userId={user.id} />}

      <Section title="Export du dossier" description="Rapports PDF du projet actif.">
        <div className="space-y-4">
          {mvpProject && (
            <Suspense fallback={<Loading />}>
              <MvpReportPDF project={mvpProject} />
            </Suspense>
          )}
          {active && messages.data && messages.data.length > 0 && (
            <Suspense fallback={<Loading />}>
              <ReportExport projectName={active.name} sector={active.sector || null} messages={messages.data as any} startupStage={active.capitalStage} />
            </Suspense>
          )}
          {!mvpProject && !(messages.data && messages.data.length > 0) && (
            <p className="text-sm text-muted-foreground">
              Aucun rapport à exporter pour l'instant : il sera disponible dès que le projet aura des tests ou une analyse stratégique.
            </p>
          )}
        </div>
      </Section>
    </div>
  );
}

const TABS: Array<{ id: WorkspaceTab; label: string; short: string; icon: typeof FlaskConical }> = [
  { id: "execution", label: "Exécution & MVP", short: "Exécution", icon: FlaskConical },
  { id: "business", label: "Business Model & Métriques", short: "Modèle", icon: LineChart },
  { id: "legal", label: "Startup Act & Juridique", short: "Juridique", icon: Scale },
  { id: "funding", label: "Financement & Dossier", short: "Financement", icon: Wallet },
];

/** Level 3 — the tools, grouped by what the founder is working on. */
export default function WorkspaceTabs({ data, tab, onTabChange }: { data: FounderWorkspaceData; tab: WorkspaceTab; onTabChange: (t: WorkspaceTab) => void }) {
  // Remount the tools when the active project changes so each one reloads its own data.
  const key = `${data.active?.projectId ?? "none"}:${data.mvpProject?.id ?? "none"}`;
  return (
    <section aria-label="Espace de travail" id="workspace-tabs" className="scroll-mt-24">
      <Tabs value={tab} onValueChange={(v) => onTabChange(v as WorkspaceTab)}>
        <TabsList className="grid h-auto w-full grid-cols-2 gap-1 md:grid-cols-4">
          {TABS.map((t) => (
            <TabsTrigger key={t.id} value={t.id} className="min-h-11 gap-2 whitespace-normal">
              <t.icon className="h-4 w-4 shrink-0" />
              <span className="hidden sm:inline">{t.label}</span>
              <span className="sm:hidden">{t.short}</span>
            </TabsTrigger>
          ))}
        </TabsList>
        <div key={key} className="mt-4">
          <TabsContent value="execution"><ExecutionTab data={data} /></TabsContent>
          <TabsContent value="business"><BusinessTab data={data} /></TabsContent>
          <TabsContent value="legal"><LegalTab data={data} /></TabsContent>
          <TabsContent value="funding"><FundingTab data={data} /></TabsContent>
        </div>
      </Tabs>
    </section>
  );
}

