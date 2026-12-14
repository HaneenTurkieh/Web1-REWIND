
import { Link } from 'react-router'

function HardwareFooter({
    pageNumber,
    previousLabel,
    nextLabel,
    previousHref,
    nextHref
}) {
    function scrollToTop() {
        window.scrollTo(0, 0)
    }

    return (
        <footer className="hardware-footer">
            <nav className="footer-navigation" aria-label="Page navigation">

                {previousHref ? (
                    <Link
                        to={previousHref}
                        className="footer-previous"
                        onClick={scrollToTop}
                    >
                        ← PREVIOUS / {previousLabel}
                    </Link>
                ) : (
                    <span className="footer-previous">
                        ← PREVIOUS / {previousLabel}
                    </span>
                )}

                <span className="footer-page">
                    {pageNumber} / 15
                </span>

                {nextHref ? (
                    <Link
                        to={nextHref}
                        className="footer-next"
                        onClick={scrollToTop}
                    >
                        NEXT / {nextLabel} →
                    </Link>
                ) : (
                    <span className="footer-next">
                        NEXT / {nextLabel} →
                    </span>
                )}

            </nav>

            <div className="footer-archive">
                <div className="footer-brand">
                    <h3>REWIND ARCHIVE</h3>
                    <p>AN INTERACTIVE MUSEUM OF COMPUTING HISTORY</p>
                </div>

                <div className="footer-details">
                    <p>PAST — PRESENT — FUTURE</p>
                    <p>SOURCES / CREDITS</p>
                </div>
            </div>
        </footer>
    )
}

export default HardwareFooter
