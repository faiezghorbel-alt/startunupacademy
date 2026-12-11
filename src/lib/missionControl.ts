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
