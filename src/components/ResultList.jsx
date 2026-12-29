import ResultCard from './ResultCard.jsx';

export default function ResultList({ results, nameCounts, numberMatchLabel }) {
  return (
    <section className="result-list" aria-label="Company records">
      {results.map((result) => (
        <ResultCard key={result.company.company_number} result={result}
          duplicateCount={nameCounts[result.company.name.trim().toLocaleLowerCase('en')] ?? 1}
          numberMatchLabel={numberMatchLabel} />
      ))}
    </section>
  );
}
