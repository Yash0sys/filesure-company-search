const FILLER_WORDS = new Set(['private', 'limited', 'llp', 'p']);
const TYPE_WORDS = ['private', 'limited'];

/** Convert text to the canonical spelling used by the search index. */
export function normaliseText(value) {
  return String(value ?? '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, ' ')
    .trim()
    .split(/\s+/)
    .flatMap((word) => {
      if (word === 'pvtltd') return ['private', 'limited'];
      if (word === 'pvt') return ['private'];
      if (word === 'ltd') return ['limited'];
      return [word];
    })
    .join(' ');
}

/** Fold the explicitly approved spelling variants to one comparison form. */
export function spellingForm(word) {
  return String(word ?? '')
    .replace(/ph/g, 'f')
    .replace(/w/g, 'v')
    .replace(/y/g, 'i')
    .replace(/ee/g, 'i')
    .replace(/oo/g, 'u')
    .replace(/([\p{L}\p{N}])\1+/gu, '$1');
}

/** Optimal-string-alignment distance: adjacent transposition costs one edit. */
export function editDistance(left, right, limit = Infinity) {
  const a = String(left ?? '');
  const b = String(right ?? '');
  if (Math.abs(a.length - b.length) > limit) return limit + 1;

  const rows = Array.from({ length: a.length + 1 }, () => new Array(b.length + 1));
  for (let i = 0; i <= a.length; i += 1) rows[i][0] = i;
  for (let j = 0; j <= b.length; j += 1) rows[0][j] = j;

  for (let i = 1; i <= a.length; i += 1) {
    for (let j = 1; j <= b.length; j += 1) {
      const substitution = a[i - 1] === b[j - 1] ? 0 : 1;
      let distance = Math.min(
        rows[i - 1][j] + 1,
        rows[i][j - 1] + 1,
        rows[i - 1][j - 1] + substitution,
      );

      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) {
        distance = Math.min(distance, rows[i - 2][j - 2] + 1);
      }

      rows[i][j] = distance;
    }
  }

  return rows[a.length][b.length];
}

export function isFillerWord(word) {
  if (FILLER_WORDS.has(word)) return true;
  return word.length >= 5 && TYPE_WORDS.some((typeWord) => editDistance(word, typeWord, 1) <= 1);
}

function typeFromTokens(tokens) {
  if (tokens.at(-1) === 'limited') {
    return tokens.at(-2) === 'private' ? 'private' : 'public';
  }
  return null;
}

function typeIndicatorFromTokens(tokens) {
  const hasPrivate = tokens.some((word) => word.length >= 5 && editDistance(word, 'private', 1) <= 1);
  const hasLimited = tokens.some((word) => word.length >= 5 && editDistance(word, 'limited', 1) <= 1);
  if (hasPrivate) return 'private';
  return hasLimited ? 'public' : null;
}

export function prepareName(value) {
  const normalized = normaliseText(value);
  const words = normalized ? normalized.split(' ') : [];
  return {
    original: String(value ?? ''),
    normalized,
    words,
    meaningfulWords: words.filter((word) => !isFillerWord(word)),
    type: typeFromTokens(words),
  };
}

export function prepareQuery(value) {
  const original = String(value ?? '').slice(0, 100);
  const normalized = normaliseText(original);
  const words = normalized ? normalized.split(' ') : [];
  const lastWord = words.at(-1);
  const isHalfTypedSuffix = words.length > 1
    && ['private', 'pvt', 'limited', 'ltd'].some((suffix) => suffix.startsWith(lastWord));
  const meaningfulWords = words.filter((word, index) => (
    !(isHalfTypedSuffix && index === words.length - 1) && !isFillerWord(word)
  ));
  return {
    original,
    normalized,
    words,
    meaningfulWords,
    typeIndicator: typeIndicatorFromTokens(words),
    hasEnglishLettersOrDigits: /[a-z0-9]/i.test(original.normalize('NFD').replace(/[\u0300-\u036f]/g, '')),
  };
}
