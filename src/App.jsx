export default function App() {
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
        <h1>Find the right company.</h1>
        <p className="intro">Search Indian company records by name or company number.</p>

        <section className="search-panel" aria-label="Company search">
          <label htmlFor="company-query">Company name or number</label>
          <div className="search-row">
            <input id="company-query" type="search" placeholder="e.g. Manthan Logistics or company number" />
            <button type="button" aria-label="Search companies">
              <span aria-hidden="true">⌕</span> Search
            </button>
          </div>
          <p className="panel-hint">Search will be available when the company list is connected.</p>
        </section>

        <div className="trust-note">
          <span className="shield" aria-hidden="true">✓</span>
          <span>Clear company details to help you check the right record.</span>
        </div>
      </main>

      <footer>Take-home project with made-up data. Not the official FileSure site.</footer>
    </div>
  );
}
