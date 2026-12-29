import type { Deepening } from "@/lib/course";

export type DeepeningMap = Record<string, Record<string, Deepening>>;

/** Method steps, one worked example, checks before moving on. */
export const d = (method: string[], example: string, checks: string[]): Deepening => ({ method, example, checks });
