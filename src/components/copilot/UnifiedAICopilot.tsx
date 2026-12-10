import { lazy, Suspense, useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { Sparkles } from "lucide-react";
import { copilotHiddenOn } from "@/lib/aiCopilot";
import { openCopilot, useCopilotState } from "@/lib/copilotStore";

const CopilotPanel = lazy(() => import("./CopilotPanel"));

/**
 * The single AI assistant of the app: a discreet floating button on every page
 * (the header and the mobile bar open it too) and a side panel loaded on first use.
 */
export default function UnifiedAICopilot() {
  const { open } = useCopilotState();
  const { pathname } = useLocation();
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    if (open) setLoaded(true);
  }, [open]);

  return (
    <>
      {!open && !copilotHiddenOn(pathname) && (
        <button
          type="button"
          onClick={() => openCopilot()}
          aria-label="Ouvrir le Copilote IA"
          title="Copilote IA"
          className="fixed bottom-20 end-4 z-40 flex h-12 w-12 items-center justify-center rounded-full border border-border bg-card text-primary shadow-md transition-colors hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring md:bottom-6 md:end-6"
        >
          <Sparkles className="h-5 w-5" aria-hidden />
        </button>
      )}
      {loaded && (
        <Suspense fallback={null}>
          <CopilotPanel />
        </Suspense>
      )}
    </>
  );
}
