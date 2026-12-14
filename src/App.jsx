import { Routes, Route, Link } from "react-router";
import CanMachinesThink from "./pages/chapter-05/CanMachinesThink.jsx";
import MachinesThatLearn from "./pages/chapter-05/MachinesThatLearn.jsx";
import GenerativeEra from "./pages/chapter-05/GenerativeEra.jsx";
import { PATHS } from "./config.js";
import ScrollToTop from "./components/chapter-05/ScrollToTop.jsx";

function App() {
  return (
    <>
      <ScrollToTop />
      <Routes>
        {/* temporary home until the team's journey map is merged */}
        <Route
          path="/"
          element={
            <main className="p-8">
              <h1 className="text-2xl font-bold">REWIND</h1>
              <Link to={PATHS.page13} className="underline">
                Chapter 05
              </Link>
            </main>
          }
        />
        <Route path={PATHS.page13} element={<CanMachinesThink />} />
        <Route path={PATHS.page14} element={<MachinesThatLearn />} />
        <Route path={PATHS.page15} element={<GenerativeEra />} />
      </Routes>
    </>
  );
}

export default App;
