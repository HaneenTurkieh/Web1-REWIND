// Small label with a line, used to start a section.
function SectionLabel({ text }) {
  return (
    <div className="flex items-center gap-4 mb-8 font-label text-xs tracking-widest text-mist">
      <span className="uppercase font-bold text-snow">{text}</span>
      <span className="flex-1 h-px bg-line"></span>
    </div>
  );
}

export default SectionLabel;
