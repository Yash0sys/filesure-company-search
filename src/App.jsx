import { useEffect, useState } from 'react';
import { loadCompanies } from './data/loadCompanies.js';
import ResultList from './components/ResultList.jsx';

export default function App() {
  const [companies, setCompanies] = useState([]);
  const [status, setStatus] = useState('loading');
  const [retryCount, setRetryCount] = useState(0);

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

    return () => {
      isCurrentRequest = false;
      controller.abort();
    };
  }, [retryCount]);

  function retryLoading() {
    setRetryCount((count) => count + 1);
  }

  return (
    <div className="page-shell">
      <header className="site-header">
        <a className="brand" href="#home" aria-label="FileSure company search home">
          <span className="brand-mark" aria-hidden="true">F</span>
          <span>FileSure</span>
        </a>
        <span className="header-note">Company records</span>
      </header>

      <main className="main-content" id="home">
        <div className="eyebrow"><span className="eyebrow-dot" /> Company intelligence</div>
        <h1>Company records</h1>
        <p className="intro">A clear view of the supplied company list.</p>

        {status === 'loading' && (
          <section className="message-panel" role="status" aria-live="polite">
            <span className="loading-indicator" aria-hidden="true" />
            <span>Loading companies…</span>
          </section>
        )}

        {status === 'error' && (
          <section className="message-panel error-panel" role="alert">
            <div>
              <h2>Could not load the company list</h2>
              <p>Check your connection and try loading the records again.</p>
            </div>
            <button className="retry-button" type="button" onClick={retryLoading}>
              Retry
            </button>
          </section>
        )}

        {status === 'ready' && (
          <>
            <p className="company-count" aria-live="polite">
              <strong>{companies.length}</strong> companies loaded
            </p>
            <ResultList companies={companies} />
          </>
        )}
      </main>

      <footer>Take-home project with made-up data. Not the official FileSure site.</footer>
    </div>
  );
}
