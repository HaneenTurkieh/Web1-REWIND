function HardwareNavbar() {
  return (
    <header>
            <nav className="nav-header">
                <a href="../index.html" id="logo">REWIND</a>

                <div className="ref">
                <a href="hardware-evolution.html" >HOME</a> {/*must change references*/}
                <a href="software-evolution.html" className="active" >JOURNEY</a>
                <a href="hardware-evolution.html" >CHAPTERS</a>
                <a href="software-evolution.html" >SOURCES</a>
                </div>

                <a href="software-evolution.html" id="lang" >EN/AR</a>

            </nav>
        </header>
  )
}

export default HardwareNavbar