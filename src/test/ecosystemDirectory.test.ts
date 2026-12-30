import { describe, expect, it } from 'vitest';
import { GREEN_ACTORS, MAPPING_ACTORS } from '@/data/ecosystemDirectory';
import { declaredGovernorates, filterDirectory, directoryMapValues } from '@/lib/ecosystemDirectory';

describe('Green and Mapping directory', () => {
  it('finds the updated Bako location in Ben Arous, not Tunis', () => {
    const bako = GREEN_ACTORS.find(a => a.name === 'Bako Motors')!;
    expect(bako.governorates).toEqual(['Ben Arous']);
    expect(filterDirectory([bako], { geography: 'Tunis' })).toEqual([]);
    expect(filterDirectory([bako], { geography: 'Ben Arous' })).toEqual([bako]);
  });
  it('combines exact category, sector, search and geography filters', () => {
    const a = GREEN_ACTORS.find(a => a.name === 'Wattnow')!;
    expect(filterDirectory(GREEN_ACTORS, { search: 'WATTNOW', category: a.category, sector: a.sector, geography: 'Tunis' })).toEqual([a]);
    expect(filterDirectory([a], { category: 'Structures Publiques' })).toEqual([]);
  });
  it('does not place national coverage into Tunis', () => {
    expect(declaredGovernorates('Tunis (National)', ['Tunis'])).toEqual([]);
    expect(declaredGovernorates('Tunis (Ariana)', ['Tunis', 'Ariana'])).toEqual(['Ariana']);
    const national = MAPPING_ACTORS.find(a => a.name === 'Startup Tunisia')!;
    expect(national.national).toBe(true);
    expect(directoryMapValues([national])).toEqual({});
    expect(filterDirectory([national], { geography: 'national' })).toEqual([national]);
  });
  it('only marks sourced updates as consulted and keeps original entries', () => {
    const sourceOnly = filterDirectory(GREEN_ACTORS, { verified: true });
    expect(sourceOnly.length).toBeGreaterThan(0);
    expect(sourceOnly.every(a => a.sources?.length && a.checkedAt)).toBe(true);
    expect(GREEN_ACTORS.some(a => !a.checkedAt)).toBe(true);
    for (const actors of [GREEN_ACTORS, MAPPING_ACTORS]) expect(new Set(actors.map(a => a.id)).size).toBe(actors.length);
  });
  it('counts a multi-region actor once per governorate, matching filter results', () => {
    const anme = GREEN_ACTORS.find(a => a.name === 'ANME')!;
    const counts = directoryMapValues([anme]);
    expect(counts['Sfax']).toBe(1);
    expect(Object.values(counts).reduce((s, n) => s+n, 0)).toBe(7);
    expect(filterDirectory([anme], { geography: 'Sfax' })).toEqual([anme]);
  });
});
