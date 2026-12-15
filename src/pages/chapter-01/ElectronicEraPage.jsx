import { useEffect, useState } from 'react';
import { Link } from 'react-router';
import '../../styles/chapter-01.css';
import { ROUTES } from '../../routes.js';

// css class for each fact card and artifact card (keeps the staggered layout)
const FACT_OFFSETS = ['', 'offset-1', 'offset-2'];
const ARTIFACT_LAYOUT = [
  { card: '', img: 'h-280', loc: 'tertiary' },
  { card: 'colossus-offset', img: 'h-360', loc: 'secondary' },
  { card: 'eniac-offset', img: 'h-420', loc: 'tertiary' },
];

export default function ElectronicEraPage() {
  const [page, setPage] = useState({});
  const [error, setError] = useState('');

  // get the data of this page from the mock API
  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch(
          'https://6b074b9758419b87a4381ec0.mockapi.io/api/v1/artifacts/3'
        );
        if (!response.ok) throw new Error('API error: ' + response.status);
        const data = await response.json();
        setPage(data);
      } catch (err) {
        setError(err.message);
      }
    };

    fetchData();
  }, []);

  // the list of records of this page (empty until the data arrives)
  const items = page.records || [];
  const hero = items.find((i) => i.type === 'hero');
  const facts = items.filter((i) => i.type === 'fact');
  const artifacts = items.filter((i) => i.type === 'artifact');

  return (
    <div className="ch01-p3-wrapper">
      {/* HEADER */}
      <header className="ch01-header">
        <div className="ch01-container ch01-header-inner">
          <Link className="ch01-logo" to={ROUTES.home}>
            <span className="ch01-logo-icon">◀◀</span>REWIND
          </Link>
          <div className="ch01-nav-group">
            <nav className="ch01-nav">
              <Link className="ch01-nav-link" to={ROUTES.home}>HOME</Link>
              <span className="ch01-dot">·</span>
              <Link aria-current="page" className="ch01-nav-link active" to={ROUTES.home}>JOURNEY</Link>
              <span className="ch01-dot">·</span>
              <Link className="ch01-nav-link" to={ROUTES.home}>CHAPTERS</Link>
              <span className="ch01-dot">·</span>
              <Link className="ch01-nav-link" to={ROUTES.home}>SOURCES</Link>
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
        {error && <p role="alert">{error}</p>}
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
            style={{ backgroundImage: hero ? `url('${hero.image}')` : undefined }}
          ></div>
          <div className="ch01-hero-scrim-v"></div>
          <div className="ch01-hero-scrim-h"></div>

          <div className="ch01-container ch01-hero-content">
            <div className="ch01-room-badge">
              <span className="ch01-badge-dot"></span>
              <span className="ch01-badge-text">ROOM 03 — THE FIRST ELECTRONIC COMPUTERS — {hero?.year}</span>
            </div>

            <h1 className="ch01-hero-title">
              WHEN MACHINES
              <br />
              <span>BECAME ELECTRONIC.</span>
            </h1>

            <div className="ch01-hero-grid">
              <div className="ch01-hero-lead-col">
                <p className="ch01-hero-lead">{hero?.description}</p>
              </div>
              <div className="ch01-hero-meta-col">
                <span>{hero?.input}</span>
                <span>{hero?.process}</span>
                <span>{hero?.output}</span>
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
              {facts.map((fact, i) => (
                <div key={fact.title} className={`ch01-fact-card ${FACT_OFFSETS[i]}`}>
                  <span className="ch01-fact-tag">{fact.year}</span>
                  <div className="ch01-fact-num">{fact.input}</div>
                  <div className="ch01-fact-sub">{fact.title}</div>
                  <p className="ch01-fact-desc">{fact.description}</p>
                </div>
              ))}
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
              {artifacts.map((artifact, i) => (
                <div key={artifact.title} className={`ch01-artifact-card ${ARTIFACT_LAYOUT[i].card}`}>
                  <div className={`ch01-artifact-img-wrap ${ARTIFACT_LAYOUT[i].img}`}>
                    <img alt={artifact.title} className="ch01-artifact-img" src={artifact.image} />
                    <div className="ch01-acc-badge">{artifact.input}</div>
                  </div>
                  <div className="ch01-artifact-body">
                    <h3 className="ch01-artifact-title">{artifact.title}</h3>
                    <span className={`ch01-artifact-loc ${ARTIFACT_LAYOUT[i].loc}`}>{artifact.year}</span>
                    <p className="ch01-artifact-desc">{artifact.description}</p>
                    {artifact.process && <div className="ch01-artifact-cap">{artifact.process}</div>}
                  </div>
                </div>
              ))}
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
            <Link className="ch01-cta-btn" to={ROUTES.ch2Page1}>
              <span>ENTER THE HARDWARE REVOLUTION</span>
              <span className="ch01-cta-arrow">→</span>
            </Link>
          </div>
        </section>

        {/* CURATORIAL PAGINATION FOOTER STRIP */}
        <nav className="ch01-pagination">
          <div className="ch01-container ch01-pagination-inner">
            <Link className="ch01-page-link-prev" to={ROUTES.ch1Page2}>
              <span>←</span>
              <span>PREVIOUS 02 // BEFORE THE COMPUTER</span>
            </Link>
            <div className="ch01-dots">
              <span className="ch01-p-dot"></span>
              <span className="ch01-p-dot"></span>
              <span className="ch01-p-dot active"></span>
              <span className="ch01-p-dot"></span>
              <span className="ch01-p-dot"></span>
            </div>
            <Link className="ch01-page-link-next" to={ROUTES.ch2Page1}>
              <span>NEXT → 04 // SMALLER. FASTER. EVERYWHERE.</span>
            </Link>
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