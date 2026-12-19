/** Pure rules of the founder view of Mission Control (sessions, header line, realtime throttling). */

export interface SessionLike {
  scheduled_at?: string | null;
  status?: string | null;
}

const DONE = new Set(["completed", "done", "terminee", "terminée"]);
const CANCELLED = new Set(["cancelled", "canceled", "annulee", "annulée", "rejected", "declined", "no_show"]);

const norm = (status?: string | null) => (status ?? "").trim().toLowerCase();

export const isCompletedSession = (s: SessionLike) => DONE.has(norm(s.status));
export const isClosedSession = (s: SessionLike) => DONE.has(norm(s.status)) || CANCELLED.has(norm(s.status));

/** Sessions still to come: scheduled in the future and neither finished nor cancelled, soonest first. */
export function upcomingSessions<T extends SessionLike>(sessions: T[], now: Date = new Date()): T[] {
  const t = now.getTime();
  return sessions
    .filter((s) => {
      if (!s.scheduled_at || isClosedSession(s)) return false;
      const at = new Date(s.scheduled_at).getTime();
      return Number.isFinite(at) && at > t;
    })
    .sort((a, b) => new Date(a.scheduled_at!).getTime() - new Date(b.scheduled_at!).getTime());
}

/** Finished sessions, kept apart from the upcoming ones: they feed the health score. */
export const completedSessionsCount = (sessions: SessionLike[]) => sessions.filter(isCompletedSession).length;

/** Dated feedback a mentor shared after a session, most recent first. */
export function latestFeedbacks<T extends { mentor_feedback?: string | null; mentor_feedback_at?: string | null }>(sessions: T[], max = 3): T[] {
  return sessions
    .filter((s) => (s.mentor_feedback ?? "").trim() && s.mentor_feedback_at)
    .sort((a, b) => new Date(b.mentor_feedback_at!).getTime() - new Date(a.mentor_feedback_at!).getTime())
    .slice(0, max);
}

const STATUS_LABELS: Record<string, string> = {
  pending: "En attente",
  scheduled: "Planifiée",
  confirmed: "Confirmée",
  completed: "Terminée",
  cancelled: "Annulée",
  canceled: "Annulée",
};

/** French label of a session status; an unknown status is shown as stored. */
export const sessionStatusLabel = (status?: string | null) => STATUS_LABELS[norm(status)] ?? (status || "—");

/** Joins only the filled-in fields, so no empty separator shows ("AgriTN · Sfax"). */
export const joinFilled = (parts: Array<string | null | undefined>, separator = " · ") =>
  parts.map((p) => (p ?? "").trim()).filter(Boolean).join(separator);

/**
 * Groups bursts of calls: `run` fires at most once per `intervalMs`
 * (at once when idle, otherwise a single trailing call).
 */
export function createThrottledRefresh(run: () => void, intervalMs = 1000) {
  let last = -Infinity;
  let timer: ReturnType<typeof setTimeout> | null = null;
  const fire = () => {
    timer = null;
    last = Date.now();
    run();
  };
  return {
    trigger() {
      if (timer) return;
      const wait = last + intervalMs - Date.now();
      if (wait <= 0) fire();
      else timer = setTimeout(fire, wait);
    },
    cancel() {
      if (timer) clearTimeout(timer);
      timer = null;
    },
  };
}

/* ------------------------------------------------------------------ */
/* Founder view: health score, indicators and "this week" actions       */
/* ------------------------------------------------------------------ */

export interface HealthParts {
  profile: number;
  project: number;
  mentoring: number;
  formations: number;
  documents: number;
}

/** Share of each part in the health score (sums to 1). */
export const HEALTH_WEIGHTS: HealthParts = {
  profile: 0.25,
  project: 0.3,
  mentoring: 0.2,
  formations: 0.15,
  documents: 0.1,
};

const clampPct = (n: number) => Math.max(0, Math.min(100, Number.isFinite(n) ? n : 0));

/** Weighted health score (0–100) from the five parts, each given as 0–100. */
export function healthScore(parts: HealthParts): number {
  const keys = Object.keys(HEALTH_WEIGHTS) as Array<keyof HealthParts>;
  return Math.round(keys.reduce((sum, k) => sum + clampPct(parts[k]) * HEALTH_WEIGHTS[k], 0));
}

export type HealthTone = "neutral" | "success" | "warning" | "danger";

/**
 * Gauge colour. Neutral while nothing beyond the sign-up profile has been started,
 * so a new account never opens on a red gauge.
 */
export function healthTone(parts: HealthParts): HealthTone {
  const started = parts.project > 0 || parts.mentoring > 0 || parts.formations > 0 || parts.documents > 0;
  if (!started) return "neutral";
  const score = healthScore(parts);
  if (score >= 75) return "success";
  if (score >= 50) return "warning";
  return "danger";
}

/** Applications still moving: being prepared, submitted or at interview (same rule as the applications page). */
const OPEN_APPLICATION = new Set(["preparing", "submitted", "interview"]);
export const isOpenApplication = (a: { status?: string | null }) => OPEN_APPLICATION.has(norm(a.status));
export const openApplicationsCount = (apps: Array<{ status?: string | null }>) => apps.filter(isOpenApplication).length;

export type DeadlineKind = "milestone" | "application" | "session";
export interface Deadline {
  kind: DeadlineKind;
  date: string;
  title: string | null;
}

interface DeadlineSources {
  milestones?: Array<{ status?: string | null; due_date?: string | null; title?: string | null }>;
  applications?: Array<{ status?: string | null; next_action_date?: string | null; next_action?: string | null }>;
  sessions?: Array<SessionLike & { topic?: string | null; agenda?: string | null }>;
}

/** Soonest date still to come among open milestones, next actions of open applications and upcoming sessions. */
export function nextDeadline(src: DeadlineSources, now: Date = new Date()): Deadline | null {
  const startOfDay = new Date(now);
  startOfDay.setHours(0, 0, 0, 0);
  const all: Deadline[] = [];
  for (const m of src.milestones ?? []) {
    if (m.due_date && norm(m.status) !== "completed") all.push({ kind: "milestone", date: m.due_date, title: m.title ?? null });
  }
  for (const a of src.applications ?? []) {
    if (a.next_action_date && isOpenApplication(a)) all.push({ kind: "application", date: a.next_action_date, title: a.next_action ?? null });
  }
  for (const s of upcomingSessions(src.sessions ?? [], now)) {
    all.push({ kind: "session", date: s.scheduled_at!, title: s.topic ?? s.agenda ?? null });
  }
  const future = all
    .filter((d) => {
      const t = new Date(d.date).getTime();
      // A date without a time (milestone, application) still counts on its own day.
      return Number.isFinite(t) && t >= (d.kind === "session" ? now.getTime() : startOfDay.getTime());
    })
    .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
  return future[0] ?? null;
}

/** Whole days from now to a date (0 = today). */
export const daysUntil = (date: string, now: Date = new Date()) => {
  const a = new Date(now); a.setHours(0, 0, 0, 0);
  const b = new Date(date); b.setHours(0, 0, 0, 0);
  return Math.round((b.getTime() - a.getTime()) / 86_400_000);
};

export type WeeklyActionId =
  | "unblockProject" | "deadline" | "completeProfile" | "startStrategic" | "continueProject"
  | "formation" | "mentoring" | "funding" | "dealRoom" | "market" | "allGood";
export type ActionTone = "blocked" | "alert" | "normal";

export interface WeeklyAction {
  id: WeeklyActionId;
  url: string;
  tone: ActionTone;
  /** Lower = more urgent. */
  urgency: number;
  deadline?: Deadline;
  projectName?: string | null;
}

export interface WeeklyActionContext {
  profileScore: number;
  hasStrategicAccess: boolean;
  projects: Array<{ id: string; name?: string | null; is_blocked?: boolean | null }>;
  deadline: Deadline | null;
  formationsCount: number;
  upcomingSessionsCount: number;
  applicationsCount: number;
  dealsCount: number;
  marketReportsCount: number;
  stage?: string | null;
  now?: Date;
}

const DEADLINE_URL: Record<DeadlineKind, string> = {
  milestone: "/dashboard",
  application: "/candidatures",
  session: "/mentors",
};

/**
 * "This week" actions: at most three, most urgent first (blocked project, deadline within 7 days, then the rest).
 * Strategic Pole actions are offered only to users who have access to it.
 */
export function weeklyActions(ctx: WeeklyActionContext, max = 3): WeeklyAction[] {
  const acts: WeeklyAction[] = [];
  const now = ctx.now ?? new Date();
  const blocked = ctx.projects.find((p) => p.is_blocked);

  if (ctx.hasStrategicAccess && blocked) {
    acts.push({ id: "unblockProject", url: `/pole-strategique/${blocked.id}`, tone: "blocked", urgency: 0, projectName: blocked.name });
  }
  if (ctx.deadline && daysUntil(ctx.deadline.date, now) <= 7) {
    acts.push({ id: "deadline", url: DEADLINE_URL[ctx.deadline.kind], tone: "alert", urgency: 1, deadline: ctx.deadline });
  }
  if (ctx.profileScore < 100) acts.push({ id: "completeProfile", url: "/onboarding", tone: "normal", urgency: 2 });
  if (ctx.hasStrategicAccess) {
    const current = ctx.projects.find((p) => !p.is_blocked);
    if (ctx.projects.length === 0) acts.push({ id: "startStrategic", url: "/pole-strategique", tone: "normal", urgency: 3 });
    else if (current) acts.push({ id: "continueProject", url: `/pole-strategique/${current.id}`, tone: "normal", urgency: 3, projectName: current.name });
  }
  if (ctx.formationsCount === 0) acts.push({ id: "formation", url: "/formations", tone: "normal", urgency: 4 });
  if (ctx.upcomingSessionsCount === 0) acts.push({ id: "mentoring", url: "/mentors", tone: "normal", urgency: 5 });
  if (ctx.applicationsCount === 0) acts.push({ id: "funding", url: "/financement", tone: "normal", urgency: 6 });
  if (ctx.dealsCount === 0 && (ctx.stage === "MVP" || ctx.stage === "Lancée")) {
    acts.push({ id: "dealRoom", url: "/deal-room", tone: "normal", urgency: 7 });
  }
  if (ctx.marketReportsCount === 0) acts.push({ id: "market", url: "/market-intelligence", tone: "normal", urgency: 8 });
  if (acts.length === 0) acts.push({ id: "allGood", url: "/roadmap", tone: "normal", urgency: 9 });

  return acts.sort((a, b) => a.urgency - b.urgency).slice(0, max);
}
