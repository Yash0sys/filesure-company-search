export default function Message({ kind, query, filterCount, numberMatchMessage, onClearFilters }) {
  if (kind && !['empty', 'filters', 'partial', 'close', 'number-closest', 'none'].includes(kind)) return <p className="result-note" role="status" aria-live="polite">{kind}</p>;
  if (kind === 'empty') return <p className="result-note start-hint">Search by company name, former name, or number.</p>;
  if (kind === 'filters') return <section className="message-panel filter-empty" role="status" aria-live="polite"><p>{filterCount} {filterCount === 1 ? 'match is' : 'matches are'} outside your filters.</p><button className="retry-button" onClick={onClearFilters}>Clear filters</button></section>;
  if (kind === 'partial') return <p className="result-note" role="status" aria-live="polite">No company matches all your words. These companies match some of them.</p>;
  if (kind === 'close') return <p className="result-note" role="status" aria-live="polite">No exact match. Showing close spellings</p>;
  if (kind === 'number-closest') return <p className="result-note" role="status" aria-live="polite">{numberMatchMessage}</p>;
  if (kind === 'none') return <section className="message-panel no-results" role="status" aria-live="polite"><h2>No results for “{query}”</h2><p>Try fewer words, a former name, or a company number. Number fragments need at least 5 digits.</p></section>;
  return null;
}
