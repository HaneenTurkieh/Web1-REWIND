
import { Routes, Route } from 'react-router'

import HardwareEvolution from './pages/chapter-02/HardwareEvolution'
import Microprocessor from './pages/chapter-02/Microprocessor'
import EmbeddedSystems from './pages/chapter-02/EmbeddedSystems'

function App() {
    return (
        <Routes>
            <Route
                path="/"
                element={<HardwareEvolution />}
            />

            <Route
                path="/chapter-02/hardware-evolution"
                element={<HardwareEvolution />}
            />

            <Route
                path="/chapter-02/microprocessor"
                element={<Microprocessor />}
            />

            <Route
                path="/chapter-02/embedded-systems"
                element={<EmbeddedSystems />}
            />
        </Routes>
    )
}

export default App
