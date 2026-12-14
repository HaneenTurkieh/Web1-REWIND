import { useState } from "react";
import { Link } from "react-router";
import { NAV_LINKS, PATHS } from "../../config.js";

function SiteHeader() {
  // true = the small-screen menu is open
  const [menuOpen, setMenuOpen] = useState(false);

  function toggleMenu() {
    setMenuOpen(!menuOpen);
  }

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-line">
      <div className="max-w-6xl mx-auto px-4 sm:px-8 h-16 flex items-center justify-between">
        <Link
          to={PATHS.journeyMap}
          className="font-display text-xl font-bold uppercase tracking-wide text-snow hover:text-violet focus-visible:outline-2 focus-visible:outline-violet"
        >
          REWIND
        </Link>

        {/* menu for big screens */}
        <nav className="hidden md:flex gap-6 font-label text-xs tracking-widest">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.label}
              to={link.to}
              className="text-mist hover:text-snow focus-visible:outline-2 focus-visible:outline-violet"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* button for small screens */}
        <button
          onClick={toggleMenu}
          aria-expanded={menuOpen}
          aria-label="Open the menu"
          className="md:hidden font-label text-xs tracking-widest text-snow border border-line px-4 py-2 rounded-full focus-visible:outline-2 focus-visible:outline-violet"
        >
          {menuOpen ? "CLOSE" : "MENU"}
        </button>
      </div>

      {menuOpen && (
        <nav className="md:hidden flex flex-col gap-4 px-4 pb-4 font-label text-sm tracking-widest">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.label}
              to={link.to}
              onClick={toggleMenu}
              className="text-mist hover:text-snow"
            >
              {link.label}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}

export default SiteHeader;
