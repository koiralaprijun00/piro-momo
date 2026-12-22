/** Wikipedia pages (by title) that a section was checked against. */
export default function SourceLinks({ title, pages }: { title: string; pages: string[] }) {
  return (
    <p className="text-sm leading-loose text-gray-600">
      <span className="font-semibold">{title}: </span>
      {pages.map((page, i) => (
        <span key={page}>
          {i > 0 && ', '}
          <a href={`https://en.wikipedia.org/wiki/${encodeURIComponent(page.replaceAll(' ', '_'))}`} target="_blank" rel="noopener noreferrer" className="text-blue-700 underline">{page}</a>
        </span>
      ))}
      {' (Wikipedia)'}
    </p>
  );
}
