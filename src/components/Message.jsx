export default function Message({ kind, query, numberMatchMessage, onClearFilters }) {
  if (kind && !['empty', 'filters', 'partial', 'close', 'number-closest', 'none'].includes(kind)) return <p className="result-note" role="status">{kind}</p>;
  if (kind === 'empty') return <section className="message-panel hint-panel"><h2>Find a company</h2><p>Search current names, former names, or company numbers. Spelling variations and reordered words are supported.</p><p>Try a spelling, old-name, or company-number example above.</p></section>;
  if (kind === 'filters') return <section className="message-panel"><div><h2>No visible results</h2><p>Matches exist, but they are outside your selected filters.</p></div><button className="retry-button" onClick={onClearFilters}>Clear filters</button></section>;
  if (kind === 'partial') return <p className="result-note">No company matches all your words. These companies match some of them.</p>;
  if (kind === 'close') return <p className="result-note">No exact match. Showing close spellings</p>;
  if (kind === 'number-closest') return <p className="result-note">{numberMatchMessage}</p>;
  if (kind === 'none') return <section className="message-panel no-results"><h2>No results for “{query}”</h2><p>Try fewer words, a former name, or a company number. Number fragments need at least 5 digits.</p></section>;
  return null;
}
