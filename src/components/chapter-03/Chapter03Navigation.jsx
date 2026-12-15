import { Link } from "react-router";

// Previous / next bar at the bottom of every Chapter 03 page.
// previous and next are objects like { label: "...", to: "/path" }.
function Chapter03Navigation({ pageNumber, previous, next }) {
    return (
        <nav
            aria-label="Page navigation"
            className="bg-[#0C1C2C] text-white font-mono text-xs p-6 md:px-12 flex flex-col md:flex-row justify-between items-center gap-4 border-t border-gray-700"
        >
            <Link to={previous.to} className="hover:text-blue-400">
                &larr; PREVIOUS / {previous.label}
            </Link>

            <span className="text-gray-400">{pageNumber} / 15</span>

            <Link to={next.to} className="hover:text-blue-400">
                NEXT / {next.label} &rarr;
            </Link>
        </nav>
    );
}

export default Chapter03Navigation;
