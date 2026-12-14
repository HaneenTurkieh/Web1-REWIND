import { Link } from "react-router";

// Big button-style link, used to go to the next page.
function BigLink({ to, text }) {
  return (
    <Link
      to={to}
      className="inline-flex items-center gap-4 bg-violet text-ink font-label text-sm font-bold tracking-widest px-8 py-4 rounded-full hover:bg-snow focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-snow"
    >
      <span>{text}</span>
      <span>&rarr;</span>
    </Link>
  );
}

export default BigLink;
