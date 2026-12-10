import { useEffect, useState } from "react";
import { useProjectContext } from "@/hooks/useProjectContext";

const KEY = "founderStage";
const EVENT = "founder-stage-change";

/**
 * Founder's current stage, used to highlight recommended tools in the navigation.
 * A stage picked by the founder wins; otherwise it follows the active project.
 */
export function useFounderStage() {
  const { active } = useProjectContext();
  const [chosen, setChosen] = useState<string | null>(() =>
    typeof window !== "undefined" ? localStorage.getItem(KEY) : null
  );

  useEffect(() => {
    const sync = () => setChosen(localStorage.getItem(KEY));
    window.addEventListener(EVENT, sync);
    return () => window.removeEventListener(EVENT, sync);
  }, []);

  const setStage = (value: string) => {
    try {
      localStorage.setItem(KEY, value);
    } catch {}
    setChosen(value);
    window.dispatchEvent(new Event(EVENT));
  };

  return { stage: chosen || active?.capitalStage || "", setStage };
}
