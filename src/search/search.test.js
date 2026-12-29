import { beforeAll, describe, expect, it } from 'vitest';
import fs from 'node:fs';
import Papa from 'papaparse';
import { bestDistinctPairing, compareWord, joinedNameMatch, maximumTypoDistance } from './match.js';
import { editDistance, normaliseText, prepareName, prepareQuery, spellingForm } from './normalise.js';
import { buildIndex, search } from './search.js';

let companies;
let index;

beforeAll(() => {
  const csvUrl = new URL('../../public/data/companies.csv', import.meta.url);
  const csv = fs.readFileSync(csvUrl, 'utf8');
  const parsed = Papa.parse(csv, { header: true, skipEmptyLines: 'greedy', dynamicTyping: false });
  expect(parsed.errors).toEqual([]);
  companies = parsed.data;
  index = buildIndex(companies);
});

describe('normalization and word comparison', () => {
  it('normalizes accents, punctuation, abbreviations, and joined suffix abbreviations', () => {
    expect(normaliseText('  Café—PVT.Ltd.  ')).toBe('cafe private limited');
    expect(normaliseText('Northwind pvtltd')).toBe('northwind private limited');
    expect(normaliseText('PRIVATE   LIMITED')).toBe('private limited');
    expect(normaliseText('हिंदी')).toBe('');
    expect(normaliseText('🙂')).toBe('');
  });

  it('preserves company type while removing suffixes only from ordinary words', () => {
    const privateName = prepareName('Example Private Limited');
    const publicName = prepareName('Example Limited');
    const query = prepareQuery('Example privte limted');
    expect(privateName.type).toBe('private');
    expect(publicName.type).toBe('public');
    expect(privateName.meaningfulWords).toEqual(['example']);
    expect(query.meaningfulWords).toEqual(['example']);
    expect(query.typeIndicator).toBe('private');
  });

  it('keeps India meaningful and treats only the approved suffix-like words as fillers', () => {
    expect(prepareQuery('India pvt ltd').meaningfulWords).toEqual(['india']);
    expect(prepareQuery('private limited llp p').meaningfulWords).toEqual([]);
    expect(prepareQuery('privte limted').meaningfulWords).toEqual([]);
  });

  it('folds all approved spelling forms', () => {
    expect(spellingForm('zephyrus')).toBe('zefirus');
    expect(spellingForm('westbrooke')).toBe('vestbruke');
    expect(spellingForm('deep')).toBe('dip');
    expect(spellingForm('school')).toBe('schul');
    expect(spellingForm('aarohan')).toBe('arohan');
  });

  it('uses one adjacent transposition as one edit', () => {
    expect(editDistance('logistcis', 'logistics')).toBe(1);
    expect(compareWord('logistcis', 'logistics')).toEqual({ score: 0.8, kind: 'spelling' });
  });

  it('applies typo limits by typed-word length and rejects over-limit words', () => {
    expect(maximumTypoDistance('abc')).toBe(0);
    expect(maximumTypoDistance('abcdef')).toBe(1);
    expect(maximumTypoDistance('abcdefg')).toBe(2);
    expect(compareWord('in', 'india')).toEqual({ score: 0.9, kind: 'prefix' });
    expect(compareWord('in', 'foods')).toBeNull();
    expect(compareWord('in', 'on')).toBeNull();
    expect(compareWord('devgri', 'devgiri')).toEqual({ score: 0.8, kind: 'spelling' });
    expect(compareWord('devgri', 'devgirihealthcare')).toEqual({ score: 0.6, kind: 'spelling' });
    expect(compareWord('indrxxani', 'indrayani')).toEqual({ score: 0.7, kind: 'spelling' });
    expect(compareWord('indrxxxxi', 'indrayani')).toBeNull();
  });

  it('uses spelling equivalence before edit-distance spelling scores', () => {
    expect(compareWord('zefirus', 'zephyrus')).toEqual({ score: 0.85, kind: 'spelling' });
    expect(compareWord('vestbrooke', 'westbrooke')).toEqual({ score: 0.85, kind: 'spelling' });
    expect(compareWord('dip', 'deep')).toEqual({ score: 0.85, kind: 'spelling' });
  });

  it('finds an optimal distinct pairing instead of consuming the best word greedily', () => {
    const pairing = bestDistinctPairing(['in', 'indrayani'], ['indrayani', 'india']);
    expect(pairing.complete).toBe(true);
    expect(pairing.matchedWords).toEqual([
      { queryWord: 'in', candidateWord: 'india', score: 0.9, kind: 'prefix' },
      { queryWord: 'indrayani', candidateWord: 'indrayani', score: 1, kind: 'exact' },
    ]);
    expect(bestDistinctPairing(['indrayani', 'india'], ['indrayani']).complete).toBe(false);
    expect(bestDistinctPairing(['indrayani', 'india'], ['indrayani'], { partial: true }).matchedCount).toBe(1);
  });

  it('recognizes joined prefixes and joined typos', () => {
    expect(joinedNameMatch(['devgiri', 'chemicals'], ['devgiri', 'chemicals'])).toMatchObject({
      level: 'B', score: 0.85, matchedWords: [
        { candidateWord: 'devgiri', kind: 'joined' },
        { candidateWord: 'chemicals', kind: 'joined' },
      ],
    });
    expect(joinedNameMatch(['devgiri', 'chemicalx'], ['devgiri', 'chemicals'])).toMatchObject({ level: 'C', score: 0.7 });
    expect(joinedNameMatch(['zefiruslogistics'], ['zephyrus', 'logistics']).level).toBe('C');
  });
});

describe('real CSV acceptance cases', () => {
  const sameSix = [
    'U82121TN2018PTC174117',
    'U52469TN2007PTC116303',
    'U97758MH2006PTC122331',
    'U53599GJ2003PTC105617',
    'U99128UP1986PTC150553',
    'U79601GJ1996PLC163431',
  ];

  it.each([
    ['devgiri chemicals', 'A', sameSix],
    ['Devgri Chemicals', 'C', sameSix],
    ['chemicals devgiri', 'B', sameSix],
    ['devgirichemicals', 'B', sameSix],
    ['dev giri chemicals', 'B', sameSix],
    ['devgiri chemicals privte limted', 'A', sameSix],
  ])('%s returns the six expected records in deterministic order', (query, level, expectedNumbers) => {
    const result = search(index, query);
    expect(result.mode).toBe('name');
    expect(result.results.map((item) => item.company.company_number)).toEqual(expectedNumbers);
    expect(result.results.every((item) => item.level === level)).toBe(true);
    expect(result.results.at(-1).company.name).toBe('Lotusfield Chemicals (India) Limited');
    expect(result.results.at(-1).matchedField).toBe('old_name');
    if (query === 'devgiri chemicals privte limted') {
      expect(result.results.every((item) => item.exactFullName === false)).toBe(true);
    }
  });

  it.each([
    'Manthan Logistics P',
    'Manthan Logistics Pr',
    'Manthan Logistics Pri',
    'Manthan Logistics Priv',
    'Manthan Logistics Priva',
    'Manthan Logistics Privat',
    'Manthan Logistics Private',
    'Manthan Logistics L',
    'Manthan Logistics Li',
    'Manthan Logistics Lim',
    'Manthan Logistics Limi',
    'Manthan Logistics Limit',
    'Manthan Logistics Limited',
  ])('treats the half-typed suffix in "%s" as filler', (query) => {
    const result = search(index, query);
    expect(result.mode).toBe('name');
    expect(result.results).toHaveLength(7);
  });

  it('returns the approved Vasundhara, Arohan, and Zefirus result orders', () => {
    const vasundhara = search(index, 'Vasundhara Packaging');
    expect(vasundhara.results).toHaveLength(4);
    expect(vasundhara.results.map((item) => item.matchedField)).toEqual(['current_name', 'current_name', 'current_name', 'old_name']);

    const arohan = search(index, 'Arohan Steels');
    expect(arohan.results).toHaveLength(2);
    expect(arohan.results.map((item) => item.company.name)).toEqual([
      'Aarohan Steels Private Limited', 'Aarohan Steels Private Limited',
    ]);

    const zefirus = search(index, 'Zefirus Logistics');
    expect(zefirus.results.map((item) => item.company.company_number)).toEqual([
      'U43191KA2020PTC101644', 'U57492WB1988PTC158362',
    ]);
    expect(zefirus.results[1].matchedField).toBe('old_name');
  });

  it('ranks the exact old-name Limited match first for the approved suffix query', () => {
    const result = search(index, 'devgiri chemicals limited');
    expect(result.mode).toBe('name');
    expect(result.results).toHaveLength(6);
    expect(result.results[0]).toMatchObject({
      level: 'A',
      exactFullName: true,
      matchedField: 'old_name',
      score: 1.05,
      company: {
        company_number: 'U79601GJ1996PLC163431',
        name: 'Lotusfield Chemicals (India) Limited',
        old_name: 'Devgiri Chemicals Limited',
      },
    });
  });

  it('removes fuzzy suffix fillers before joined matching and keeps the type bonus', () => {
    const result = search(index, 'devgirichemicals privte limted');
    expect(result.mode).toBe('name');
    expect(result.results.map((item) => item.company.company_number)).toEqual([
      'U82121TN2018PTC174117',
      'U52469TN2007PTC116303',
      'U97758MH2006PTC122331',
      'U53599GJ2003PTC105617',
      'U99128UP1986PTC150553',
      'U79601GJ1996PLC163431',
    ]);
    expect(result.results.every((item) => item.matchCategory === 'joined-prefix')).toBe(true);
    expect(result.results[0].score).toBe(0.9);
    expect(result.results.at(-1).matchedField).toBe('old_name');
  });

  it('returns four Udayan matches with the current and historical matches first', () => {
    const result = search(index, 'udayan chemicals');
    expect(result.results).toHaveLength(4);
    expect(result.results.slice(0, 2).map((item) => item.company.company_number)).toEqual([
      'U59778KL1992PTC131373', 'U52469TN2007PTC116303',
    ]);
    expect(result.results[0].matchedField).toBe('current_name');
    expect(result.results[1].matchedField).toBe('old_name');
  });

  it('finds an exact full old name and keeps the current company name in its record', () => {
    const commonOldName = search(index, 'everline foods');
    expect(commonOldName.results).toHaveLength(1);
    expect(commonOldName.results[0].company.company_number).toBe('U91543WB1991PTC100411');
    expect(commonOldName.results[0].matchedField).toBe('old_name');

    const result = search(index, 'Everline Foods Pvt Ltd');
    expect(result.results).toHaveLength(1);
    expect(result.results[0]).toMatchObject({
      matchedField: 'old_name',
      exactFullName: true,
      company: {
        company_number: 'U91543WB1991PTC100411',
        name: 'Quillon Agro India Private Limited',
        old_name: 'Everline Foods Pvt Ltd',
      },
    });
  });

  it('keeps all duplicate-name records and uses company numbers as their identities', () => {
    const result = search(index, 'devgiri chemicals');
    expect(result.results).toHaveLength(6);
    expect(new Set(result.results.map((item) => item.company.company_number)).size).toBe(6);
    expect(result.results.filter((item) => item.company.name === 'Devgiri Chemicals Private Limited')).toHaveLength(5);
    expect(result.results.every((item) => typeof item.company.company_number === 'string')).toBe(true);
  });

  it('ranks the public Limited company first when the query specifies Limited', () => {
    const result = search(index, 'Manthan Logistics Limited');
    expect(result.results).toHaveLength(7);
    expect(result.results[0].company.company_number).toBe('U10105KL2018PLC137675');
    expect(result.results[0].score).toBe(1.05);
    expect(result.results[0].exactFullName).toBe(true);
    expect(result.results.slice(1).every((item) => item.company.name.endsWith('Private Limited'))).toBe(true);
  });

  it('treats India as meaningful and keeps current and old names separate', () => {
    const result = search(index, 'manthan logistics india');
    expect(result.results.map((item) => item.company.company_number)).toEqual(['U42931RJ2008PTC175761']);
    expect(result.results[0].matchedWords.map((word) => word.queryWord)).toEqual(['manthan', 'logistics', 'india']);
  });

  it('returns Devgiri Software current-name and old-name records in that order', () => {
    const result = search(index, 'devgiri software');
    expect(result.results.map((item) => item.company.company_number)).toEqual([
      'U58578KA1989PTC136031', 'U42433UP1990PTC116029',
    ]);
    expect(result.results.map((item) => item.matchedField)).toEqual(['current_name', 'old_name']);
  });

  it('returns exactly the 12 Indrayani records with India paired to a separate name word', () => {
    const result = search(index, 'in indrayani');
    expect(result.mode).toBe('name');
    expect(result.results).toHaveLength(12);
    expect(result.results.every((item) => item.matchedWords.some((pair) => pair.queryWord === 'in' && pair.candidateWord === 'india'))).toBe(true);
    expect(result.results.every((item) => item.matchedWords.some((pair) => pair.queryWord === 'indrayani' && pair.candidateWord === 'indrayani'))).toBe(true);
  });

  it('does not mark fuzzy spelling matches as exact full-name matches', () => {
    const result = search(index, 'Devgri Chemicals');
    expect(result.results.every((item) => item.level === 'C')).toBe(true);
    expect(result.results.every((item) => item.exactFullName === false)).toBe(true);
  });

  it('distinguishes exact, partial, and closest company-number matches', () => {
    const exact = search(index, 'u16488tg 1997 ptc 100685');
    expect(exact).toMatchObject({ mode: 'number', numberMatchType: 'exact' });
    expect(exact.numberMatchLabel).toBe('Exact');
    expect(exact.results.map((item) => item.company.company_number)).toEqual(['U16488TG1997PTC100685']);
    expect(exact.results[0].numberMatchType).toBe('exact');

    const partial = search(index, '100685');
    expect(partial.numberMatchType).toBe('partial');
    expect(partial.numberMatchLabel).toBe('Partial number match');
    expect(partial.results.map((item) => item.company.company_number)).toEqual(['U16488TG1997PTC100685']);
    expect(partial.results[0].numberMatchType).toBe('partial');

    const closest = search(index, 'U16488TG1997PTC100658');
    expect(closest.numberMatchType).toBe('closest');
    expect(closest.numberMatchLabel).toBe('Closest match');
    expect(closest.numberMatchMessage).toBe('No exact company number. Closest match');
    expect(closest.results.map((item) => item.company.company_number)).toEqual(['U16488TG1997PTC100685']);
    expect(closest.results[0].numberMatchType).toBe('closest');
    expect(closest.results[0].editDistance).toBe(1);
  });

  it.each([
    'CIN: U16488TG1997PTC100685',
    'CIN U16488TG1997PTC100685',
    '(U16488TG1997PTC100685),',
    'Manthan Logistics U16488TG1997PTC100685',
  ])('extracts a pasted full company number from "%s"', (query) => {
    const result = search(index, query);
    expect(result.mode).toBe('number');
    expect(result.numberMatchType).toBe('exact');
    expect(result.results.map((item) => item.company.company_number)).toEqual(['U16488TG1997PTC100685']);
  });

  it('preserves pre-filter totals when the selected state hides every complete match', () => {
    const result = search(index, 'devgiri chemicals', { state: 'Kerala' });
    expect(result.totalBeforeFilters).toBe(6);
    expect(result.totalResultsBeforeFilters).toBe(6);
    expect(result.results).toEqual([]);
    expect(result.totalAfterFilters).toBe(0);
    expect(result.stateCounts.Kerala).toBe(0);
  });

  it('applies state and status filters with AND semantics and computes each option count using the other filter', () => {
    const byStatus = search(index, 'devgiri chemicals', { status: 'Active' });
    expect(byStatus.totalBeforeFilters).toBe(6);
    expect(byStatus.results).toHaveLength(3);
    expect(byStatus.stateCounts['Tamil Nadu']).toBe(2);
    expect(byStatus.statusCounts.Amalgamated).toBe(2);

    const combined = search(index, 'devgiri chemicals', { state: 'Tamil Nadu', status: 'Active' });
    expect(combined.totalBeforeFilters).toBe(6);
    expect(combined.results.map((item) => item.company.company_number)).toEqual([
      'U82121TN2018PTC174117', 'U52469TN2007PTC116303',
    ]);
    expect(combined.stateCounts['Tamil Nadu']).toBe(2);
    expect(combined.statusCounts.Active).toBe(2);
  });

  it('returns partial results only after no complete result and meets the rounded-up threshold', () => {
    const result = search(index, 'agro foods');
    expect(result.mode).toBe('partial');
    expect(result.totalBeforeFilters).toBe(0);
    expect(result.totalResultsBeforeFilters).toBeGreaterThan(0);
    expect(result.results.every((item) => item.matchedCount >= 1)).toBe(true);
    expect(result.results.every((item) => item.matchCategory === 'partial')).toBe(true);
    expect(search(index, 'Tata Motors').results).toEqual([]);

    const threeWords = search(index, 'agro foods india');
    expect(threeWords.mode).toBe('partial');
    expect(threeWords.results.length).toBeGreaterThan(0);
    expect(threeWords.results.every((item) => item.matchedCount >= 2)).toBe(true);
  });

  it('provides the required hints and truncates the query to 100 characters', () => {
    expect(search(index, 'x')).toMatchObject({ mode: 'hint', hint: 'Type at least 2 characters' });
    expect(search(index, 'pvt ltd')).toMatchObject({ mode: 'hint', hint: 'Add a distinctive word from the name' });
    expect(search(index, 'हिंदी')).toMatchObject({
      mode: 'hint',
      hint: 'Names here are in English letters. Try the name or company number',
    });
    expect(search(index, '🙂')).toMatchObject({
      mode: 'hint',
      hint: 'Names here are in English letters. Try the name or company number',
    });
    expect(search(index, '   ').mode).toBe('browse');
    expect(search(index, `${'Devgiri '.repeat(20)}Chemicals`).query).toHaveLength(100);
  });

  it('keeps source rows unchanged and preserves string company numbers in the index', () => {
    const before = JSON.stringify(companies[0]);
    const smallIndex = buildIndex(companies.slice(0, 1));
    expect(JSON.stringify(companies[0])).toBe(before);
    expect(smallIndex.companies[0].company).toBe(companies[0]);
    expect(smallIndex.companies[0].companyNumber).toBe(companies[0].company_number);
    expect(typeof smallIndex.companies[0].companyNumber).toBe('string');
  });

  it('uses current-name matching when a record has an otherwise equal old-name match', () => {
    const source = companies.find((company) => company.name === 'Devgiri Chemicals Private Limited');
    const record = { ...source, old_name: source.name };
    const result = search(buildIndex([record]), source.name);
    expect(result.results[0].matchedField).toBe('current_name');
  });

  it('uses company number A–Z as the final deterministic tie-breaker', () => {
    const source = companies.find((company) => company.name === 'Devgiri Chemicals Private Limited');
    const lowerNumber = { ...source, company_number: 'A00000000000000000001' };
    const higherNumber = { ...source, company_number: 'Z00000000000000000001' };
    const result = search(buildIndex([higherNumber, lowerNumber]), source.name);
    expect(result.results.map((item) => item.company.company_number)).toEqual([
      'A00000000000000000001', 'Z00000000000000000001',
    ]);
  });
});
