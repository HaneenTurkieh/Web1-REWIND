
function HardwareFooter({
    pageNumber,
    previousLabel,
    nextLabel,
    previousHref,
    nextHref
}) {
    return (
        <footer className="hardware-footer">

            {/* Previous and Next page navigation */}
            <nav className="footer-navigation" aria-label="Page navigation">

                {previousHref ? (
                    <a href={previousHref} className="footer-previous">
                        ← PREVIOUS / {previousLabel}
                    </a>
                ) : (
                    <span className="footer-previous">
                        ← PREVIOUS / {previousLabel}
                    </span>
                )}

                <span className="footer-page">
                    {pageNumber} / 15
                </span>

                {nextHref ? (
                    <a href={nextHref} className="footer-next">
                        NEXT / {nextLabel} →
                    </a>
                ) : (
                    <span className="footer-next">
                        NEXT / {nextLabel} →
                    </span>
                )}

            </nav>

            {/* Museum archive information */}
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
