import { useEffect, useRef, useSyncExternalStore } from "react";
import type { CopilotMode } from "@/lib/aiCopilot";

/** A specialised assistant of the current page, reachable from the copilot instead of its own floating button. */
export interface CopilotPageTool {
  id: string;
  label: string;
  open: () => void;
}

interface CopilotState {
  open: boolean;
  /** Mode asked by whoever opened the copilot (cleared once applied). */
  requestedMode: CopilotMode | null;
  tools: CopilotPageTool[];
  formation: { name: string; context: string } | null;
  patternSpace: string | null;
}

let state: CopilotState = { open: false, requestedMode: null, tools: [], formation: null, patternSpace: null };
const listeners = new Set<() => void>();

function set(patch: Partial<CopilotState>) {
  state = { ...state, ...patch };
  listeners.forEach((l) => l());
}
const subscribe = (cb: () => void) => {
  listeners.add(cb);
  return () => {
    listeners.delete(cb);
  };
};

export const openCopilot = (mode?: CopilotMode) => set({ open: true, requestedMode: mode ?? null });
export const closeCopilot = () => set({ open: false });
export const clearRequestedMode = () => state.requestedMode && set({ requestedMode: null });

export function useCopilotState(): CopilotState {
  return useSyncExternalStore(subscribe, () => state, () => state);
}

/** Lists a page assistant in the copilot while the calling component is mounted. */
export function useCopilotPageTool(id: string, label: string, open: () => void) {
  const openRef = useRef(open);
  openRef.current = open;
  useEffect(() => {
    const tool: CopilotPageTool = { id, label, open: () => openRef.current() };
    set({ tools: [...state.tools.filter((t) => t.id !== id), tool] });
    return () => set({ tools: state.tools.filter((t) => t !== tool) });
  }, [id, label]);
}

/** Gives the Tutor mode the course of the current page. */
export function useCopilotFormation(name: string, context: string) {
  useEffect(() => {
    const formation = { name, context };
    set({ formation });
    return () => {
      if (state.formation === formation) set({ formation: null });
    };
  }, [name, context]);
}

/** Gives the Patterns mode the space shown on the current page. */
export function useCopilotPatternSpace(space: string) {
  useEffect(() => {
    set({ patternSpace: space });
    return () => {
      if (state.patternSpace === space) set({ patternSpace: null });
    };
  }, [space]);
}
