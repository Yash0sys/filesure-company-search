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

function assignmentSignature(words) {
  return words
    .map(({ queryWord, candidateWord }) => `${queryWord}\u0000${candidateWord}`)
    .sort()
    .join('\u0001');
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
  return assignmentSignature(candidate.matchedWords) < assignmentSignature(current.matchedWords);
}

/**
 * Find the best injective assignment from query words to name words. The
 * recursive backtracking considers every distinct assignment; it never
 * commits a short query token before seeing the other query words. A maximum
 * matching of the remaining edges prunes branches that cannot improve a result.
 */
export function bestDistinctPairing(queryWords, candidateWords, { partial = false } = {}) {
  if (queryWords.length === 0 || candidateWords.length === 0) {
    return { complete: queryWords.length === 0, matchedCount: 0, matchedWords: [], scoreSum: 0, spellingCount: 0 };
  }

  const edges = queryWords.map((queryWord, queryIndex) => ({
    queryWord,
    queryIndex,
    matches: candidateWords.flatMap((candidateWord, candidateIndex) => {
      const result = compareWord(queryWord, candidateWord);
      return result ? [{ candidateIndex, candidateWord, ...result }] : [];
    }),
  }));

  if (!partial && (queryWords.length > candidateWords.length || edges.some((edge) => edge.matches.length === 0))) {
    return { complete: false, matchedCount: 0, matchedWords: [], scoreSum: 0, spellingCount: 0 };
  }

  // Most-constrained words first cuts the state space without changing which
  // assignments are considered. Original indices restore readable output.
  const orderedEdges = [...edges].sort((a, b) => a.matches.length - b.matches.length || a.queryIndex - b.queryIndex);
  for (const edge of orderedEdges) {
    edge.matches.sort((a, b) => b.score - a.score || a.candidateIndex - b.candidateIndex);
  }

  const usedCandidates = new Set();
  const selected = [];
  const upperBoundCache = new Map();
  let best = null;

  // Exact maximum matching over the remaining graph gives a safe upper bound
  // for pruning. It is small because company names have only a few words.
  function maximumRemainingMatches(position) {
    const key = `${position}:${[...usedCandidates].sort((a, b) => a - b).join(',')}`;
    if (upperBoundCache.has(key)) return upperBoundCache.get(key);
    const candidateOwner = new Map();

    function assign(edgePosition, seenCandidates) {
      for (const match of orderedEdges[edgePosition].matches) {
        if (usedCandidates.has(match.candidateIndex) || seenCandidates.has(match.candidateIndex)) continue;
        seenCandidates.add(match.candidateIndex);
        const previousOwner = candidateOwner.get(match.candidateIndex);
        if (previousOwner === undefined || assign(previousOwner, seenCandidates)) {
          candidateOwner.set(match.candidateIndex, edgePosition);
          return true;
        }
      }
      return false;
    }

    for (let edgePosition = position; edgePosition < orderedEdges.length; edgePosition += 1) {
      assign(edgePosition, new Set());
    }
    upperBoundCache.set(key, candidateOwner.size);
    return candidateOwner.size;
  }

  function optimisticRemainingScore(position, needed) {
    if (needed <= 0) return 0;
    const bestPerWord = orderedEdges.slice(position).flatMap((edge) => {
      const available = edge.matches.filter((match) => !usedCandidates.has(match.candidateIndex));
      return available.length ? [Math.max(...available.map((match) => match.score))] : [];
    });
    bestPerWord.sort((a, b) => b - a);
    if (bestPerWord.length < needed) return -Infinity;
    return bestPerWord.slice(0, needed).reduce((sum, score) => sum + score, 0);
  }

  function visit(position, scoreSum, spellingCount) {
    if (position === orderedEdges.length) {
      if (!partial && selected.length !== queryWords.length) return;
      const candidate = {
        matchedWords: [...selected],
        scoreSum,
        spellingCount,
      };
      if (betterState(candidate, best, partial)) best = candidate;
      return;
    }

    const possible = selected.length + maximumRemainingMatches(position);
    if (!partial && possible < queryWords.length) return;
    if (partial && best) {
      if (possible < best.matchedWords.length) return;
      if (possible === best.matchedWords.length) {
        const needed = best.matchedWords.length - selected.length;
        if (scoreSum + optimisticRemainingScore(position, needed) < best.scoreSum) return;
      }
    }

    const edge = orderedEdges[position];
    for (const match of edge.matches) {
      if (usedCandidates.has(match.candidateIndex)) continue;
      usedCandidates.add(match.candidateIndex);
      selected.push({
        queryWord: edge.queryWord,
        candidateWord: match.candidateWord,
        score: match.score,
        kind: match.kind,
      });
      visit(position + 1, scoreSum + match.score, spellingCount + (match.kind === 'spelling' ? 1 : 0));
      selected.pop();
      usedCandidates.delete(match.candidateIndex);
    }

    if (partial) visit(position + 1, scoreSum, spellingCount);
  }

  visit(0, 0, 0);
  if (!best) best = { matchedWords: [], scoreSum: 0, spellingCount: 0 };

  const matchedWords = [...best.matchedWords].sort((a, b) => {
    const aIndex = queryWords.indexOf(a.queryWord);
    const bIndex = queryWords.indexOf(b.queryWord);
    return aIndex - bIndex || a.candidateWord.localeCompare(b.candidateWord, 'en');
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
  if (candidate.startsWith(query) || candidateForm.startsWith(queryForm)) {
    return { level: 'B', score: 0.85, kind: 'joined-prefix', matchedWords: joinedWords };
  }

  const distance = Math.min(
    editDistance(query, candidate, 2),
    editDistance(queryForm, candidateForm, 2),
  );
  if (distance <= 2) return { level: 'C', score: 0.7, kind: 'joined-spelling', matchedWords: joinedWords };
  return null;
}
