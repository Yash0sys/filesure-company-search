import { useRef } from 'react';

export default function SearchBox({ value, onChange, inputRef: suppliedInputRef }) {
  const localInputRef = useRef(null);
  const inputRef = suppliedInputRef ?? localInputRef;
  const hasQueryText = value.trim().length > 0;
  function chooseExample(query) {
    onChange(query);
    inputRef.current?.focus();
  }
  return (
    <div className="search-box">
      <label htmlFor="company-search">Search companies</label>
      <div className="search-input-wrap">
        <input
          ref={inputRef}
          id="company-search"
          type="text"
          value={value}
          maxLength={100}
          placeholder="Name, former name, or company number"
          onChange={(event) => onChange(event.target.value.slice(0, 100))}
          onKeyDown={(event) => { if (event.key === 'Escape') onChange(''); }}
          autoFocus={window.matchMedia('(min-width: 700px)').matches}
        />
        {hasQueryText && <button type="button" className="clear-search" onClick={() => { onChange(''); inputRef.current?.focus(); }} aria-label="Clear search">Clear</button>}
      </div>
      {!hasQueryText && (
        <p className="search-examples">
          Try <button type="button" onClick={() => chooseExample('Devgri Chemicals')}>Devgri Chemicals</button>,{' '}
          <button type="button" onClick={() => chooseExample('Everline Foods')}>Everline Foods</button>, or{' '}
          <button type="button" onClick={() => chooseExample('100685')}>100685</button>.
        </p>
      )}
    </div>
  );
}
