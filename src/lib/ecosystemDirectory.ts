/** Directory rules: declared locations remain distinct from source-confirmed information. */
export interface DirectoryActor {
  id: string;
  name: string;
  symbol: string;
  category: string;
  description: string;
  services: string[];
  location: string;
  phase?: string;
  duration?: string;
  sector?: string;
  governorates: string[];
  national: boolean;
  sources?: { label: string; url: string }[];
  checkedAt?: string;
}
export interface DirectoryFilters {
  search?: string;
  category?: string;
  sector?: string;
  geography?: string;
  verified?: boolean;
}
const normal = (s: string) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLocaleLowerCase().trim();
export function filterDirectory(actors: DirectoryActor[], f: DirectoryFilters): DirectoryActor[] {
  const q = normal(f.search ?? '');
  return actors.filter(a =>
    (!q || normal([a.name, a.category, a.sector, a.description, a.location, a.phase, ...a.services].join(' ')).includes(q)) &&
    (!f.category || a.category === f.category) &&
    (!f.sector || a.sector === f.sector) &&
    (!f.verified || !!a.checkedAt) &&
    (!f.geography || (f.geography === 'national' ? a.national : f.geography === 'unknown' ? !a.national && !a.governorates.length : a.governorates.includes(f.geography)))
  );
}
export function directoryMapValues(actors: DirectoryActor[]): Record<string, number> {
  const values: Record<string, number> = {};
  for (const a of actors) for (const g of new Set(a.governorates)) values[g] = (values[g] ?? 0) + 1;
  return values;
}
/** Use only a governorate explicitly named in the original location. Never place national coverage in Tunis. */
export function declaredGovernorates(location: string, names: readonly string[]): string[] {
  if (/national|international|toute la tunisie|24 gouvernorats/i.test(location)) return [];
  const text = normal(location);
  const matches = names.filter(n => new RegExp(`(^|[^a-z])${normal(n)}([^a-z]|$)`).test(text));
  // "Tunis (Ariana)" is a declared Ariana address, not two offices.
  return matches.length > 1 ? matches.filter(n => n !== 'Tunis') : matches;
}
