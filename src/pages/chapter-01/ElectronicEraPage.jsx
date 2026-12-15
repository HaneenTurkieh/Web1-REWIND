import React from 'react';
import '../../styles/chapter-01.css';

export default function ElectronicEraPage() {
  return (
    <div className="ch01-p3-wrapper">
      {/* HEADER */}
      <header className="ch01-header">
        <div className="ch01-container ch01-header-inner">
          <a className="ch01-logo" data-path="exhibition-home" href="#">
            <span className="ch01-logo-icon">◀◀</span>REWIND
          </a>
          <div className="ch01-nav-group">
            <nav className="ch01-nav">
              <a className="ch01-nav-link" data-path="exhibition-home" href="#">HOME</a>
              <span className="ch01-dot">·</span>
              <a aria-current="page" className="ch01-nav-link active" data-path="curatorial-journey" href="#">JOURNEY</a>
              <span className="ch01-dot">·</span>
              <a className="ch01-nav-link" data-path="chapter-index" href="#">CHAPTERS</a>
              <span className="ch01-dot">·</span>
              <a className="ch01-nav-link" data-path="archive-sources" href="#">SOURCES</a>
            </nav>
            <div className="ch01-lang-switch">
              <span className="ch01-dot">·</span>
              <button className="ch01-lang-btn active" type="button">EN</button>
              <span className="ch01-dot">/</span>
              <button className="ch01-lang-btn" type="button">AR</button>
            </div>
          </div>
        </div>
      </header>

      {/* MAIN CONTENT */}
      <main className="ch01-main">
        {/* COMPACT CHAPTER STATUS STRIP */}
        <div className="ch01-status-strip">
          <div className="ch01-status-left">
            <span className="ch01-status-dot"></span>
            <span className="ch01-status-title">CH 01 — THE ORIGIN / PAGE 03 OF 15</span>
          </div>
          <div className="ch01-status-right">
            <span>ACCESSION CODE: 1946.ENIAC.03</span>
            <span>SYSTEM: THERMIONIC VALVE ARRAYS</span>
            <span>CURATORIAL PROTOCOL: ACTIVE</span>
          </div>
        </div>

        {/* SCENE A — DARK HERO */}
        <section className="ch01-hero">
          <div
            className="ch01-hero-bg"
            style={{
              backgroundImage:
                "url('https://lh3.googleusercontent.com/aida-public/AB6AXuBW54eVRC48RwRp9bwZSSLJtvR-VXOOZo9_iYFmpylCWM1C54XMf5zU470AggibPrMf34306NGxG7u5kUdD_NMO_aD24CsvlN7ACXJ5f9-RTNm8kI2dUIJ8O_pmzaT4zFAUH9JoDhCVwVh7pBzzxVI_kiTigKl1vQPxaoqZRUyV8jGjTHcziSMC2yUiQyQRwxtTOfwvf7mwAMIl-PmuCXz67ufWs6qdIHzJyQj4rA')",
            }}
          ></div>
          <div className="ch01-hero-scrim-v"></div>
          <div className="ch01-hero-scrim-h"></div>

          <div className="ch01-container ch01-hero-content">
            <div className="ch01-room-badge">
              <span className="ch01-badge-dot"></span>
              <span className="ch01-badge-text">ROOM 03 — THE FIRST ELECTRONIC COMPUTERS — 1941–1946</span>
            </div>

            <h1 className="ch01-hero-title">
              WHEN MACHINES
              <br />
              <span>BECAME ELECTRONIC.</span>
            </h1>

            <div className="ch01-hero-grid">
              <div className="ch01-hero-lead-col">
                <p className="ch01-hero-lead">
                  Gears and relays were slow. In the 1940s, engineers began calculating with electronics — using
                  thousands of vacuum tubes to switch electrical currents at speeds mechanical levers could never
                  match.
                </p>
              </div>
              <div className="ch01-hero-meta-col">
                <span>PENN ENGINEERING / BALLISTIC RESEARCH LAB</span>
                <span>CYCLE TIME: 200 MICROSECONDS PER 10-DIGIT MULTIPLICATION</span>
                <span>TOTAL MASS: 30 SHORT TONS (60,000 LBS)</span>
              </div>
            </div>
          </div>
        </section>

        {/* SCENE B — SCALE COMPARISON */}
        <section className="ch01-scale-section">
          <div className="ch01-container">
            <div className="ch01-scale-header">
              <div className="ch01-scale-title-col">
                <div className="ch01-spec-label">[ ARCHIVAL SPECIMEN SPECIFICATION // SCALE MODEL ]</div>
                <h2 className="ch01-section-h2">A computer you could walk inside.</h2>
              </div>
              <div className="ch01-scale-desc-col">
                <p className="ch01-body-text">
                  Unlike contemporary microchips smaller than a fingernail, electronic computation was born as
                  architecture: a labyrinth of 40 U-shaped panels enclosing a cavernous operational room.
                </p>
              </div>
            </div>

            {/* Technical SVG Diagram */}
            <div className="ch01-diagram-box">
              <div className="ch01-diagram-header">
                <span className="ch01-diagram-title">SCALE ELEVATION: ENIAC SYSTEM ARRAY vs. HUMAN OPERATOR</span>
                <span className="ch01-diagram-ratio">RATIO 1:25 METRIC PROJECTION</span>
              </div>
              <div className="ch01-svg-scroll">
                <svg className="ch01-svg" fill="none" viewBox="0 0 1000 320" xmlns="http://www.w3.org/2000/svg">
                  <line stroke="#74777c" strokeDasharray="6 4" strokeWidth="2" x1="40" x2="960" y1="280" y2="280" />
                  <text fill="#74777c" fontFamily="Space Mono, monospace" fontSize="10" x="965" y="284">
                    GROUND LEVEL (0.00m)
                  </text>

                  {/* Human Silhouette at 1.7m */}
                  <g transform="translate(140, 138)">
                    <circle cx="20" cy="14" fill="#200200" r="10" />
                    <path d="M12 28 C12 24, 28 24, 28 28 L32 75 L26 75 L24 142 L16 142 L14 75 L8 75 Z" fill="#200200" />
                    <path d="M10 32 L2 72 L6 74 L14 36 Z" fill="#200200" />
                    <path d="M30 32 L38 72 L34 74 L26 36 Z" fill="#200200" />
                    <line stroke="#200200" strokeWidth="1.5" x1="-15" x2="-15" y1="0" y2="142" />
                    <line stroke="#200200" strokeWidth="1.5" x1="-20" x2="-10" y1="0" y2="0" />
                    <line stroke="#200200" strokeWidth="1.5" x1="-20" x2="-10" y1="142" y2="142" />
                    <text fill="#200200" fontFamily="Space Mono, monospace" fontSize="11" fontWeight="bold" x="-70" y="74">
                      1.70 m
                    </text>
                    <text fill="#44474c" fontFamily="Space Mono, monospace" fontSize="10" x="0" y="160">
                      OPERATOR
                    </text>
                  </g>

                  {/* ENIAC Panels */}
                  <g transform="translate(260, 80)">
                    <line stroke="#0954cb" strokeWidth="1.5" x1="-20" x2="-20" y1="0" y2="200" />
                    <line stroke="#0954cb" strokeWidth="1.5" x1="-25" x2="-15" y1="0" y2="0" />
                    <line stroke="#0954cb" strokeWidth="1.5" x1="-25" x2="-15" y1="200" y2="200" />
                    <text fill="#0954cb" fontFamily="Space Mono, monospace" fontSize="11" fontWeight="bold" x="-75" y="104">
                      2.40 m
                    </text>

                    {/* Unit 1 */}
                    <rect fill="#efeeeb" height="200" rx="2" width="130" x="0" y="0" />
                    <rect fill="#ffffff" height="40" width="114" x="8" y="10" />
                    <circle cx="20" cy="30" fill="#ba1a1a" r="3" />
                    <circle cx="32" cy="30" fill="#ba1a1a" r="3" />
                    <circle cx="44" cy="30" fill="#ba1a1a" r="3" />
                    <circle cx="56" cy="30" fill="#ba1a1a" r="3" />
                    <circle cx="68" cy="30" fill="#ba1a1a" r="3" />
                    <circle cx="80" cy="30" fill="#ba1a1a" r="3" />
                    <circle cx="92" cy="30" fill="#ba1a1a" r="3" />
                    <circle cx="104" cy="30" fill="#ba1a1a" r="3" />
                    <rect fill="#e3e2df" height="60" width="114" x="8" y="60" />
                    <line stroke="#74777c" strokeDasharray="2 2" strokeWidth="1" x1="16" x2="114" y1="75" y2="75" />
                    <line stroke="#74777c" strokeDasharray="2 2" strokeWidth="1" x1="16" x2="114" y1="90" y2="90" />
                    <line stroke="#74777c" strokeDasharray="2 2" strokeWidth="1" x1="16" x2="114" y1="105" y2="105" />
                    <rect fill="#faf9f6" height="60" width="114" x="8" y="130" />
                    <line stroke="#74777c" strokeWidth="2" x1="18" x2="18" y1="145" y2="180" />
                    <line stroke="#74777c" strokeWidth="2" x1="32" x2="32" y1="145" y2="180" />
                    <line stroke="#74777c" strokeWidth="2" x1="46" x2="46" y1="145" y2="180" />
                    <line stroke="#74777c" strokeWidth="2" x1="60" x2="60" y1="145" y2="180" />

                    {/* Unit 2 */}
                    <rect fill="#efeeeb" height="200" rx="2" width="130" x="145" y="0" />
                    <rect fill="#ffffff" height="40" width="114" x="153" y="10" />
                    <circle cx="165" cy="30" fill="#ba1a1a" r="3" />
                    <circle cx="177" cy="30" fill="#ba1a1a" r="3" />
                    <circle cx="189" cy="30" fill="#ba1a1a" r="3" />
                    <circle cx="201" cy="30" fill="#ba1a1a" r="3" />
                    <circle cx="213" cy="30" fill="#ba1a1a" r="3" />
                    <circle cx="225" cy="30" fill="#ba1a1a" r="3" />
                    <path d="M122 80 C 140 120, 140 160, 153 90" fill="none" stroke="#0954cb" strokeWidth="2" />
                    <path d="M122 100 C 135 140, 145 130, 153 110" fill="none" stroke="#480a00" strokeWidth="2" />
                    <rect fill="#e3e2df" height="60" width="114" x="153" y="60" />
                    <rect fill="#faf9f6" height="60" width="114" x="153" y="130" />

                    {/* Unit 3 */}
                    <rect fill="#efeeeb" height="200" rx="2" width="130" x="290" y="0" />
                    <rect fill="#ffffff" height="40" width="114" x="298" y="10" />
                    <circle cx="310" cy="30" fill="#ba1a1a" r="3" />
                    <circle cx="322" cy="30" fill="#ba1a1a" r="3" />
                    <circle cx="334" cy="30" fill="#ba1a1a" r="3" />
                    <rect fill="#e3e2df" height="60" width="114" x="298" y="60" />
                    <rect fill="#faf9f6" height="60" width="114" x="298" y="130" />

                    {/* Unit 4 */}
                    <rect fill="#efeeeb" height="200" rx="2" width="130" x="435" y="0" />
                    <rect fill="#ffffff" height="40" width="114" x="443" y="10" />
                    <rect fill="#e3e2df" height="60" width="114" x="443" y="60" />
                    <rect fill="#faf9f6" height="60" width="114" x="443" y="130" />

                    {/* Footprint Line */}
                    <line stroke="#74777c" strokeWidth="1.5" x1="0" x2="565" y1="215" y2="215" />
                    <line stroke="#74777c" strokeWidth="1.5" x1="0" x2="0" y1="210" y2="220" />
                    <line stroke="#74777c" strokeWidth="1.5" x1="565" x2="565" y1="210" y2="220" />
                    <text fill="#74777c" fontFamily="Space Mono, monospace" fontSize="11" x="220" y="235">
                      PANEL FRONTAGE: 30.5 METERS TOTAL SPAN
                    </text>
                  </g>
                </svg>
              </div>
            </div>

            {/* Three Architectural Facts */}
            <div className="ch01-facts-grid">
              <div className="ch01-fact-card">
                <span className="ch01-fact-tag">01 / ELECTRONIC THERMIONICS</span>
                <div className="ch01-fact-num">≈17,500</div>
                <div className="ch01-fact-sub">VACUUM TUBES</div>
                <p className="ch01-fact-desc">
                  Tubes burned out every two days during peak calculations. Locating a defective valve in a maze of
                  nearly eighteen thousand glowing glass envelopes was an art form in itself.
                </p>
              </div>

              <div className="ch01-fact-card offset-1">
                <span className="ch01-fact-tag">02 / STRUCTURAL DEADWEIGHT</span>
                <div className="ch01-fact-num">≈27 TONNES</div>
                <div className="ch01-fact-sub">AGGREGATE MASS</div>
                <p className="ch01-fact-desc">
                  Constructed with heavy steel frames, copper buss bars, and specialized air blowers. Drawing 150 kW
                  of electrical power, it famously dimmed streetlights in Philadelphia when fired.
                </p>
              </div>

              <div className="ch01-fact-card offset-2">
                <span className="ch01-fact-tag">03 / PHYSICAL FOOTPRINT</span>
                <div className="ch01-fact-num">≈167 m²</div>
                <div className="ch01-fact-sub">OF FLOOR SPACE</div>
                <p className="ch01-fact-desc">
                  Programming meant walking: plugging hundreds of heavy trunk cables and setting thousands of
                  multiposition rotary switches over multiple grueling days for a single execution pass.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* SCENE C — EXHIBIT WALL */}
        <section className="ch01-exhibit-section">
          <div className="ch01-container">
            <div className="ch01-exhibit-banner">
              <div>
                <span className="ch01-exhibit-tag">GALLERY WALL // ARTIFACT DISPLAY</span>
                <h2 className="ch01-exhibit-h2">Three Milestones of the Electronic Shift</h2>
              </div>
              <div className="ch01-exhibit-date">CHRONOLOGICAL ACCESSION: 1941 — 1945</div>
            </div>

            <div className="ch01-artifacts-grid">
              {/* Artifact 01: Zuse Z3 */}
              <div className="ch01-artifact-card">
                <div className="ch01-artifact-img-wrap h-280">
                  <img
                    alt="Zuse Z3"
                    className="ch01-artifact-img"
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuCI7o670QaVcw98ZE5I74EwpN8eamzxe8mTpaxCnhscXkJOYa1GY6GmLhYNpHrzxfXRJap8z_zodWIuaq6uvNeNx9Fn4VGzjXnNjuUoYv3fNlAzWremtf7JgNpuoDoqLkwbUUrZN4leL3bu8fkzGg1cWp5DWII_v3iT1zU369WI7eWICOdcsvMvGsmZ2dmU7PimnZyh8_JSZqhWyUTJLAF10uWZEFhQE31NGz3maA"
                  />
                  <div className="ch01-acc-badge">ACC. 1941.Z3</div>
                </div>
                <div className="ch01-artifact-body">
                  <h3 className="ch01-artifact-title">Zuse Z3</h3>
                  <span className="ch01-artifact-loc tertiary">BERLIN, GERMANY — 1941</span>
                  <p className="ch01-artifact-desc">
                    Konrad Zuse’s programmable machine, built with electromechanical relays. While binary and
                    tape-driven, its mechanical contacts restricted switching speeds to mere fractions of a second.
                  </p>
                </div>
              </div>

              {/* Artifact 02: Colossus */}
              <div className="ch01-artifact-card colossus-offset">
                <div className="ch01-artifact-img-wrap h-360">
                  <img
                    alt="Colossus"
                    className="ch01-artifact-img"
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuBmRM8hKMty48ZWfHgxL3BxyR2mYtTxtP79knKYYmy15N0lhsXjpTud1HWJfBBSbIbUtWULHL5q8VSf9bPGycf93cubeNcCnEKHRc7rqUaq_4ewo4qHCqgk__J94F5ks7t2NqiGLp8bKHc-KYlYzW5cQZAetq_88bcCPdqUcQq8se3zjAnnov0DwfHXQsyv0GqsKPUSYlcMXd44rgNX9vn6q79jv2dn6SIKW86GNQ"
                  />
                  <div className="ch01-acc-badge">ACC. 1944.COLOSSUS</div>
                </div>
                <div className="ch01-artifact-body">
                  <h3 className="ch01-artifact-title">Colossus</h3>
                  <span className="ch01-artifact-loc secondary">BLETCHLEY PARK, UK — 1944</span>
                  <p className="ch01-artifact-desc">
                    Built at Bletchley Park by Tommy Flowers to help break encrypted German Lorenz teleprinter
                    messages. Electronic, blazing fast, but designed purposefully for one cryptographic task.
                  </p>
                </div>
              </div>

              {/* Artifact 03: ENIAC */}
              <div className="ch01-artifact-card eniac-offset">
                <div className="ch01-artifact-img-wrap h-420">
                  <img
                    alt="ENIAC"
                    className="ch01-artifact-img"
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuBO80VDOS7-3Ui3y-fLXtoLQ5hWctgH-T4CSBPYDOpqtsRVkpuYdN8e7S9HzgG35lrykCQuWHnbPUWT5G42RDSFgh3I50w41u6u9fcV9KrAbAKdFP4oh2PDMuM5NCLj_X-box_ZFAIWd2gacZTiN4_apHqb1LSLk_d_mo4nu2mrdsYfDZxmpqc0ZL2-oZYQszLE61qYwjw-DA0hCnewh-Wad2uEd3Dytz9YzVdF0g"
                  />
                  <div className="ch01-acc-badge">ACC. 1945.ENIAC</div>
                </div>
                <div className="ch01-artifact-body">
                  <h3 className="ch01-artifact-title">ENIAC</h3>
                  <span className="ch01-artifact-loc tertiary">PHILADELPHIA, USA — 1945</span>
                  <p className="ch01-artifact-desc">
                    General-purpose and fully electronic. Programmed manually by Kathleen McNulty, Jean Jennings,
                    Betty Snyder, Marlyn Wescoff, Frances Bilas, and Ruth Lichterman — who translated differential
                    calculus into physical electrical topologies.
                  </p>
                  <div className="ch01-artifact-cap">OPERATIONAL CAPACITY: 5,000 ADDITIONS / SEC</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CLOSING EXHIBITION SUMMARY */}
        <section className="ch01-closing-section">
          <div className="ch01-container ch01-closing-inner">
            <span className="ch01-closing-tag">EPOCH TRANSITION // CH. 01 CONCLUSION</span>
            <h3 className="ch01-closing-quote">
              “Computers had become electronic. The next revolution would change their size forever.”
            </h3>
            <a className="ch01-cta-btn" data-path="chapter-02" href="#">
              <span>ENTER THE HARDWARE REVOLUTION</span>
              <span className="ch01-cta-arrow">→</span>
            </a>
          </div>
        </section>

        {/* CURATORIAL PAGINATION FOOTER STRIP */}
        <nav className="ch01-pagination">
          <div className="ch01-container ch01-pagination-inner">
            <a className="ch01-page-link-prev" data-path="chapter-01-page-02" href="#">
              <span>←</span>
              <span>PREVIOUS 02 // BEFORE THE COMPUTER</span>
            </a>
            <div className="ch01-dots">
              <span className="ch01-p-dot"></span>
              <span className="ch01-p-dot"></span>
              <span className="ch01-p-dot active"></span>
              <span className="ch01-p-dot"></span>
              <span className="ch01-p-dot"></span>
            </div>
            <a className="ch01-page-link-next" data-path="chapter-01-page-04" href="#">
              <span>NEXT → 04 // SMALLER. FASTER. EVERYWHERE.</span>
            </a>
          </div>
        </nav>
      </main>

      {/* FOOTER */}
      <footer className="ch01-footer">
        <div className="ch01-container ch01-footer-inner">
          <div className="ch01-footer-left">
            <span className="ch01-footer-brand">REWIND ARCHIVE</span>
            <span className="ch01-footer-sub">NATIONAL COMPUTATIONAL REPOSITORY // DEPT. OF ARTIFACTS</span>
          </div>
          <div className="ch01-footer-right">
            <span>1837 — PRESENT</span>
            <span>REGISTRY VOL. IV</span>
            <span>TERMS &amp; ACCESSION PROTOCOL</span>
          </div>
        </div>
      </footer>
    </div>
  );
}