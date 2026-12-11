// One box of the 3-step demo. It is bright when its step is active.
function StagePanel({ active, title, subtitle, children }) {
  const border = active ? "border-violet" : "border-line";
  const titleColor = active ? "text-snow" : "text-mist";

  return (
    <div
      className={
        "bg-panel rounded-lg border-2 p-6 flex flex-col items-center justify-center text-center gap-4 min-h-64 " +
        border
      }
    >
      <div className="w-full flex items-center justify-center min-h-32">
        {children}
      </div>
      <p className={"font-label text-xs font-bold tracking-widest " + titleColor}>
        {title}
      </p>
      <p className="font-label text-xs text-mist">{subtitle}</p>
    </div>
  );
}

export default StagePanel;
