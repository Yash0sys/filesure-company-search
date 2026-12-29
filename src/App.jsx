import { useDeferredValue, useEffect, useMemo, useRef, useState } from 'react';
import { loadCompanies } from './data/loadCompanies.js';
import { buildIndex, search } from './search/search.js';
import { useUrlState } from './hooks/useUrlState.js';
import Filters from './components/Filters.jsx';
import Message from './components/Message.jsx';
import ResultList from './components/ResultList.jsx';
import SearchBox from './components/SearchBox.jsx';

const PAGE_SIZE = 20;

export default function App() {
  const [companies, setCompanies] = useState([]);
  const [status, setStatus] = useState('loading');
  const [retryCount, setRetryCount] = useState(0);
  const [urlState, setUrlState] = useUrlState();
  const searchInputRef = useRef(null);
  const deferredQuery = useDeferredValue(urlState.query);
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);

  useEffect(() => {
    let isCurrentRequest = true;
    const controller = new AbortController();
    setStatus('loading');
    loadCompanies({ signal: controller.signal })
      .then((records) => {
        if (!isCurrentRequest) return;
        setCompanies(records);
        setStatus('ready');
      })
      .catch((error) => {
        if (!isCurrentRequest || error.name === 'AbortError') return;
        setStatus('error');
      });
    return () => { isCurrentRequest = false; controller.abort(); };
  }, [retryCount]);

  const index = useMemo(() => (companies.length ? buildIndex(companies) : null), [companies]);
  const nameCounts = useMemo(() => {
    if (!companies.length) return {};
    return companies.reduce((counts, company) => {
      const key = company.name.trim().toLocaleLowerCase('en');
      counts[key] = (counts[key] ?? 0) + 1;
      return counts;
    }, {});
  }, [companies]);
  const result = useMemo(() => index ? search(index, deferredQuery, { state: urlState.state, status: urlState.status }) : null,
    [index, deferredQuery, urlState.state, urlState.status]);

  useEffect(() => {
    if (!index) return;
    const state = index.states.includes(urlState.state) ? urlState.state : '';
    const companyStatus = index.statuses.includes(urlState.status) ? urlState.status : '';
    if (state !== urlState.state || companyStatus !== urlState.status) update({ state, status: companyStatus });
  }, [index, urlState.state, urlState.status]);

  useEffect(() => { setVisibleCount(PAGE_SIZE); }, [urlState.query, urlState.state, urlState.status]);

  function update(patch) { setUrlState((previous) => ({ ...previous, ...patch })); }
  function clearFilters() {
    update({ state: '', status: '' });
    searchInputRef.current?.focus();
  }

  const hasFilters = Boolean(urlState.state || urlState.status);
  const hiddenByFilters = result && result.results.length === 0 && result.totalResultsBeforeFilters > 0 && hasFilters;
  const allClose = result?.results.length > 0 && result.mode === 'name' && result.results.every((item) => item.level === 'C');
  let messageKind = null;
  if (result?.mode === 'hint') messageKind = result.hint;
  else if (hiddenByFilters) messageKind = 'filters';
  else if (result?.mode === 'partial' && result.results.length) messageKind = 'partial';
  else if (allClose) messageKind = 'close';
  else if (result?.numberMatchType === 'closest' && result.results.length) messageKind = 'number-closest';
  else if (result && result.results.length === 0 && result.mode !== 'hint') messageKind = 'none';
  else if (result?.mode === 'browse' && !hasFilters) messageKind = 'empty';

  return (
    <div className="page-shell">
      <header className="site-header"><a className="brand" href="#home" aria-label="FileSure company search home"><span className="brand-mark" aria-hidden="true">F</span><span>FileSure</span></a><span className="header-note">Company records</span></header>
      <main className="main-content" id="home">
        <div className="eyebrow"><span className="eyebrow-dot" /> Company intelligence</div>
        <h1>Find a company</h1>
        <p className="intro">Search 600 sample company records by current name, former name, or company number.</p>
        {status === 'loading' && <section className="message-panel" role="status" aria-live="polite"><span className="loading-indicator" aria-hidden="true" /><span>Loading companies…</span></section>}
        {status === 'error' && <section className="message-panel error-panel" role="alert"><div><h2>Could not load the company list</h2><p>Check your connection and try loading the records again.</p></div><button className="retry-button" type="button" onClick={() => setRetryCount((count) => count + 1)}>Retry</button></section>}
        {status === 'ready' && result && (
          <>
            <SearchBox value={urlState.query} inputRef={searchInputRef} onChange={(query) => update({ query })} />
            <Filters states={index.states} statuses={index.statuses} state={urlState.state} status={urlState.status}
              stateCounts={result.stateCounts} statusCounts={result.statusCounts}
              onChange={update} onClear={clearFilters} />
            {result.results.length > 0 && !hiddenByFilters && !(result.mode === 'browse' && !hasFilters) && <p className="company-count" aria-live="polite">
              <strong>{hiddenByFilters ? result.totalResultsBeforeFilters : result.results.length}</strong>{' '}
              {hiddenByFilters ? 'matches before filters' : result.results.length === 1 ? 'company found' : 'companies found'}
              {result.mode === 'number' && result.numberMatchLabel && <span className="number-match-label">{result.numberMatchLabel}</span>}
            </p>}
            {messageKind && <Message kind={messageKind} query={urlState.query} filterCount={result.totalResultsBeforeFilters} numberMatchMessage={result.numberMatchMessage} onClearFilters={clearFilters} />}
            {result.results.length > 0 && !(result.mode === 'browse' && !hasFilters) && (
              <>
                <ResultList results={result.results.slice(0, visibleCount)} nameCounts={nameCounts} numberMatchLabel={result.numberMatchLabel} />
                {visibleCount < result.results.length && <button className="show-more" type="button" onClick={() => setVisibleCount((count) => count + PAGE_SIZE)}>Show more</button>}
              </>
            )}
          </>
        )}
      </main>
      <footer>
        <span>Take-home project with made-up data. Not the official FileSure site.</span>
        <a className="dataset-download" href="https://careers.filesure.in/public/data/companies.csv">
          Download the company list (CSV)
        </a>
      </footer>
    </div>
  );
}
