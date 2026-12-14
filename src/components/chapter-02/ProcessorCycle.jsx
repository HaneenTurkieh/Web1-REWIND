import { useState } from 'react'

const steps = [
    {
        number: '01',
        name: 'FETCH',
        label: 'READ THE INSTRUCTION',
        description: 'The processor retrieves the next instruction from memory so it knows what to work on.'
    },
    {
        number: '02',
        name: 'DECODE',
        label: 'UNDERSTAND THE INSTRUCTION',
        description: 'The control unit interprets the instruction and identifies which operation is required.'
    },
    {
        number: '03',
        name: 'EXECUTE',
        label: 'PERFORM THE OPERATION',
        description: 'The processor performs the operation, such as arithmetic, comparing values, or moving data.'
    }
]

function ProcessorCycle() {
    // Select an instruction-cycle stage. Decode is selected initially.
    const [activeStep, setActiveStep] = useState(1)

    return (
        <section className="mp-cycle" aria-labelledby="mp-cycle-heading">
            <div className="mp-section-inner">
                <p className="mp-eyebrow">LOGICAL ARCHITECTURE / THE MACHINE CYCLE</p>

                <div className="mp-cycle-heading">
                    <h2 id="mp-cycle-heading">INSIDE THE<br />PROCESSOR.</h2>
                    <p>
                        A simplified model of how a CPU repeatedly reads,
                        interprets, and carries out instructions.
                    </p>
                </div>

                <div className="mp-step-grid">
                    {steps.map((step, index) => (
                        <button
                            key={step.number}
                            type="button"
                            className={`mp-step ${activeStep === index ? 'mp-step-active' : ''}`}
                            onClick={() => setActiveStep(index)}
                            aria-pressed={activeStep === index}
                        >
                            <span className="mp-step-label">STEP {step.number} / {step.label}</span>
                            <span className="mp-step-number">{step.number}</span>
                            <span className="mp-step-name">{step.name}</span>
                            <span className="mp-step-caption">{step.description}</span>
                        </button>
                    ))}
                </div>

                <div className="mp-cycle-facts">
                    <span>LOOP: FETCH → DECODE → EXECUTE</span>
                    <span>INTEL 4004: 4-BIT CPU</span>
                    <span>REPEATED FOR EACH INSTRUCTION</span>
                </div>

                <div className="mp-cycle-detail" aria-live="polite">
                    <span className="mp-cycle-detail-icon" aria-hidden="true">◈</span>
                    <div>
                        <p>ACTIVE OPERATION / {steps[activeStep].number}</p>
                        <strong>{steps[activeStep].name}</strong>
                        <span> — {steps[activeStep].description}</span>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default ProcessorCycle
