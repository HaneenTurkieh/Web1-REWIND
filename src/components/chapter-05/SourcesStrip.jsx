// Sources at the bottom of a page.
function SourcesStrip({ sources }) {
  return (
    <section className="mt-24 pt-6 border-t border-line font-label text-xs text-mist">
      <p>
        <span className="font-bold text-snow">SOURCES: </span>
        {sources.join(" ; ")}
      </p>
    </section>
  );
}

export default SourcesStrip;
