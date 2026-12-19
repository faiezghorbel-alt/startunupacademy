import { useCallback } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { LayoutDashboard } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { useFounderWorkspace } from "@/hooks/useFounderWorkspace";
import { WORKSPACE_TABS, type WorkspaceTab } from "@/lib/founderWorkspace";
import WorkspaceBanner from "@/components/founder-workspace/WorkspaceBanner";
import WorkspaceKpis from "@/components/founder-workspace/WorkspaceKpis";
import WorkspaceTabs from "@/components/founder-workspace/WorkspaceTabs";
import WorkspaceDeliverables from "@/components/founder-workspace/WorkspaceDeliverables";
import Foldable from "@/components/shared/Foldable";
import SavedRecommendations from "@/components/copilot/SavedRecommendations";

/** Single founder cockpit: status banner, four indicators, then the tools by tab. */
const FounderWorkspace = () => {
  const data = useFounderWorkspace();
  const { user, authLoading } = data;
  const [params, setParams] = useSearchParams();
  const requested = params.get("tab") as WorkspaceTab | null;
  const tab: WorkspaceTab = requested && WORKSPACE_TABS.includes(requested) ? requested : "execution";

  const setTab = useCallback(
    (next: WorkspaceTab) =>
      setParams((prev) => {
        const p = new URLSearchParams(prev);
        p.set("tab", next);
        return p;
      }, { replace: true }),
    [setParams]
  );
  const openTab = useCallback(
    (next: WorkspaceTab) => {
      setTab(next);
      document.getElementById("workspace-tabs")?.scrollIntoView({ behavior: "smooth", block: "start" });
    },
    [setTab]
  );

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />
      <main className="flex-1 container py-6 md:py-8 space-y-6 pb-24 md:pb-10">
        {!authLoading && !user ? (
          <div className="mx-auto max-w-md py-16 text-center">
            <LayoutDashboard className="mx-auto mb-4 h-12 w-12 text-muted-foreground" />
            <h1 className="text-2xl font-bold text-primary mb-2">Votre cockpit de projet</h1>
            <p className="text-muted-foreground mb-6">
              Connectez-vous pour suivre l'avancement de votre projet, vos tests terrain, votre éligibilité Startup Act et votre dossier de financement.
            </p>
            <Button asChild className="min-h-11">
              <Link to="/auth">Se connecter</Link>
            </Button>
          </div>
        ) : (
          <>
            <WorkspaceBanner data={data} onOpenTab={openTab} />
            {data.failed && (
              <p role="alert" className="text-sm text-status-danger">
                Certaines données n'ont pas pu être chargées. Rechargez la page pour réessayer.
              </p>
            )}
            <WorkspaceKpis data={data} onOpenTab={openTab} />
            {user && <WorkspaceDeliverables data={data} onOpenTab={openTab} />}
            {user && <WorkspaceTabs data={data} tab={tab} onTabChange={setTab} />}
            {user && (
              <Foldable id="ai-recommendations" title="Recommandations du Copilote IA enregistrées">
                <SavedRecommendations />
              </Foldable>
            )}
          </>
        )}
      </main>
      <Footer />
    </div>
  );
};

export default FounderWorkspace;
