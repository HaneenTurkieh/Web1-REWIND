import { Link } from 'react-router'

function HardwareNavbar() {
    function scrollToTop() {
        window.scrollTo(0, 0)
    }

    return (
        <header>
            <nav className="nav-header">
                <Link to="/" id="logo" onClick={scrollToTop}>REWIND</Link>

                <div className="ref">
                    <Link to="/" onClick={scrollToTop}>HOME</Link>
                    <Link to="/chapter-02/hardware-evolution" className="active" onClick={scrollToTop}>
                        JOURNEY
                    </Link>
                    <Link to="/chapter-02/hardware-evolution" onClick={scrollToTop}>
                        CHAPTERS
                    </Link>
                    {/* Placeholder until the whole team's Sources page is merged. */}
                    <span style={{ color: '#202527' }}>SOURCES</span>
                </div>

                {/* Language switch will be connected during team integration. */}
                <span id="lang">EN/AR</span>
            </nav>
        </header>
    )
}

export default HardwareNavbar
