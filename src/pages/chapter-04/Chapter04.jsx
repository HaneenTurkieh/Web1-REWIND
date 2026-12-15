import { Routes, Route, Link, Navigate } from "react-router";

import Page10 from "./Page10.jsx";
import Page11 from "./Page11.jsx";
import Page12 from "./Page12.jsx";

function ChapterNavigation({ previous, next }) {
    return (
        <div className="bg-[#E8EAE5] p-4 md:p-6">

            <div className="max-w-6xl mx-auto flex justify-between border-t pt-6">

                <div>
                    {previous && (
                        <Link
                            to={previous}
                            onClick={() => window.scrollTo(0, 0)}
                            className="border border-black px-5 py-3 rounded-xl"
                        >
                            Previous
                        </Link>
                    )}
                </div>

                <div>
                    {next && (
                        <Link
                            to={next}
                            onClick={() => window.scrollTo(0, 0)}
                            className="bg-black text-white px-5 py-3 rounded-xl"
                        >
                            Next
                        </Link>
                    )}
                </div>

            </div>

        </div>
    );
}

function Chapter04() {
    return (
        <Routes>

            <Route
                index
                element={<Navigate to="/chapter-04/page10" replace />}
            />

            <Route
                path="page10"
                element={
                    <>
                        <Page10 />

                        <ChapterNavigation
                            next="/chapter-04/page11"
                        />
                    </>
                }
            />

            <Route
                path="page11"
                element={
                    <>
                        <Page11 />

                        <ChapterNavigation
                            previous="/chapter-04/page10"
                            next="/chapter-04/page12"
                        />
                    </>
                }
            />

            <Route
                path="page12"
                element={
                    <>
                        <Page12 />

                        <ChapterNavigation
                            previous="/chapter-04/page11"
                        />
                    </>
                }
            />

        </Routes>
    );
}

export default Chapter04;