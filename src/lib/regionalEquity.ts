import { TUNISIA_GOVERNORATES } from "@/data/tunisiaGovernorates";

/** Interior regions: the North-West, Centre-West and South-West development regions. */
export const INTERIOR_REGIONS = ["Nord-Ouest", "Centre-Ouest", "Sud-Ouest"];

export interface RegionStat {
  name: string;
  projects: number;
  /** Legal files (startups with a compliance record). */
  files: number;
  /** Files whose Startup Act label is verified. */
  labeled: number;
  /** labeled / files, in %; null when the area has no legal file. */
  rate: number | null;
}

const rate = (labeled: number, files: number) => (files > 0 ? Math.round((labeled / files) * 100) : null);

/** Crosses projects per governorate with the Startup Act labelling rate. */
export function regionalCross(
  projectsByGovernorate: Record<string, number>,
  legalFiles: Array<{ governorate?: string | null; verified?: boolean | null }>
): RegionStat[] {
  return TUNISIA_GOVERNORATES.map((g) => {
    const files = legalFiles.filter((f) => f.governorate === g.name);
    const labeled = files.filter((f) => f.verified).length;
    return { name: g.name, projects: projectsByGovernorate[g.name] || 0, files: files.length, labeled, rate: rate(labeled, files.length) };
  });
}

/** Tunis, Sfax, Sousse and the interior regions, side by side. */
export function zoneSummary(stats: RegionStat[]): RegionStat[] {
  const interior = new Set(TUNISIA_GOVERNORATES.filter((g) => INTERIOR_REGIONS.includes(g.region)).map((g) => g.name));
  const sum = (name: string, keep: (s: RegionStat) => boolean): RegionStat => {
    const rows = stats.filter(keep);
    const files = rows.reduce((n, r) => n + r.files, 0);
    const labeled = rows.reduce((n, r) => n + r.labeled, 0);
    return { name, projects: rows.reduce((n, r) => n + r.projects, 0), files, labeled, rate: rate(labeled, files) };
  };
  return [
    sum("Tunis", (s) => s.name === "Tunis"),
    sum("Sfax", (s) => s.name === "Sfax"),
    sum("Sousse", (s) => s.name === "Sousse"),
    sum("Régions intérieures", (s) => interior.has(s.name)),
  ];
}
