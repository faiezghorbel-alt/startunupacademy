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
