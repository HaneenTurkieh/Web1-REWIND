import { Link } from "react-router";
import { PATHS } from "../../config.js";

// prev and next are objects like { label: "...", to: "/path" }.
// Page 15 has no next page, so next stays null.
function PageFooter({ prev, next = null }) {
  const linkStyle =
    "font-label text-xs tracking-widest text-mist hover:text-snow focus-visible:outline-2 focus-visible:outline-violet";

  return (
    <footer className="bg-panel border-t border-line mt-24">
      <div className="max-w-6xl mx-auto px-4 sm:px-8 py-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <Link to={prev.to} className={linkStyle}>
          &larr; PREV: {prev.label}
        </Link>

        <Link to={PATHS.journeyMap} className={linkStyle}>
          BACK TO THE JOURNEY MAP
        </Link>

        {next ? (
          <Link to={next.to} className={linkStyle}>
            NEXT: {next.label} &rarr;
          </Link>
        ) : (
          <span className="font-label text-xs tracking-widest text-mist">
            END OF THE EXHIBITION
          </span>
        )}
      </div>
    </footer>
  );
}

export default PageFooter;
