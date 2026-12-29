const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

function compactAmount(amount) {
  return amount.toFixed(2).replace(/\.00$/, '').replace(/(\.\d)0$/, '$1');
}

export function formatIncorporationDate(value) {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value ?? '');
  if (!match) return value || 'Not available';

  const [, year, month, day] = match;
  const monthIndex = Number(month) - 1;
  if (monthIndex < 0 || monthIndex >= MONTHS.length) return value;
  return `${Number(day)} ${MONTHS[monthIndex]} ${year}`;
}

export function formatPaidUpCapital(value) {
  const amount = Number(value);
  if (!Number.isFinite(amount)) return 'Not available';
  if (amount >= 10_000_000) return `₹${compactAmount(amount / 10_000_000)} Cr`;
  if (amount >= 100_000) return `₹${compactAmount(amount / 100_000)} lakh`;
  return `₹${new Intl.NumberFormat('en-IN', { maximumFractionDigits: 0 }).format(amount)}`;
}

export function getCompanyType(name) {
  return /\bprivate\s+limited\s*$/i.test(name ?? '') ? 'Private' : 'Public';
}
