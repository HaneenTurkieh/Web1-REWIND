import { useState, useEffect } from 'react'
import { Link } from 'react-router'
import HardwareNavbar from '../../components/chapter-02/HardwareNavbar'
import HardwareFooter from '../../components/chapter-02/HardwareFooter'
import { ROUTES } from '../../routes.js'
import EmbeddedExplorer from '../../components/chapter-02/EmbeddedExplorer'

import '../../styles/chapter-02/hardware.css'
import '../../styles/chapter-02/embedded-systems.css'

function EmbeddedSystems() {
    const [items, setItems] = useState([])
    const [error, setError] = useState('')

    useEffect(() => {
        const fetchData = async () => {
            try {
                const response = await fetch('https://6b07db9358419b87a438af78.mockapi.io/api/v1/artifacts?chapterId=02')
                if (!response.ok) throw new Error('API error: ' + response.status)
                const data = await response.json()
                setItems(data.filter(item => String(item.pageId) === '06'))
            } catch (err) {
                setError(err.message)
            }
        }

        fetchData()
    }, [])

    const objects = items.filter(item => item.type === 'device').map((item, index) => ({
        ...item,
        number: String(index + 1).padStart(2, '0'),
        name: item.title,
        type: item.year,
        alt: item.title
    }))

    // The chosen object also updates the input, process, and output examples.
    const [selectedObject, setSelectedObject] = useState(0)
    const [activeStep, setActiveStep] = useState(1)
    const currentObject = objects[selectedObject] || {}
    const steps = [
        {
            number: '01',
            action: 'SENSE',
            title: 'INPUT',
            symbol: '◉',
            description: 'Sensors, buttons and readers provide information.',
            example: currentObject.input
        },
        {
            number: '02',
            action: 'DECIDE',
            title: 'PROCESS',
            symbol: '▣',
            description: 'A microcontroller follows instructions and makes a decision.',
            example: currentObject.process
        },
        {
            number: '03',
            action: 'ACT',
            title: 'OUTPUT',
            symbol: '↗',
            description: 'The device carries out the result of the decision.',
            example: currentObject.output
        }
    ]

    return (
        <div className="hardware-chapter es-page">
            <HardwareNavbar />

            <div className="chapter-indicator">
                <p id="chapter-title">CH 02 — THE HARDWARE REVOLUTION</p>
                <p id="chapter-progress">06 / 15</p>
            </div>

            <main>
                {error && <p role="alert">{error}</p>}
                {/* SECTION 01 — An editorial introduction, with no image files needed */}
                <section className="es-hero">
                    <div className="es-shell es-hero-grid">
                        <div className="es-hero-text">
                            <p className="es-label">01 / THE UNSEEN REVOLUTION</p>
                            <h1>NOT ALL<br />COMPUTERS<br /><span>LOOK LIKE</span><br />COMPUTERS.</h1>
                            <p className="es-hero-description">
                                Some computers sit on desks. Others unlock doors,
                                control temperature and run the machines around us.
                                You rarely notice them — until they stop working.
                            </p>
                            <a href="#embedded-explorer" className="es-hero-link">
                                EXAMINE THE EVIDENCE ↓
                            </a>
                        </div>

                        {/* The circuit is drawn with CSS, so it never needs an image. */}
                        <div className="es-circuit-panel" aria-label="Stylized diagram of an embedded controller">
                            <div className="es-circuit-top">
                                <span>FIELD SCAN / 006</span>
                                <span>SIGNAL DETECTED ●</span>
                            </div>
                            <div className="es-circuit-stage">
                                <div className="es-circuit-ring es-ring-one"></div>
                                <div className="es-circuit-ring es-ring-two"></div>
                                <div className="es-circuit-ring es-ring-three"></div>
                                <div className="es-circuit-chip">
                                    <small>EMBEDDED</small>
                                    <strong>µC</strong>
                                    <small>CONTROLLER</small>
                                </div>
                                <span className="es-scan-point es-point-one">01 / IN</span>
                                <span className="es-scan-point es-point-two">02 / CODE</span>
                                <span className="es-scan-point es-point-three">03 / OUT</span>
                            </div>
                            <div className="es-circuit-bottom">
                                INPUT <span>→</span> PROCESS <span>→</span> OUTPUT
                            </div>
                        </div>
                    </div>
                </section>

                {/* SECTION 02 — Interactive everyday objects */}
                <EmbeddedExplorer objects={objects} selectedObject={selectedObject} setSelectedObject={setSelectedObject} />

                {/* SECTION 03 — The principle behind embedded devices */}
                <section className="es-blueprint">
                    <div className="es-shell">
                        <div className="es-blueprint-heading">
                            <p className="es-label">03 / UNDER THE SURFACE</p>
                            <h2>ONE SMALL CHIP.<br />THREE ESSENTIAL JOBS.</h2>
                            <p>A simplified way to understand embedded systems.</p>
                        </div>
                        {/* Click a stage to inspect how the selected object works. */}
                        <div className="es-blueprint-steps">
                            {steps.map((step, index) => (
                                <button
                                    key={step.number}
                                    type="button"
                                    className={activeStep === index ? 'es-blueprint-step es-blueprint-active' : 'es-blueprint-step'}
                                    onClick={() => setActiveStep(index)}
                                    aria-pressed={activeStep === index}
                                >
                                    <span>{step.number} / {step.action}</span>
                                    <span className="es-symbol">{step.symbol}</span>
                                    <strong className="es-stage-title">{step.title}</strong>
                                    <span className="es-stage-description">{step.description}</span>
                                </button>
                            ))}
                        </div>
                        <div className="es-blueprint-detail" aria-live="polite">
                            <p>LIVE SIGNAL / {currentObject.name} / {steps[activeStep].number}</p>
                            <strong>{steps[activeStep].title}</strong>
                            <span>{steps[activeStep].example}</span>
                        </div>
                    </div>
                </section>

                {/* SECTION 04 — Chapter 02 finale */}
                <section className="es-finale">
                    <div className="es-shell es-finale-grid">
                        <p className="es-label">END OF CHAPTER 02 / THE HARDWARE REVOLUTION</p>
                        <div>
                            <h2>THE COMPUTER<br /><span>DISAPPEARED.</span><br />ITS IMPACT DIDN'T.</h2>
                            <p>
                                From vacuum tubes to microprocessors and embedded
                                controllers, smaller hardware changed what a
                                computer could be — and where it could exist.
                            </p>
                            <Link
                                to="/chapter-02/hardware-evolution"
                                onClick={() => window.scrollTo(0, 0)}
                                className="es-finale-button"
                            >
                                ← REVISIT THE REVOLUTION
                            </Link>
                        </div>
                    </div>
                </section>

                <div className="es-credits">
                    <details>
                        <summary>PHOTOGRAPHY CREDITS</summary>
                        <p>
                            Photographs: smart lock, thermostat and washing machine.
                            Keep the attribution and license from each original download page.
                        </p>
                    </details>
                </div>
            </main>

            <HardwareFooter
                pageNumber="06"
                previousLabel="A COMPUTER ON A CHIP"
                previousHref="/chapter-02/microprocessor"
                nextLabel="CHAPTER 03 — SPEAKING IN 0s AND 1s"
                nextHref={ROUTES.ch3Page1}
            />
        </div>
    )
}

export default EmbeddedSystems
