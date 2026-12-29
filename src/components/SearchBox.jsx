export default function SearchBox({ value, onChange }) {
  return (
    <div className="search-box">
      <label htmlFor="company-search">Search companies</label>
      <div className="search-input-wrap">
        <input
          id="company-search"
          type="search"
          value={value}
          maxLength={100}
          placeholder="Name, former name, or company number"
          onChange={(event) => onChange(event.target.value.slice(0, 100))}
          onKeyDown={(event) => { if (event.key === 'Escape') onChange(''); }}
          autoFocus={window.matchMedia('(min-width: 700px)').matches}
        />
        {value && <button type="button" className="clear-search" onClick={() => onChange('')} aria-label="Clear search">Clear</button>}
      </div>
      {!value && (
        <p className="search-examples">
          Try <button type="button" onClick={() => onChange('Devgri Chemicals')}>Devgri Chemicals</button>,{' '}
          <button type="button" onClick={() => onChange('Everline Foods')}>Everline Foods</button>, or{' '}
          <button type="button" onClick={() => onChange('100685')}>100685</button>.
        </p>
      )}
    </div>
  );
}
