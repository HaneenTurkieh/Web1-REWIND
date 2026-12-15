import { Routes, Route, Navigate } from "react-router";

import RewindHome from "./pages/chapter-01/RewindHome.jsx";
import RewindChapter01 from "./pages/chapter-01/RewindChapter01.jsx";
import ElectronicEraPage from "./pages/chapter-01/ElectronicEraPage.jsx";

import HardwareEvolution from "./pages/chapter-02/HardwareEvolution";
import Microprocessor from "./pages/chapter-02/Microprocessor";
import EmbeddedSystems from "./pages/chapter-02/EmbeddedSystems";

import Page7 from "./pages/chapter-03/Page7.jsx";
import Page8 from "./pages/chapter-03/Page8.jsx";
import Page9 from "./pages/chapter-03/Page9.jsx";

import Chapter04 from "./pages/chapter-04/Chapter04.jsx";

import CanMachinesThink from "./pages/chapter-05/CanMachinesThink.jsx";
import MachinesThatLearn from "./pages/chapter-05/MachinesThatLearn.jsx";
import GenerativeEra from "./pages/chapter-05/GenerativeEra.jsx";

import { ROUTES } from "./routes.js";
import ScrollToTop from "./components/chapter-05/ScrollToTop.jsx";

function App() {
  return (
    <>
      <ScrollToTop />

      <Routes>
        {/* Chapter 01 (page 01 is the home page and journey map) */}
        <Route path={ROUTES.ch1Page1} element={<RewindHome />} />
        <Route path="/chapter-01" element={<Navigate to={ROUTES.ch1Page2} replace />} />
        <Route path={ROUTES.ch1Page2} element={<RewindChapter01 />} />
        <Route path={ROUTES.ch1Page3} element={<ElectronicEraPage />} />

        {/* Chapter 02 */}
        <Route path="/chapter-02" element={<Navigate to={ROUTES.ch2Page1} replace />} />
        <Route path={ROUTES.ch2Page1} element={<HardwareEvolution />} />
        <Route path={ROUTES.ch2Page2} element={<Microprocessor />} />
        <Route path={ROUTES.ch2Page3} element={<EmbeddedSystems />} />

        {/* Chapter 03 */}
        <Route path="/chapter-03" element={<Navigate to={ROUTES.ch3Page1} replace />} />
        <Route path={ROUTES.ch3Page1} element={<Page7 />} />
        <Route path={ROUTES.ch3Page2} element={<Page8 />} />
        <Route path={ROUTES.ch3Page3} element={<Page9 />} />

        {/* Chapter 04 (its three pages are nested inside Chapter04) */}
        <Route path="/chapter-04/*" element={<Chapter04 />} />

        {/* Chapter 05 */}
        <Route path="/chapter-05" element={<Navigate to={ROUTES.ch5Page1} replace />} />
        <Route path="/chapter-5" element={<Navigate to={ROUTES.ch5Page1} replace />} />
        <Route path={ROUTES.ch5Page1} element={<CanMachinesThink />} />
        <Route path={ROUTES.ch5Page2} element={<MachinesThatLearn />} />
        <Route path={ROUTES.ch5Page3} element={<GenerativeEra />} />

        {/* Any unknown address goes back to the home page */}
        <Route path="*" element={<Navigate to={ROUTES.home} replace />} />
      </Routes>
    </>
  );
}

export default App;
