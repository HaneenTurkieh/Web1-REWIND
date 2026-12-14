import SiteHeader from "./SiteHeader.jsx";
import ChapterBar from "./ChapterBar.jsx";
import PageFooter from "./PageFooter.jsx";

// Every page of Chapter 05 is wrapped by this layout.
// children = the content of the page.
function ChapterLayout({ page, prev, next, children }) {
  return (
    <div className="min-h-screen bg-linear-to-b from-white via-ink to-ink text-snow font-body">
      <SiteHeader />
      <ChapterBar page={page} />
      <main className="max-w-6xl mx-auto px-4 sm:px-8">{children}</main>
      <PageFooter prev={prev} next={next} />
    </div>
  );
}

export default ChapterLayout;
