import { Routes, Route, Link, Navigate } from "react-router";

import Page10 from "./Page10.jsx";
import Page11 from "./Page11.jsx";
import Page12 from "./Page12.jsx";
import { ROUTES } from "../../routes.js";

// previous and next are paths. Page 10 goes back to Chapter 03
// and page 12 goes forward to Chapter 05.
function ChapterNavigation({ previous, previousLabel = "Previous", next, nextLabel = "Next" }) {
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
                            &larr; {previousLabel}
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
                            {nextLabel} &rarr;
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
                element={<Navigate to={ROUTES.ch4Page1} replace />}
            />

            <Route
                path="page10"
                element={
                    <>
                        <Page10 />

                        <ChapterNavigation
                            previous={ROUTES.ch3Page3}
                            previousLabel="CH 03 / The World Runs on Code"
                            next={ROUTES.ch4Page2}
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
                            previous={ROUTES.ch4Page1}
                            next={ROUTES.ch4Page3}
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
                            previous={ROUTES.ch4Page2}
                            next={ROUTES.ch5Page1}
                            nextLabel="CH 05 / Can Machines Think?"
                        />
                    </>
                }
            />

        </Routes>
    );
}

export default Chapter04;