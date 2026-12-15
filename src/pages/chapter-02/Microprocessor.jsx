import { useState, useEffect } from 'react'
import HardwareNavbar from '../../components/chapter-02/HardwareNavbar'
import HardwareFooter from '../../components/chapter-02/HardwareFooter'
import ProcessorCycle from '../../components/chapter-02/ProcessorCycle'
import MicroprocessorMilestones from '../../components/chapter-02/MicroprocessorMilestones'

import '../../styles/chapter-02/hardware.css'
import '../../styles/chapter-02/microprocessor.css'

function Microprocessor() {
    const [items, setItems] = useState([])
    const [error, setError] = useState('')

    useEffect(() => {
        const fetchData = async () => {
            try {
                const response = await fetch('https://6b07db9358419b87a438af78.mockapi.io/api/v1/artifacts?chapterId=02')
                if (!response.ok) throw new Error('API error: ' + response.status)
                const data = await response.json()
                setItems(data.filter(item => String(item.pageId) === '05'))
            } catch (err) {
                setError(err.message)
            }
        }

        fetchData()
    }, [])

    const hero = items.find(item => item.type === 'hero')
    const milestones = items.filter(item => item.type === 'milestone')
    const steps = items.filter(item => item.type === 'cycle').map(item => ({
        number: item.year,
        name: item.title,
        label: item.input,
        description: item.description
    }))

    return (
        <div className="hardware-chapter mp-page">
            <HardwareNavbar />

            <div className="chapter-indicator">
                <p id="chapter-title">CH 02 — THE HARDWARE REVOLUTION</p>
                <p id="chapter-progress">05 / 15</p>
            </div>

            <main>
                {error && <p role="alert">{error}</p>}
                {/* SECTION 01 — THE FIRST MICROPROCESSOR */}
                <section className="mp-hero">
                    <div className="mp-hero-copy">
                        <p className="mp-eyebrow">1971 / MICROPROCESSOR MILESTONE</p>
                        <h1>A COMPUTER<br />ON A <span>CHIP.</span></h1>
                        <p className="mp-intro">
                            {hero?.description}
                        </p>

                        <div className="mp-specs" aria-label="Intel 4004 specifications">
                            <div><strong>{hero?.input}</strong><small>CPU ARCHITECTURE</small></div>
                            <div><strong>{hero?.process}</strong><small>TRANSISTORS</small></div>
                            <div><strong>{hero?.year}</strong><small>INTRODUCED</small></div>
                        </div>
                    </div>

                    <figure className="mp-chip-photo">
                        <img
                            src={hero?.image}
                            alt="Intel C4004 ceramic microprocessor with gold-plated pins"
                        />
                        <span className="mp-photo-label mp-photo-label-top">SPECIMEN 04 / INTEL 4004</span>
                        <span className="mp-photo-label mp-photo-label-bottom">CPU / ONE CHIP / 1971</span>
                    </figure>
                </section>

                {/* SECTION 02 — INTERACTIVE INSTRUCTION CYCLE */}
                <ProcessorCycle steps={steps} />

                {/* SECTION 03 — HISTORICAL MILESTONES */}
                <MicroprocessorMilestones milestones={milestones} />
            </main>

            <HardwareFooter
                pageNumber="05"
                previousLabel="SMALLER. FASTER. EVERYWHERE."
                previousHref="/chapter-02/hardware-evolution"
                nextLabel="THE INVISIBLE COMPUTER"
                nextHref="/chapter-02/embedded-systems"
            />
        </div>
    )
}

export default Microprocessor
