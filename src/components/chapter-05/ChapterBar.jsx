import { CHAPTER_TITLE, TOTAL_PAGES } from "../../config.js";

// Thin bar under the header: chapter name, page number and 5 chapter dots.
function ChapterBar({ page }) {
  const chapters = [1, 2, 3, 4, 5];

  return (
    <div className="bg-panel border-b border-line">
      <div className="max-w-6xl mx-auto px-4 sm:px-8 py-2 flex flex-wrap items-center justify-between gap-2 font-label text-xs tracking-wider">
        <div className="flex items-center gap-2">
          {chapters.map((number) => (
            <span
              key={number}
              className={
                number === 5
                  ? "w-3 h-3 rounded-full bg-violet"
                  : "w-2 h-2 rounded-full bg-line"
              }
            ></span>
          ))}
          <span className="text-mist ml-2">EP. 01-05</span>
        </div>
        <div className="text-snow">
          <span className="font-bold">{CHAPTER_TITLE}</span>
          <span className="text-mist">
            {" "}
            / PAGE {page} OF {TOTAL_PAGES}
          </span>
        </div>
      </div>
    </div>
  );
}

export default ChapterBar;
