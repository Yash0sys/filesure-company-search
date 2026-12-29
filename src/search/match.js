import { editDistance, spellingForm } from './normalise.js';

export function maximumTypoDistance(typedWord) {
  if (typedWord.length <= 3) return 0;
  if (typedWord.length <= 6) return 1;
  return 2;
}

function distanceBetweenForms(left, right) {
  return Math.min(
    // Apply the edit threshold after comparing the actual raw and folded distances.
    editDistance(left, right),
    editDistance(spellingForm(left), spellingForm(right)),
  );
}

/** Score one typed word against one name word using the approved rule order. */
export function compareWord(typedWord, candidateWord) {
  if (typedWord === candidateWord) return { score: 1, kind: 'exact' };
  if (typedWord.length >= 2 && candidateWord.startsWith(typedWord)) {
    return { score: 0.9, kind: 'prefix' };
  }

  const typedForm = spellingForm(typedWord);
  const candidateForm = spellingForm(candidateWord);
  if (typedWord.length >= 3 && typedForm === candidateForm) {
    return { score: 0.85, kind: 'spelling' };
  }

  const typoDistance = distanceBetweenForms(typedWord, candidateWord);
  if (typoDistance === 1 && maximumTypoDistance(typedWord) >= 1) {
    return { score: 0.8, kind: 'spelling' };
  }
  if (typoDistance === 2 && maximumTypoDistance(typedWord) >= 2) {
    return { score: 0.7, kind: 'spelling' };
  }

  if (typedWord.length >= 5 && candidateWord.length > typedWord.length) {
    const rawPrefixDistance = editDistance(typedWord, candidateWord.slice(0, typedWord.length));
    const foldedPrefixDistance = editDistance(typedForm, spellingForm(candidateWord).slice(0, typedForm.length));
    if (Math.min(rawPrefixDistance, foldedPrefixDistance) <= 1) {
      return { score: 0.6, kind: 'spelling' };
    }
  }

  return null;
}

function betterState(candidate, current, partial) {
  if (!current) return true;
  if (partial && candidate.matchedWords.length !== current.matchedWords.length) {
    return candidate.matchedWords.length > current.matchedWords.length;
  }
  if (!partial) {
    const candidateLevel = candidate.spellingCount === 0 ? 0 : 1;
    const currentLevel = current.spellingCount === 0 ? 0 : 1;
    if (candidateLevel !== currentLevel) return candidateLevel < currentLevel;
  }
  if (candidate.scoreSum !== current.scoreSum) return candidate.scoreSum > current.scoreSum;
  const candidateWords = candidate.matchedWords.map((word) => word.candidateWord).sort();
  const currentWords = current.matchedWords.map((word) => word.candidateWord).sort();
  for (let index = 0; index < candidateWords.length; index += 1) {
    if (candidateWords[index] !== currentWords[index]) return candidateWords[index] < currentWords[index];
  }
  return false;
}

/**
 * Find the best injective assignment from query words to name words. The
 * Recursive backtracking tries every distinct assignment and never commits a
 * short query token before seeing the other query words.
 */
export function bestDistinctPairing(queryWords, candidateWords, { partial = false } = {}) {
  const minimumPartialCount = Math.ceil(queryWords.length / 2);
  if (queryWords.length === 0 || candidateWords.length === 0) {
    return { complete: queryWords.length === 0, matchedCount: 0, matchedWords: [], scoreSum: 0, spellingCount: 0 };
  }
  if ((!partial && queryWords.length > candidateWords.length)
    || (partial && minimumPartialCount > candidateWords.length)) {
    return { complete: false, matchedCount: 0, matchedWords: [], scoreSum: 0, spellingCount: 0 };
  }

  const edges = queryWords.map((queryWord, queryIndex) => ({
    queryWord,
    queryIndex,
    matches: candidateWords.flatMap((candidateWord, candidateIndex) => {
      const result = compareWord(queryWord, candidateWord);
      return result ? [{ candidateIndex, candidateWord, ...result }] : [];
    }),
  }));

  const usedCandidates = new Set();
  const selected = [];
  let best = null;

  function visit(queryIndex, scoreSum, spellingCount) {
    if (queryIndex === edges.length) {
      if (!partial && selected.length !== queryWords.length) return;
      const candidate = {
        matchedWords: [...selected],
        scoreSum,
        spellingCount,
      };
      if (betterState(candidate, best, partial)) best = candidate;
      return;
    }

    const edge = edges[queryIndex];
    for (const match of edge.matches) {
      if (usedCandidates.has(match.candidateIndex)) continue;
      usedCandidates.add(match.candidateIndex);
      selected.push({
        queryWord: edge.queryWord,
        candidateWord: match.candidateWord,
        score: match.score,
        kind: match.kind,
      });
      visit(queryIndex + 1, scoreSum + match.score, spellingCount + (match.kind === 'spelling' ? 1 : 0));
      selected.pop();
      usedCandidates.delete(match.candidateIndex);
    }

    if (partial) visit(queryIndex + 1, scoreSum, spellingCount);
  }

  visit(0, 0, 0);
  if (!best) best = { matchedWords: [], scoreSum: 0, spellingCount: 0 };

  const matchedWords = [...best.matchedWords].sort((a, b) => {
    return queryWords.indexOf(a.queryWord) - queryWords.indexOf(b.queryWord)
      || a.candidateWord.localeCompare(b.candidateWord, 'en');
  });
  return {
    complete: matchedWords.length === queryWords.length,
    matchedCount: matchedWords.length,
    matchedWords,
    scoreSum: best.scoreSum,
    spellingCount: best.spellingCount,
  };
}

export function joinedNameMatch(queryWords, candidateWords) {
  const query = queryWords.join('');
  const candidate = candidateWords.join('');
  if ((query.match(/[a-z]/g) ?? []).length < 6 || candidate.length === 0) return null;
  const joinedWords = candidateWords.map((candidateWord) => ({
    queryWord: query,
    candidateWord,
    kind: 'joined',
  }));

  const queryForm = spellingForm(query);
  const candidateForm = spellingForm(candidate);
  if (candidate.startsWith(query)) {
    return { level: 'B', score: 0.85, kind: 'joined-prefix', matchedWords: joinedWords };
  }

  const distance = Math.min(
    editDistance(query, candidate, 2),
    editDistance(queryForm, candidateForm, 2),
  );
  if (distance <= 2) return { level: 'C', score: 0.7, kind: 'joined-spelling', matchedWords: joinedWords };
  return null;
}
