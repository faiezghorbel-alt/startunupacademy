export type AccompanistRole = "incubator" | "mentor" | "investor";
export const ACCOMPANIST_ROLES: AccompanistRole[] = ["incubator", "mentor", "investor"];

export const ROLE_TITLES: Record<AccompanistRole, string> = {
  incubator: "Incubateur / Pépinière",
  mentor: "Mentor / Formateur",
  investor: "Investisseur / Deal Room",
};

export type CockpitTab = "pipeline" | "sessions" | "deals";
export const COCKPIT_TABS: CockpitTab[] = ["pipeline", "sessions", "deals"];

/** Tab opened first for each role. */
export const DEFAULT_TAB: Record<AccompanistRole, CockpitTab> = {
  incubator: "pipeline",
  mentor: "sessions",
  investor: "deals",
};

export const parseAccompanistRole = (v?: string | null): AccompanistRole | null =>
  ACCOMPANIST_ROLES.includes(v as AccompanistRole) ? (v as AccompanistRole) : null;

export const parseCockpitTab = (v?: string | null): CockpitTab | null =>
  COCKPIT_TABS.includes(v as CockpitTab) ? (v as CockpitTab) : null;

/** A project is in alert when nothing happened on it for more than this many days. */
export const ALERT_DAYS = 14;

export interface Tracked {
  id: string;
  /** Founder (startup) the item belongs to. */
  ownerId: string;
  /** ISO date of the last activity; a future date (planned session) counts as active. */
  lastActivity: string | null;
}

export function staleItems<T extends Tracked>(items: T[], now: Date = new Date()): T[] {
  const limit = now.getTime() - ALERT_DAYS * 86_400_000;
  return items.filter((i) => i.lastActivity != null && new Date(i.lastActivity).getTime() < limit);
}

export const followedStartups = (items: Array<{ ownerId: string }>) => new Set(items.map((i) => i.ownerId)).size;

export interface LegalRow {
  startup_act_labeled?: boolean | null;
  startup_act_application_date?: string | null;
  startup_act_verified?: boolean | null;
}

/**
 * Pre-label → Startup Act label: a file is pre-label once the label is declared or applied for,
 * and labelled once an administrator has verified it. `rate` is null when no file is pre-label.
 */
export function labelPassRate(rows: LegalRow[] | null | undefined) {
  const list = rows || [];
  const labeled = list.filter((r) => r.startup_act_verified).length;
  const preLabel = list.filter((r) => r.startup_act_verified || r.startup_act_labeled || r.startup_act_application_date).length;
  return { preLabel, labeled, rate: preLabel > 0 ? Math.round((labeled / preLabel) * 100) : null };
}

const CLOSED_STAGES = ["closed_won", "closed_lost"];

/** Deal Room opportunities still open (not won, not lost). */
export const activeDeals = <T extends { pipeline_stage?: string | null }>(deals: T[] | null | undefined): T[] =>
  (deals || []).filter((d) => !CLOSED_STAGES.includes(d.pipeline_stage || ""));

/* ---------- Role views (mentor, investor, incubator) ---------- */

const DAY = 86_400_000;
const lower = (v?: string | null) => (v || "").toLowerCase();

/** Locale used to print dates in the interface language. */
export const dateLocale = (lang?: string | null) => (lower(lang).startsWith("ar") ? "ar-TN" : lower(lang).startsWith("en") ? "en-GB" : "fr-FR");

export interface MentorSessionRow {
  id: string;
  startup_user_id: string;
  scheduled_at: string | null;
  status?: string | null;
}

const OPEN_SESSION = ["pending", "confirmed"];

/** Sessions still to hold (pending or confirmed) within the next 7 days. */
export function sessionsThisWeek<T extends MentorSessionRow>(sessions: T[], now: Date = new Date()): T[] {
  const start = now.getTime();
  return sessions.filter((s) => {
    if (!s.scheduled_at || !OPEN_SESSION.includes(lower(s.status))) return false;
    const at = new Date(s.scheduled_at).getTime();
    return at >= start && at <= start + 7 * DAY;
  });
}

/** Booking requests waiting for the mentor's answer, soonest first. */
export const pendingRequests = <T extends MentorSessionRow>(sessions: T[]): T[] =>
  sessions.filter((s) => lower(s.status) === "pending").sort((a, b) => (a.scheduled_at || "").localeCompare(b.scheduled_at || ""));

/** Startups with at least one session that was not cancelled, each counted once. */
export const accompaniedStartups = (sessions: MentorSessionRow[]) =>
  new Set(sessions.filter((s) => lower(s.status) !== "cancelled").map((s) => s.startup_user_id)).size;

export interface DealRow {
  id: string;
  title: string;
  status?: string | null;
  is_public?: boolean | null;
  nda_required?: boolean | null;
  deadline?: string | null;
  amount_target_tnd?: number | string | null;
  amount_raised_tnd?: number | string | null;
  round_type?: string | null;
  created_at?: string | null;
}
export interface InterestRow {
  deal_id: string;
  status?: string | null;
  nda_signed_at?: string | null;
}

export const INTEREST_STATUSES = ["interested", "in_dd", "committed", "passed"] as const;
export type InterestStatus = (typeof INTEREST_STATUSES)[number];

/** Public deals still open to investors. */
export const openPublicDeals = <T extends DealRow>(deals: T[]): T[] => deals.filter((d) => d.is_public && lower(d.status) === "open");

export function interestsByStatus(interests: InterestRow[]): Record<InterestStatus, number> {
  const out: Record<InterestStatus, number> = { interested: 0, in_dd: 0, committed: 0, passed: 0 };
  interests.forEach((i) => {
    const s = lower(i.status) as InterestStatus;
    if (s in out) out[s] += 1;
  });
  return out;
}

/** Share of the target already raised, 0–100. */
export function raisedPercent(deal: Pick<DealRow, "amount_target_tnd" | "amount_raised_tnd">): number {
  const target = Number(deal.amount_target_tnd) || 0;
  if (target <= 0) return 0;
  return Math.max(0, Math.min(100, Math.round(((Number(deal.amount_raised_tnd) || 0) / target) * 100)));
}

export const DEAL_DEADLINE_DAYS = 14;
export interface InvestorTodo<T extends DealRow = DealRow> {
  kind: "deadline" | "nda";
  deal: T;
  /** Whole days until the deadline (deadline items only). */
  days?: number;
}

/**
 * What an investor must handle: deals they follow (interest not passed) closing within 14 days,
 * then followed deals whose NDA is required and not signed yet.
 */
export function investorTodo<T extends DealRow>(deals: T[], interests: InterestRow[], now: Date = new Date()): InvestorTodo<T>[] {
  const mine = new Map(interests.filter((i) => lower(i.status) !== "passed").map((i) => [i.deal_id, i]));
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime();
  const followed = deals.filter((d) => mine.has(d.id) && lower(d.status) !== "closed");
  const deadlines = followed
    .filter((d) => d.deadline)
    .map((d) => {
      const [y, m, day] = String(d.deadline).slice(0, 10).split("-").map(Number);
      return { kind: "deadline" as const, deal: d, days: Math.round((new Date(y, m - 1, day).getTime() - today) / DAY) };
    })
    .filter((x) => x.days >= 0 && x.days <= DEAL_DEADLINE_DAYS)
    .sort((a, b) => a.days - b.days);
  const ndas = followed.filter((d) => d.nda_required && !mine.get(d.id)?.nda_signed_at).map((d) => ({ kind: "nda" as const, deal: d }));
  return [...deadlines, ...ndas];
}

export interface OwnedApplication {
  id: string;
  status?: string | null;
  submission_date?: string | null;
  created_at?: string | null;
}

/** Applications an incubator still has to examine: status "submitted", oldest first. */
export const applicationsToReview = <T extends OwnedApplication>(apps: T[]): T[] =>
  apps
    .filter((a) => lower(a.status) === "submitted")
    .sort((a, b) => (a.submission_date || a.created_at || "").localeCompare(b.submission_date || b.created_at || ""));

export type ApplicationDecision = "interview" | "accepted" | "rejected";

/**
 * Statuses a program owner may give an application: a submitted one can go to interview, be accepted or rejected;
 * one in interview can be accepted or rejected; anything else is no longer (or not yet) theirs to decide.
 * The set_owned_application_status database function enforces the same rule.
 */
export function nextApplicationStatuses(status?: string | null): ApplicationDecision[] {
  if (lower(status) === "submitted") return ["interview", "accepted", "rejected"];
  if (lower(status) === "interview") return ["accepted", "rejected"];
  return [];
}

export type RoleStatus = "pending" | "approved" | "rejected";
export interface RoleGrant {
  role_type: string;
  status?: RoleStatus | string | null;
}
export type RoleViewAccess = "open" | "pending" | "rejected" | "missing";

/** Roles an administrator validated; the startuper role is validated as soon as it is added. */
export const approvedRoles = <T extends RoleGrant>(roles: T[]): T[] => roles.filter((r) => r.status === "approved");

/**
 * A mentor, investor or incubator view opens only once an administrator validated that role
 * (administrators open every view). The database decides the status; this only reads it.
 */
export function roleViewAccess(role: AccompanistRole, roles: RoleGrant[], isAdmin: boolean): RoleViewAccess {
  if (isAdmin) return "open";
  const grant = roles.find((r) => r.role_type === role);
  if (!grant) return "missing";
  if (grant.status === "approved") return "open";
  return grant.status === "rejected" ? "rejected" : "pending";
}
