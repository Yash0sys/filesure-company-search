import { bestDistinctPairing, joinedNameMatch } from './match.js';
import { prepareName, prepareQuery, editDistance } from './normalise.js';

const LEVEL_ORDER = { A: 0, B: 1, C: 2, P: 3 };
function compareText(left, right) {
  const folded = String(left ?? '').localeCompare(String(right ?? ''), 'en', { sensitivity: 'base' });
  if (folded !== 0) return folded;
  const a = String(left ?? '');
  const b = String(right ?? '');
  return a < b ? -1 : a > b ? 1 : 0;
}

function compareCompanyName(left, right) {
  return compareText(left.company.name, right.company.name);
}

function compareNewest(left, right) {
  const a = String(left.company.incorporated ?? '');
  const b = String(right.company.incorporated ?? '');
  return compareText(b, a);
}

function compareCompanyNumber(left, right) {
  return compareText(left.company.company_number, right.company.company_number);
}

function compareActive(left, right) {
  return Number(right.company.status === 'Active') - Number(left.company.status === 'Active');
}

function compareComplete(left, right) {
  return LEVEL_ORDER[left.level] - LEVEL_ORDER[right.level]
    || Number(right.exactFullName) - Number(left.exactFullName)
    || Number(left.matchedField !== 'current_name') - Number(right.matchedField !== 'current_name')
    || right.score - left.score
    || compareActive(left, right)
    || compareCompanyName(left, right)
    || compareNewest(left, right)
    || compareCompanyNumber(left, right);
}

function comparePartial(left, right) {
  return right.matchedCount - left.matchedCount
    || Number(left.matchedField !== 'current_name') - Number(right.matchedField !== 'current_name')
    || compareActive(left, right)
    || compareCompanyName(left, right)
    || compareNewest(left, right)
    || compareCompanyNumber(left, right);
}

function compareBrowse(left, right) {
  return compareCompanyName(left, right)
    || compareNewest(left, right)
    || compareCompanyNumber(left, right);
}

function typeBonus(query, name) {
  return query.typeIndicator && query.typeIndicator === name.type ? 0.05 : 0;
}

function nameMatch(query, name, field) {
  if (!name) return null;

  const exactFullName = name.normalized === query.normalized;
  const queryMeaningful = query.meaningfulWords;
  const candidateMeaningful = name.meaningfulWords;
  const sameMeaningfulName = queryMeaningful.length > 0
    && queryMeaningful.join(' ') === candidateMeaningful.join(' ');
  const typeScore = typeBonus(query, name);

  if (exactFullName || sameMeaningfulName) {
    const pairing = bestDistinctPairing(queryMeaningful, candidateMeaningful);
    return {
      level: 'A',
      levelRank: 0,
      matchCategory: 'full-name',
      matchedField: field,
      matchedWords: pairing.matchedWords,
      matchedCount: pairing.matchedCount,
      exactFullName,
      score: (exactFullName ? 1 : 0.5) + typeScore,
      typeBonus: typeScore,
    };
  }

  const pairing = bestDistinctPairing(queryMeaningful, candidateMeaningful);
  if (pairing.complete) {
    const level = pairing.spellingCount === 0 ? 'B' : 'C';
    const unusedWords = candidateMeaningful.length - pairing.matchedCount;
    const score = pairing.scoreSum / pairing.matchedCount - 0.02 * unusedWords + typeScore;
    return {
      level,
      levelRank: LEVEL_ORDER[level],
      matchCategory: pairing.spellingCount === 0 ? 'word' : 'spelling',
      matchedField: field,
      matchedWords: pairing.matchedWords,
      matchedCount: pairing.matchedCount,
      exactFullName,
      score,
      typeBonus: typeScore,
    };
  }

  const joined = joinedNameMatch(queryMeaningful, candidateMeaningful);
  if (joined) {
    return {
      level: joined.level,
      levelRank: LEVEL_ORDER[joined.level],
      matchCategory: joined.kind,
      matchedField: field,
      matchedWords: joined.matchedWords,
      matchedCount: queryMeaningful.length,
      exactFullName,
      score: joined.score + typeScore,
      typeBonus: typeScore,
    };
  }

  return null;
}

function compareNameAlternatives(left, right) {
  if (!left) return right;
  if (!right) return left;
  return compareComplete(left, right) <= 0 ? left : right;
}

function companyMatches(indexedCompany, query) {
  const current = nameMatch(query, indexedCompany.currentName, 'current_name');
  const former = nameMatch(query, indexedCompany.oldName, 'old_name');
  const selected = compareNameAlternatives(current, former);
  return selected ? { ...selected, company: indexedCompany.company } : null;
}

function partialNameMatch(query, name, field) {
  if (!name || query.meaningfulWords.length < 2) return null;
  const pairing = bestDistinctPairing(query.meaningfulWords, name.meaningfulWords, { partial: true });
  const threshold = Math.ceil(query.meaningfulWords.length / 2);
  if (pairing.matchedCount < threshold) return null;

  const unusedWords = name.meaningfulWords.length - pairing.matchedCount;
  const score = pairing.scoreSum / pairing.matchedCount - 0.02 * unusedWords + typeBonus(query, name);
  return {
    level: 'P',
    levelRank: LEVEL_ORDER.P,
    matchCategory: 'partial',
    matchedField: field,
    matchedWords: pairing.matchedWords,
    matchedCount: pairing.matchedCount,
    exactFullName: false,
    score,
    typeBonus: typeBonus(query, name),
  };
}

function comparePartialAlternatives(left, right) {
  if (!left) return right;
  if (!right) return left;
  return comparePartial(left, right) <= 0 ? left : right;
}

function companyPartialMatch(indexedCompany, query) {
  const current = partialNameMatch(query, indexedCompany.currentName, 'current_name');
  const former = partialNameMatch(query, indexedCompany.oldName, 'old_name');
  const selected = comparePartialAlternatives(current, former);
  return selected ? { ...selected, company: indexedCompany.company } : null;
}

function normalizeFilters(filters = {}) {
  return {
    state: String(filters?.state ?? '').trim(),
    status: String(filters?.status ?? '').trim(),
  };
}

function passesFilters(result, filters) {
  return (!filters.state || result.company.state === filters.state)
    && (!filters.status || result.company.status === filters.status);
}

function applyFilterCounts(results, index, filters) {
  const stateCounts = Object.fromEntries(index.states.map((state) => [state, 0]));
  const statusCounts = Object.fromEntries(index.statuses.map((status) => [status, 0]));

  for (const result of results) {
    if (!filters.status || result.company.status === filters.status) {
      stateCounts[result.company.state] = (stateCounts[result.company.state] ?? 0) + 1;
    }
    if (!filters.state || result.company.state === filters.state) {
      statusCounts[result.company.status] = (statusCounts[result.company.status] ?? 0) + 1;
    }
  }
  return { stateCounts, statusCounts };
}

function baseResponse(index, { mode, query = '', normalizedQuery = '', hint = null, filters, candidates = [], totalBeforeFilters = candidates.length, sort = compareComplete, numberMatchType = null }) {
  const filtered = candidates.filter((result) => passesFilters(result, filters)).sort(sort);
  return {
    mode,
    query,
    normalizedQuery,
    hint,
    filters,
    results: filtered,
    totalBeforeFilters,
    totalResultsBeforeFilters: candidates.length,
    totalAfterFilters: filtered.length,
    ...applyFilterCounts(candidates, index, filters),
    numberMatchType,
    numberMatchLabel: numberMatchType === 'exact'
      ? 'Exact'
      : numberMatchType === 'partial'
        ? 'Partial number match'
        : numberMatchType === 'closest'
          ? 'Closest match'
          : null,
    numberMatchMessage: numberMatchType === 'closest' ? 'No exact company number. Closest match' : null,
  };
}

function numberQuery(value) {
  const normalized = value.replace(/[\s\-./]/g, '').toUpperCase();
  if (!/^[A-Z0-9]+$/.test(normalized) || (normalized.match(/\d/g) ?? []).length < 5) return null;
  return normalized;
}

function numberResults(index, normalized) {
  const exact = index.companies.filter((entry) => entry.companyNumber === normalized);
  if (exact.length > 0) {
    return {
      kind: 'exact',
      candidates: exact.map((entry) => ({
        company: entry.company,
        level: 'A',
        levelRank: 0,
        matchCategory: 'number',
        matchedField: 'company_number',
        matchedWords: [],
        exactFullName: false,
        score: 1,
        numberMatchType: 'exact',
        editDistance: 0,
      })),
    };
  }

  const partial = index.companies.filter((entry) => entry.companyNumber.includes(normalized));
  if (partial.length > 0) {
    return {
      kind: 'partial',
      candidates: partial.map((entry) => ({
        company: entry.company,
        level: 'B',
        levelRank: 1,
        matchCategory: 'number',
        matchedField: 'company_number',
        matchedWords: [],
        exactFullName: false,
        score: 0.9,
        numberMatchType: 'partial',
        editDistance: null,
      })),
    };
  }

  if (normalized.length >= 18) {
    const closest = index.companies.flatMap((entry) => {
      const distance = editDistance(normalized, entry.companyNumber, 2);
      return distance <= 2 ? [{
        company: entry.company,
        level: 'C',
        levelRank: 2,
        matchCategory: 'number',
        matchedField: 'company_number',
        matchedWords: [],
        exactFullName: false,
        score: 0.7 - distance * 0.01,
        numberMatchType: 'closest',
        editDistance: distance,
      }] : [];
    });
    if (closest.length > 0) {
      return { kind: 'closest', candidates: closest };
    }
  }
  return { kind: null, candidates: [] };
}

export function buildIndex(companies) {
  const vocabulary = new Set();
  const states = new Set();
  const statuses = new Set();
  const indexed = companies.map((company) => {
    const currentName = prepareName(company.name);
    const oldName = company.old_name ? prepareName(company.old_name) : null;
    for (const word of [...currentName.meaningfulWords, ...(oldName?.meaningfulWords ?? [])]) vocabulary.add(word);
    states.add(company.state);
    statuses.add(company.status);
    return {
      company,
      companyNumber: String(company.company_number),
      currentName,
      oldName,
    };
  });

  return {
    companies: indexed,
    vocabulary: [...vocabulary].sort((a, b) => compareText(a, b)),
    states: [...states].filter(Boolean).sort((a, b) => compareText(a, b)),
    statuses: [...statuses].filter(Boolean).sort((a, b) => compareText(a, b)),
  };
}

export function search(index, input, suppliedFilters = {}) {
  const query = prepareQuery(input);
  const filters = normalizeFilters(suppliedFilters);
  if (!query.original.trim()) {
    const candidates = index.companies.map(({ company }) => ({
      company,
      level: null,
      levelRank: Infinity,
      matchCategory: 'browse',
      matchedField: null,
      matchedWords: [],
      exactFullName: false,
      score: 0,
    }));
    return baseResponse(index, { mode: 'browse', query: query.original, filters, candidates, sort: compareBrowse });
  }

  if (!query.hasEnglishLettersOrDigits) {
    return baseResponse(index, {
      mode: 'hint', query: query.original, normalizedQuery: query.normalized,
      hint: 'Names here are in English letters. Try the name or company number',
      filters, candidates: [], totalBeforeFilters: 0,
    });
  }

  if (query.normalized.length === 1) {
    return baseResponse(index, {
      mode: 'hint', query: query.original, normalizedQuery: query.normalized,
      hint: 'Type at least 2 characters', filters, candidates: [], totalBeforeFilters: 0,
    });
  }

  const normalizedNumber = numberQuery(query.original);
  if (normalizedNumber) {
    const numbered = numberResults(index, normalizedNumber);
    const numberSort = (left, right) => (left.editDistance ?? 0) - (right.editDistance ?? 0)
      || compareCompanyName(left, right)
      || compareNewest(left, right)
      || compareCompanyNumber(left, right);
    return baseResponse(index, {
      mode: 'number', query: query.original, normalizedQuery: normalizedNumber,
      filters, candidates: numbered.candidates, totalBeforeFilters: numbered.candidates.length,
      sort: numberSort, numberMatchType: numbered.kind,
    });
  }

  if (query.meaningfulWords.length === 0) {
    return baseResponse(index, {
      mode: 'hint', query: query.original, normalizedQuery: query.normalized,
      hint: 'Add a distinctive word from the name', filters, candidates: [], totalBeforeFilters: 0,
    });
  }

  const complete = index.companies.flatMap((entry) => {
    const result = companyMatches(entry, query);
    return result ? [result] : [];
  }).sort(compareComplete);

  if (complete.length > 0) {
    return baseResponse(index, {
      mode: 'name', query: query.original, normalizedQuery: query.normalized,
      filters, candidates: complete, totalBeforeFilters: complete.length, sort: compareComplete,
    });
  }

  const partial = index.companies.flatMap((entry) => {
    const result = companyPartialMatch(entry, query);
    return result ? [result] : [];
  }).sort(comparePartial);

  if (partial.length > 0) {
    return baseResponse(index, {
      mode: 'partial', query: query.original, normalizedQuery: query.normalized,
      filters, candidates: partial, totalBeforeFilters: 0, sort: comparePartial,
    });
  }

  return baseResponse(index, {
    mode: 'name', query: query.original, normalizedQuery: query.normalized,
    filters, candidates: [], totalBeforeFilters: 0, sort: compareComplete,
  });
}
