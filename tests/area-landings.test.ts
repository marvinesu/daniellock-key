import { describe, expect, it } from 'vitest';
import { areaLandingPath, newAreaLandings } from '../src/data/areaLandings';
import { locations } from '../src/data/locations';
import { getLocalServiceNote } from '../src/data/localServiceNotes';
import { detailServices } from '../src/data/serviceArchitecture';
import { serviceAreaGroups } from '../src/data/serviceAreas';

const approved = serviceAreaGroups.flatMap(({ areas }) => areas);
const canonicalServices = new Set(['/car-lockout/', ...detailServices.map(({ slug }) => `/${slug}/`)]);

describe("Daniel's dedicated coverage and service destinations", () => {
  it('maps every approved area to one distinct exact pathname and reuses existing locations', () => {
    const paths = approved.map((area) => areaLandingPath(area.name));
    expect(paths).toHaveLength(20);
    expect(paths.every(Boolean)).toBe(true);
    expect(new Set(paths).size).toBe(20);
    expect(areaLandingPath('Hollywood')).toBe('/locations/hollywood/');
    expect(areaLandingPath('West Hollywood')).toBe('/locations/west-hollywood/');
    expect(areaLandingPath('South Pasadena')).toBe('/locations/south-pasadena/');
    expect(areaLandingPath('East Pasadena')).toBe('/locations/east-pasadena/');
    expect(areaLandingPath('Riverside County')).toBeUndefined();
  });

  it('adds only missing, approved locations and assigns useful distinct preparation', () => {
    expect(newAreaLandings).toHaveLength(18);
    expect(new Set([...locations, ...newAreaLandings].map((item) => item.slug)).size).toBe(27);
    for (const field of ['heading', 'lede', 'advice'] as const) {
      expect(new Set(newAreaLandings.map((landing) => landing[field])).size).toBe(18);
    }
    for (const landing of newAreaLandings) {
      expect(approved.some(({ name }) => name === landing.name)).toBe(true);
      expect(landing.checklist).toHaveLength(3);
      expect(new Set(landing.checklist).size).toBe(3);
      expect(landing.nearby.every((name) => name !== landing.name && areaLandingPath(name))).toBe(true);
    }
  });

  it('links distinct customer services to canonical pages rather than aliases', () => {
    expect(canonicalServices.size).toBe(15);
    for (const area of approved) {
      const note = getLocalServiceNote(area.name);
      expect(note?.links.length).toBeGreaterThan(0);
      expect(note?.links.every((href) => canonicalServices.has(href))).toBe(true);
    }
  });
});
