import { describe, expect, it } from 'vitest';
import fs from 'node:fs';
import Papa from 'papaparse';
import indiaMap from '@svg-maps/india';

describe('India state map data', () => {
  it('has a region with the same name for every state in companies.csv', () => {
    const csvUrl = new URL('../../public/data/companies.csv', import.meta.url);
    const csv = fs.readFileSync(csvUrl, 'utf8');
    const { data, errors } = Papa.parse(csv, {
      header: true,
      skipEmptyLines: 'greedy',
      dynamicTyping: false,
    });
    expect(errors).toEqual([]);

    const companyStates = new Set(data.map((company) => company.state).filter(Boolean));
    const mapRegions = new Set(indiaMap.locations.map((location) => location.name));

    for (const state of companyStates) {
      expect(mapRegions, `Map package is missing the ${state} region`).toContain(state);
    }
  });
});
