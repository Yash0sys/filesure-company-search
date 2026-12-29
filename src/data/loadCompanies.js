import Papa from 'papaparse';

export const COMPANY_COLUMNS = [
  'company_number',
  'name',
  'old_name',
  'state',
  'incorporated',
  'status',
  'paid_up_capital_inr',
];

export async function loadCompanies({ signal } = {}) {
  const response = await fetch(`${import.meta.env.BASE_URL}data/companies.csv`, { signal });
  if (!response.ok) {
    throw new Error(`Could not fetch the company list (${response.status}).`);
  }

  const csv = await response.text();
  const parsed = Papa.parse(csv, {
    header: true,
    skipEmptyLines: 'greedy',
    dynamicTyping: false,
    transformHeader: (header) => header.replace(/^\uFEFF/, '').trim(),
  });

  if (parsed.errors.length > 0) {
    throw new Error(`Could not parse the company list: ${parsed.errors[0].message}`);
  }

  const columns = parsed.meta.fields ?? [];
  const missingColumns = COMPANY_COLUMNS.filter((column) => !columns.includes(column));
  if (missingColumns.length > 0) {
    throw new Error(`Company list is missing columns: ${missingColumns.join(', ')}.`);
  }

  if (parsed.data.length === 0) {
    throw new Error('The company list is empty.');
  }

  const invalidRow = parsed.data.findIndex(
    (company) => !company.company_number || !company.name,
  );
  if (invalidRow !== -1) {
    throw new Error(`Company list contains an invalid record on row ${invalidRow + 2}.`);
  }

  return parsed.data;
}
