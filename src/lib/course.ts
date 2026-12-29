// Shared model of an Academy course: short steps (essential, real case, workshop)
// and one single assessment at the end. A new course only needs a data file.
import type { MetricId } from "./growthMetrics";

export const PASS_SCORE = 70;
export const MAX_ROUNDS = 10;

export type Diagram =
  | { type: "compare"; left: { title: string; items: string[] }; right: { title: string; items: string[] } }
  | { type: "flow"; nodes: string[]; loop?: string };

export interface WorkshopField {
  id: string;
  label: string;
  placeholder: string;
  kind?: "text" | "number";
}

export interface Deepening {
  method: string[];
  example: string;
  checks: string[];
}

export interface CourseStep {
  id: string;
  principle: string;
  title: string;
  minutes: number;
  chapters: string;
  image: string;
  essential: { idea: string; points: string[]; diagram: Diagram; mistake: string; remember: string };
  story: { name: string; context: string; moves: string[]; lesson: string; yourTurn: string };
  /** Method, worked example and checks, attached from src/data/courses/deepening. */
  deep?: Deepening;
  /** Formulas explained with a worked example, then offered as calculators in the workshop. */
  metrics?: MetricId[];
  workshop: {
    goal: string;
    fields: WorkshopField[];
    affordableLoss?: boolean;
    breakEven?: boolean;
    /** Gathers every result the learner has calculated in the course. */
    summary?: boolean;
  };
}

export interface Scenario {
  id: string;
  stepId: string;
  situation: string;
  options: string[];
  correct: number;
  feedback: string;
}

export interface Course {
  slug: string;
  title: string;
  tagline: string;
  /** Pole colour of the badges; Academy when absent. */
  pole?: "academy" | "green" | "legal" | "ai";
  source: string;
  /** Online references behind the course. */
  links?: { label: string; url: string }[];
  steps: CourseStep[];
  scenarios: Scenario[];
  further: { title: string; chapter: string; idea: string }[];
}

export type Answers = Record<string, string>;

export interface WorkbookData {
  current: Answers;
  /** Frozen earlier versions, oldest first. */
  rounds: { savedAt: string; answers: Answers }[];
}

export const emptyWorkbook = (): WorkbookData => ({ current: {}, rounds: [] });

export function parseWorkbook(value: unknown): WorkbookData {
  const data = (value ?? {}) as Partial<WorkbookData>;
  return {
    current: data.current && typeof data.current === "object" ? data.current : {},
    rounds: Array.isArray(data.rounds) ? data.rounds : [],
  };
}

/** Keeps the current answers as a frozen version; the learner goes on editing them. */
export function freezeRound(data: WorkbookData, now: string): WorkbookData {
  return {
    current: data.current,
    rounds: [...data.rounds, { savedAt: now, answers: { ...data.current } }].slice(-MAX_ROUNDS),
  };
}

export function stepProgress(step: CourseStep, answers: Answers) {
  const total = step.workshop.fields.length;
  const done = step.workshop.fields.filter((f) => answers[f.id]?.trim()).length;
  return { done, total };
}

export function gradeAssessment(scenarios: Scenario[], picks: Record<string, number>) {
  const missed = scenarios.filter((s) => picks[s.id] !== s.correct);
  const total = scenarios.length;
  const correct = total - missed.length;
  const score = total ? Math.round((correct / total) * 100) : 0;
  return {
    correct,
    total,
    score,
    passed: total > 0 && score >= PASS_SCORE,
    stepsToReview: [...new Set(missed.map((s) => s.stepId))],
  };
}

export function accessLevelForScore(score: number): "basic" | "intermediate" | "advanced" | "expert" {
  if (score >= 90) return "expert";
  if (score >= 75) return "advanced";
  if (score >= 60) return "intermediate";
  return "basic";
}

/** The learner's ceiling: money once, time as hours per week over a number of weeks. */
export function affordableLoss(answers: Answers) {
  const read = (key: string) => {
    const n = Number((answers[key] ?? "").replace(",", "."));
    return Number.isFinite(n) && n > 0 ? n : 0;
  };
  const money = read("lossMoney");
  const hours = read("lossHours");
  const weeks = read("lossWeeks");
  return { money, totalHours: hours * weeks, weeks, complete: money > 0 && hours > 0 && weeks > 0 };
}

/**
 * Monthly break-even of the learner's profit formula: the sales needed each month
 * so that the margin per sale covers the fixed costs. Null while a figure is missing.
 */
export function breakEven(answers: Answers) {
  const read = (key: string) => {
    const raw = (answers[key] ?? "").replace(/\s/g, "").replace(",", ".");
    const n = Number(raw);
    return raw && Number.isFinite(n) && n >= 0 ? n : null;
  };
  const price = read("price");
  const unitCost = read("unitCost");
  const fixedCosts = read("fixedCosts");
  if (price === null || unitCost === null || fixedCosts === null) return null;
  const margin = Number((price - unitCost).toFixed(6));
  return { margin, units: margin > 0 ? Math.ceil(Number((fixedCosts / margin).toFixed(6))) : null };
}
