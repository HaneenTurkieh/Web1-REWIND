function EmbeddedExplorer({ objects = [], selectedObject, setSelectedObject }) {
    const selected = objects[selectedObject]
    if (!selected) return null

    return (
        <section className="es-lab" id="embedded-explorer">
            <div className="es-shell">
                <div className="es-lab-heading">
                    <div>
                        <p className="es-label">02 / INTERACTIVE FIELD LAB</p>
                        <h2>THE COMPUTER<br />IS <span>HIDING.</span></h2>
                    </div>
                    <p>Select an everyday object. Discover the tiny computer that makes it work.</p>
                </div>

                <div className="es-workbench">
                    {/* Left: three clickable devices */}
                    <div className="es-device-list">
                        <p className="es-panel-heading">SELECT AN OBJECT / 03</p>
                        {objects.map((object, index) => (
                            <button
                                type="button"
                                key={object.number}
                                className={selectedObject === index ? 'es-device es-device-active' : 'es-device'}
                                onClick={() => setSelectedObject(index)}
                                aria-pressed={selectedObject === index}
                            >
                                <span className="es-device-number">{object.number}</span>
                                <span className="es-device-title">
                                    <strong>{object.name}</strong>
                                    <small>{object.type}</small>
                                </span>
                                <span className="es-device-arrow">→</span>
                            </button>
                        ))}
                        <div className="es-device-note">
                            NO KEYBOARD. NO SCREEN REQUIRED.<br />
                            STILL A COMPUTER.
                        </div>
                    </div>

                    {/* Right: current exhibit, driven by React state */}
                    <div className="es-live-display" aria-live="polite">
                        <div className="es-live-header">
                            <span>LIVE EXHIBIT / {selected.number}</span>
                            <span>● ACTIVE</span>
                        </div>
                        <div className="es-display-photo">
                            <img src={selected.image} alt={selected.alt} />
                            <div className="es-display-stamp">{selected.type}</div>
                        </div>
                        <div className="es-display-description">
                            <h3>{selected.name}</h3>
                            <p>{selected.description}</p>
                        </div>
                        <div className="es-signal-grid">
                            <div>
                                <span>01 / INPUT</span>
                                <p>{selected.input}</p>
                            </div>
                            <div>
                                <span>02 / PROCESS</span>
                                <p>{selected.process}</p>
                            </div>
                            <div>
                                <span>03 / OUTPUT</span>
                                <p>{selected.output}</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default EmbeddedExplorer
