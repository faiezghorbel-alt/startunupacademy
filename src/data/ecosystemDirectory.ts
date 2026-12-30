import { ecosystemElements } from './ecosystemElements';
import { greenActors } from './greenEcosystemData';
import { TUNISIA_BOUNDARIES } from './tunisiaBoundaries';
import { ACTOR_UPDATES, DIRECTORY_ADDITIONS } from './ecosystemUpdates';
import { declaredGovernorates, type DirectoryActor } from '@/lib/ecosystemDirectory';
const names = TUNISIA_BOUNDARIES.map(g => g.name);
const enrich = (a: Omit<DirectoryActor, 'governorates' | 'national'>): DirectoryActor => ({
  ...a, governorates: declaredGovernorates(a.location, names), national: /national|international|24 gouvernorats/i.test(a.location), ...ACTOR_UPDATES[a.name],
});
export const MAPPING_ACTORS: DirectoryActor[] = [
  ...ecosystemElements.map(a => enrich({ id: a.id, name: a.name, symbol: a.symbol, category: a.category, description: a.description, services: a.services, location: a.location, phase: a.target_phase, duration: a.duration })),
  ...DIRECTORY_ADDITIONS.filter(a => a.id === 'UP-FLY' || a.id === 'UP-NET'),
];
export const GREEN_ACTORS: DirectoryActor[] = [
  ...greenActors.map(a => enrich({ id: a.id, name: a.name, symbol: a.symbol, category: a.category, description: a.description, services: a.activities, location: a.location, sector: a.sector })),
  ...DIRECTORY_ADDITIONS.filter(a => a.id === 'UP-GOVI' || a.id === 'UP-GGJ'),
];
