import { Link } from 'react-router'

function HardwareClosing() {
    return (
        <section className="hardware-closing">

            <div className="closing-left">
                <p className="closing-label">
                    HISTORICAL PIVOT / 1947–1959
                </p>

                <h2>
                    SMALLER<br />
                    COMPONENTS.
                </h2>

                <p className="closing-description">
                    Vacuum tubes gave way to transistors,
                    and integrated circuits brought multiple
                    components together. Computers became
                    smaller, more reliable, and more efficient.
                </p>
            </div>

            <div className="closing-right">
                <p className="closing-label">
                    THE NEXT COMPUTING REVOLUTION
                </p>

                <h2>
                    BIGGER<br />
                    POSSIBILITIES.
                </h2>

                <div className="closing-bottom">
                    <p>
                        These breakthroughs made increasingly
                        powerful computing possible in smaller
                        spaces, changing how computers were built.
                    </p>

                    <p>
                        The next milestone would bring a computer's
                        central processing unit onto a single chip:
                        the microprocessor.
                    </p>

                    <Link
                        className="closing-button"
                        to="/chapter-02/microprocessor"
                        onClick={() => window.scrollTo(0, 0)}
                    >
                        A COMPUTER ON A CHIP →
                    </Link>
                </div>
            </div>

        </section>
    )
}

export default HardwareClosing
