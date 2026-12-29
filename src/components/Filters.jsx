export default function Filters({ states, statuses, state, status, stateCounts, statusCounts, onChange, onClear }) {
  return (
    <div className="filters">
      <label>State
        <select value={state} onChange={(event) => onChange({ state: event.target.value })}>
          <option value="">All states</option>
          {states.map((item) => <option key={item} value={item}>{item} ({stateCounts[item] ?? 0})</option>)}
        </select>
      </label>
      <label>Status
        <select value={status} onChange={(event) => onChange({ status: event.target.value })}>
          <option value="">All statuses</option>
          {statuses.map((item) => <option key={item} value={item}>{item} ({statusCounts[item] ?? 0})</option>)}
        </select>
      </label>
      {(state || status) && <button className="clear-filters" type="button" onClick={onClear}>Clear filters</button>}
    </div>
  );
}
