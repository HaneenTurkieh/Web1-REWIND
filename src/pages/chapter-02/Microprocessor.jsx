import HardwareNavbar from '../../components/chapter-02/HardwareNavbar'
import HardwareFooter from '../../components/chapter-02/HardwareFooter'
import ProcessorCycle from '../../components/chapter-02/ProcessorCycle'
import MicroprocessorMilestones from '../../components/chapter-02/MicroprocessorMilestones'

import '../../styles/chapter-02/hardware.css'
import '../../styles/chapter-02/microprocessor.css'

function Microprocessor() {
    return (
        <div className="hardware-chapter mp-page">
            <HardwareNavbar />

            <div className="chapter-indicator">
                <p id="chapter-title">CH 02 — THE HARDWARE REVOLUTION</p>
                <p id="chapter-progress">05 / 15</p>
            </div>

            <main>
                {/* SECTION 01 — THE FIRST MICROPROCESSOR */}
                <section className="mp-hero">
                    <div className="mp-hero-copy">
                        <p className="mp-eyebrow">1971 / MICROPROCESSOR MILESTONE</p>
                        <h1>A COMPUTER<br />ON A <span>CHIP.</span></h1>
                        <p className="mp-intro">
                            Conceived for a Japanese electronic printing
                            calculator, the Intel 4004 placed a complete
                            central processing unit onto a single silicon chip.
                        </p>

                        <div className="mp-specs" aria-label="Intel 4004 specifications">
                            <div><strong>4-BIT</strong><small>CPU ARCHITECTURE</small></div>
                            <div><strong>2,300</strong><small>TRANSISTORS</small></div>
                            <div><strong>1971</strong><small>INTRODUCED</small></div>
                        </div>
                    </div>

                    <figure className="mp-chip-photo">
                        <img
                            src="/images/chapter-02/intel-4004.jpg"
                            alt="Intel C4004 ceramic microprocessor with gold-plated pins"
                        />
                        <span className="mp-photo-label mp-photo-label-top">SPECIMEN 04 / INTEL 4004</span>
                        <span className="mp-photo-label mp-photo-label-bottom">CPU / ONE CHIP / 1971</span>
                    </figure>
                </section>

                {/* SECTION 02 — INTERACTIVE INSTRUCTION CYCLE */}
                <ProcessorCycle />

                {/* SECTION 03 — HISTORICAL MILESTONES */}
                <MicroprocessorMilestones />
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
