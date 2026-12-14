// One big year with a title and a short text under it.
function TimelineCard({ year, tag, text, note, accent = false }) {
  return (
    <article className="flex flex-col gap-4">
      <p
        className={
          "font-display font-bold leading-none text-7xl sm:text-8xl lg:text-9xl " +
          (accent ? "text-violet" : "text-snow")
        }
      >
        {year}
      </p>
      <span className="self-start bg-panel-soft text-snow font-label text-xs font-bold px-2 py-1">
        {tag}
      </span>
      <p className="text-lg text-snow">{text}</p>
      <p className="bg-panel p-4 rounded-2xl shadow-sm text-mist">{note}</p>
    </article>
  );
}

export default TimelineCard;
