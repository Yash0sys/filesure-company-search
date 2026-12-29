import ResultCard from './ResultCard.jsx';

export default function ResultList({ companies }) {
  return (
    <section className="result-list" aria-label="Company records">
      {companies.map((company) => (
        <ResultCard key={company.company_number} company={company} />
      ))}
    </section>
  );
}
