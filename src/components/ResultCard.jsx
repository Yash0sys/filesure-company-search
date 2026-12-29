import { useState } from 'react';
import { formatIncorporationDate, formatPaidUpCapital, getCompanyType } from '../utils/format.js';

const STATUS_CLASSES = {
  Active: 'status-active',
  'Strike Off': 'status-strike-off',
  'Under Liquidation': 'status-liquidation',
  Amalgamated: 'status-amalgamated',
};

export default function ResultCard({ company }) {
  const [copyLabel, setCopyLabel] = useState('Copy');
  const statusClass = STATUS_CLASSES[company.status] ?? 'status-default';

  async function copyCompanyNumber() {
    try {
      await navigator.clipboard.writeText(company.company_number);
      setCopyLabel('Copied');
      window.setTimeout(() => setCopyLabel('Copy'), 1600);
    } catch {
      setCopyLabel('Copy failed');
      window.setTimeout(() => setCopyLabel('Copy'), 1600);
    }
  }

  return (
    <article className="result-card">
      <div className="card-heading">
        <h2>{company.name}</h2>
        <span className={`status-badge ${statusClass}`}>{company.status}</span>
      </div>

      {company.old_name && (
        <p className="former-name"><span>Formerly:</span> {company.old_name}</p>
      )}

      <dl className="company-details">
        <div>
          <dt>State</dt>
          <dd>{company.state}</dd>
        </div>
        <div>
          <dt>Incorporated</dt>
          <dd>{formatIncorporationDate(company.incorporated)}</dd>
        </div>
        <div>
          <dt>Paid-up capital</dt>
          <dd>{formatPaidUpCapital(company.paid_up_capital_inr)}</dd>
        </div>
        <div>
          <dt>Type</dt>
          <dd>{getCompanyType(company.name)}</dd>
        </div>
      </dl>

      <div className="company-number">
        <span>Company number</span>
        <div className="number-value">
          <code>{company.company_number}</code>
          <button
            className="copy-button"
            type="button"
            aria-label={`Copy company number ${company.company_number}`}
            onClick={copyCompanyNumber}
          >
            {copyLabel}
          </button>
        </div>
      </div>
    </article>
  );
}
