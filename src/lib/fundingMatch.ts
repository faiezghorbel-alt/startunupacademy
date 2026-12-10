export interface FundingMatchProfile {
  stage?: string;
  sector?: string;
  wilaya?: string;
  bmValidated?: boolean;
  mvpScore?: number | null;
  capitalStage?: string;
}

/** Match score (0-100) between a funding program and the founder's project; null when nothing is known yet. */
export function computeMatchScore(program: any, profile: FundingMatchProfile) {
  if (!profile?.stage && !profile?.sector && !profile?.wilaya && !profile?.capitalStage) return null;
  let score = 50;
  const stageMatchers = [profile.stage, profile.capitalStage].filter(Boolean) as string[];
  if (stageMatchers.length && program.stages?.some((s: string) => stageMatchers.includes(s))) score += 25;
  if (profile.sector && (program.sectors?.length === 0 || program.sectors?.includes(profile.sector))) score += 15;
  // BM validated bonus on early stages
  if (profile.bmValidated && program.stages?.some((s: string) => ["ideation","prototype","mvp"].includes(s))) score += 10;
  // MVP validated bonus on later stages
  if ((profile.mvpScore ?? 0) >= 60 && program.stages?.some((s: string) => ["mvp","traction","growth"].includes(s))) score += 10;
  // Regional targeting bonus
  if (profile.wilaya) {
    const targets: string[] | null = program.target_governorates || null;
    if (!targets || targets.length === 0) score += 2; // national programs
    else if (targets.includes(profile.wilaya)) score += 15 + (program.regional_priority ? 5 : 0);
    else score -= 10; // explicitly excludes user's region
  }
  if (program.is_active) score += 5;
  if (program.deadline) {
    const days = (new Date(program.deadline).getTime() - Date.now()) / 86400000;
    if (days > 0 && days < 60) score += 5;
  }
  return Math.max(0, Math.min(100, score));
}

/** A program counts as matched from this score, as on the funding page. */
export const MATCH_THRESHOLD = 70;
