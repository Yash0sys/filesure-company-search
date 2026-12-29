import { useState } from 'react';
import { formatIncorporationDate, formatPaidUpCapital, getCompanyType } from '../utils/format.js';

const STATUS_CLASSES = { Active: 'status-active', 'Strike Off': 'status-strike-off', 'Under Liquidation': 'status-liquidation', Amalgamated: 'status-amalgamated' };

function HighlightedText({ text, matchedWords = [], enabled }) {
  if (!enabled || matchedWords.length === 0) return text;
  const tokens = [...new Set(matchedWords.map((pair) => pair.candidateWord).filter(Boolean))].sort((a, b) => b.length - a.length);
  if (!tokens.length) return text;
  const escaped = tokens.map((word) => word.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
  const pieces = String(text ?? '').split(new RegExp(`(${escaped.join('|')})`, 'ig'));
  return pieces.map((piece, index) => tokens.some((word) => word.toLowerCase() === piece.toLowerCase())
    ? <mark key={`${piece}-${index}`}>{piece}</mark> : piece);
}

export default function ResultCard({ result, duplicateCount = 1, numberMatchLabel }) {
  const { company, matchedField, matchedWords, numberMatchType } = result;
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

  const nameMatched = matchedField === 'current_name';
  const oldNameMatched = matchedField === 'old_name';
  return (
    <article className="result-card">
      <div className="card-heading"><h2><HighlightedText text={company.name} matchedWords={matchedWords} enabled={nameMatched} /></h2><span className={`status-badge ${statusClass}`}>{company.status}</span></div>
      {duplicateCount > 1 && <p className="duplicate-warning">{duplicateCount} companies have this name. Check state, date and number.</p>}
      {company.old_name && <p className="former-name"><span>Formerly:</span>{' '}
        <HighlightedText text={company.old_name} matchedWords={matchedWords} enabled={oldNameMatched} />
        {oldNameMatched && <span className="match-tag">Matched old name</span>}
      </p>}
      {numberMatchType && <p className="match-detail">{numberMatchLabel}</p>}
      <dl className="company-details">
        <div><dt>State</dt><dd>{company.state}</dd></div>
        <div><dt>Incorporated</dt><dd>{formatIncorporationDate(company.incorporated)}</dd></div>
        <div><dt>Paid-up capital</dt><dd>{formatPaidUpCapital(company.paid_up_capital_inr)}</dd></div>
        <div><dt>Type</dt><dd>{getCompanyType(company.name)}</dd></div>
      </dl>
      <div className="company-number"><span>Company number</span><div className="number-value"><code>{company.company_number}</code><button className="copy-button" type="button" aria-label={`Copy company number ${company.company_number}`} onClick={copyCompanyNumber}>{copyLabel}</button><span className="sr-only" role="status" aria-live="polite">{copyLabel === 'Copied' ? `Copied company number ${company.company_number}` : copyLabel === 'Copy failed' ? `Could not copy company number ${company.company_number}` : ''}</span></div></div>
    </article>
  );
}
