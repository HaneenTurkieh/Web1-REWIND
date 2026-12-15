import { useEffect, useRef, useState } from "react";
import { Link } from "react-router";
import "../../styles/RewindHome.css";
import { ROUTES, CHAPTER_START } from "../../routes.js";

const NAV = [
  { label: "HOME", to: ROUTES.home },
  { label: "JOURNEY", to: ROUTES.home },
  { label: "CHAPTERS", to: ROUTES.home },
  { label: "SOURCES", to: ROUTES.home },
];

// colour of the small bold caption under each hero figure
const FIG_COLORS = ["c-tertiary", "c-secondary", "c-primary"];

/**
 * RewindHome - page 01 of the journey (Chapter 01) and the journey map.
 * Its figures and chapter cards come from the mock API (artifacts/1).
 */
export default function RewindHome() {
  const [lang, setLang] = useState("EN");
  const [page, setPage] = useState({});
  const [error, setError] = useState("");
  const journeyRef = useRef(null);

  // get the data of this page from the mock API
  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch(
          "https://6b074b9758419b87a4381ec0.mockapi.io/api/v1/artifacts/1"
        );
        if (!response.ok) throw new Error("API error: " + response.status);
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
  const figures = items.filter((i) => i.type === "hero-figure");
  const cards = items.filter((i) => i.type === "chapter-card");

  // cards[0] is Chapter 01 ... cards[4] is Chapter 05
  const [ch1, ch2, ch3, ch4, ch5] = cards;

  const scrollToJourney = (e) => {
    e.preventDefault();
    journeyRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="rw" dir={lang === "AR" ? "rtl" : "ltr"}>
      {/* ================= HEADER ================= */}
      <header className="rw-header">
        <div className="rw-header__inner">
          <Link className="rw-logo" to={ROUTES.home}>
            <span>◀◀</span>REWIND
          </Link>

          <div className="rw-header__right">
            <nav className="rw-nav mono-label">
              {NAV.map((item, i) => (
                <span key={item.label} style={{ display: "contents" }}>
                  {i > 0 && <span className="dot mono-cap">·</span>}
                  <Link
                    to={item.to}
                    className={item.label === "HOME" ? "is-active" : ""}
                    aria-current={item.label === "HOME" ? "page" : undefined}
                  >
                    {item.label}
                  </Link>
                </span>
              ))}
            </nav>

            <div className="rw-lang mono-label">
              <button
                type="button"
                className={lang === "EN" ? "is-active" : ""}
                onClick={() => setLang("EN")}
              >
                EN
              </button>
              <span className="sep">/</span>
              <button
                type="button"
                className={lang === "AR" ? "is-active" : ""}
                onClick={() => setLang("AR")}
              >
                AR
              </button>
            </div>
          </div>
        </div>
      </header>

      <main className="rw-main">
        {error && <p role="alert">{error}</p>}
        {/* ================= SCENE A: HERO ================= */}
        <section className="rw-hero">
          <div className="rw-hero__scrim" />
          <div className="container rw-hero__inner">
            <div className="rw-hero__top">
              <div className="rw-hero__left">
                <div className="rw-eyebrow mono-label upper">
                  <i />
                  <span>NATIONAL COMPUTATIONAL REPOSITORY // GALLERY 00</span>
                </div>
                <p className="rw-kicker mono-cap">
                  AN INTERACTIVE JOURNEY THROUGH THE EVOLUTION OF COMPUTING
                </p>
                <h1 className="rw-h1">
                  From Machines That Calculate
                  <br />
                  to Machines That Learn.
                </h1>
                <p className="rw-lead">
                  Explore the physical artifacts, intellectual leaps, and human
                  architectures that catalyzed our digital epoch—from hand-turned
                  brass gearwheels to distributed neural substrates.
                </p>
                <div className="rw-cta-row">
                  <a
                    className="rw-btn ui-action"
                    href="#journey-route"
                    onClick={scrollToJourney}
                  >
                    START THE JOURNEY ↓
                  </a>
                  <span className="rw-outline-text mono-cap">
                    EST. RUNTIME: 45 MIN EXHIBIT
                  </span>
                </div>
              </div>

              {/* Accession pass */}
              <div className="rw-hero__right">
                <div className="rw-pass">
                  <div className="rw-pass__notch rw-pass__notch--top" />
                  <div className="rw-pass__notch rw-pass__notch--bottom" />
                  <div className="rw-pass__row mono-cap">
                    <span>ACCESSION PASS</span>
                    <span className="ver">VOL. IV / 2025</span>
                  </div>
                  <div className="rw-pass__body">
                    <span className="rw-pass__title">ENTRANCE — GALLERY 00</span>
                    <span className="mono-label muted">EPOCH: 1642 → NOW</span>
                    <span className="rw-pass__coord">
                      LAT. 51.4975° N / LON. 0.1748° W
                    </span>
                  </div>
                  <div className="rw-pass__foot">
                    <span>STATUS: UNRESTRICTED ARCHIVE</span>
                    <b>TIER 01 ENTRY</b>
                  </div>
                </div>
              </div>
            </div>

            {/* Giant wordmark + artifacts */}
            <div className="rw-wordmark">
              {figures.map((figure, i) => (
                <figure
                  key={figure.title}
                  className={`rw-fig rw-fig--${i + 1}`}
                  style={{ margin: 0 }}
                >
                  <img src={figure.image} alt={figure.description} />
                  <div className="cap">
                    <span>{figure.title}</span>
                    <b className={FIG_COLORS[i]}>{figure.input}</b>
                  </div>
                </figure>
              ))}

              <div className="rw-wordmark__letters" aria-label="REWIND">
                <span>R</span>
                <span>E</span>
                <span>W</span>
                <span>I</span>
                <span>N</span>
                <span>D</span>
              </div>
            </div>
          </div>
        </section>

        {/* ================= SCENE B: JOURNEY MAP ================= */}
        <section className="rw-journey" id="journey-route" ref={journeyRef}>
          <div className="container">
            <div className="rw-journey__head">
              <div>
                <span className="rw-journey__eyebrow mono-cap">
                  EXHIBITION NAVIGATION FLOORPLAN
                </span>
                <h2 className="rw-h2">
                  FIVE CHAPTERS.
                  <br />
                  ONE EVOLVING STORY.
                </h2>
              </div>
              <div className="rw-journey__aside">
                <p className="mono-label">
                  Choose a room below, or traverse the historic route
                  sequentially from the first mechanical seed.
                </p>
                <div className="count mono-cap">● 5 PRIMARY PAVILIONS ACTIVATED</div>
              </div>
            </div>

            <div className="rw-map">
              {/* S-curve route */}
              <div className="rw-map__svg" aria-hidden="true">
                <svg fill="none" preserveAspectRatio="none" viewBox="0 0 1280 1850">
                  <defs>
                    <linearGradient
                      id="neural-gradient"
                      gradientUnits="userSpaceOnUse"
                      x1="320"
                      y1="1480"
                      x2="640"
                      y2="1760"
                    >
                      <stop stopColor="#ed5833" />
                      <stop offset="1" stopColor="#ffb4a2" />
                    </linearGradient>
                  </defs>

                  {/* Segment 1 */}
                  <path d="M 320 180 C 320 280, 960 220, 960 480" stroke="#74777c" strokeDasharray="4 3" strokeLinecap="round" strokeWidth="2.5" />
                  <circle cx="320" cy="180" r="6" fill="#200200" />
                  <circle cx="640" cy="270" r="14" stroke="#74777c" strokeDasharray="2 2" strokeWidth="1.5" />
                  <circle cx="640" cy="270" r="4" fill="#74777c" />

                  {/* Segment 2 */}
                  <path d="M 960 480 L 960 620 L 780 750 L 320 750 L 320 860" stroke="#0954cb" strokeLinejoin="round" strokeWidth="3" />
                  <circle cx="960" cy="620" r="5" fill="#ed5833" />
                  <circle cx="780" cy="750" r="5" fill="#ed5833" />
                  <circle cx="320" cy="750" r="5" fill="#ed5833" />

                  {/* Segment 3 */}
                  <path d="M 320 860 L 320 1100 L 960 1100 L 960 1220" stroke="#366ee5" strokeLinecap="square" strokeWidth="2" />
                  <rect x="316" y="856" width="8" height="8" fill="#172330" />
                  <rect x="956" y="1096" width="8" height="8" fill="#172330" />

                  {/* Segment 4 */}
                  <path d="M 960 1220 C 960 1340, 320 1340, 320 1480" stroke="#ed5833" strokeDasharray="6 4" strokeWidth="2.5" />
                  <path d="M 940 1230 C 800 1300, 480 1360, 340 1470" stroke="#366ee5" strokeOpacity="0.4" strokeWidth="1.5" />

                  {/* Segment 5 */}
                  <path d="M 320 1480 C 320 1620, 640 1700, 640 1760" stroke="url(#neural-gradient)" strokeLinecap="round" strokeWidth="3.5" />
                  <circle cx="640" cy="1790" r="16" stroke="#ed5833" strokeDasharray="4 2" strokeWidth="2.5" />
                  <text x="640" y="1794" textAnchor="middle" fill="#200200" fontFamily="Space Mono" fontSize="10" fontWeight="bold">
                    06 — ?
                  </text>
                </svg>
              </div>

              <div className="rw-map__stops">
                {/* 01 */}
                <div className="rw-row rw-row--1">
                  <Link className="rw-card rw-card--white" to={CHAPTER_START["chapter-01"]}>
                    <div className="rw-card__top mono-cap">
                      <span className="rw-card__tag"><i /> {ch1?.input}</span>
                      <span>{ch1?.year}</span>
                    </div>
                    <div className="rw-card__grid">
                      <div className="rw-card__img">
                        <img src={ch1?.image} alt="Mechanical cog calculator" />
                      </div>
                      <div className="rw-card__text">
                        <div>
                          <h3 className="rw-card__title">{ch1?.title}</h3>
                          <p className="rw-card__desc">{ch1?.description}</p>
                        </div>
                        <div className="rw-card__foot">
                          <span className="rw-card__count c-tertiary">{ch1?.process}</span>
                          <span className="rw-card__go ui-action">ENTER →</span>
                        </div>
                      </div>
                    </div>
                  </Link>
                </div>

                {/* 02 */}
                <div className="rw-row rw-row--2">
                  <div className="rw-active">
                    <div className="rw-active__chip">
                      <i />
                      <span>ACTIVE SPOTLIGHT: INTEL 4004 (1971)</span>
                    </div>
                    <Link className="rw-card rw-card--dark" to={CHAPTER_START["chapter-02"]}>
                      <div className="rw-card__top mono-cap">
                        <span className="rw-card__tag"><i /> {ch2?.input}</span>
                        <span>{ch2?.year}</span>
                      </div>
                      <div className="rw-card__grid">
                        <div className="rw-card__img">
                          <img src={ch2?.image} alt="First transistor specimen" />
                        </div>
                        <div className="rw-card__text">
                          <div>
                            <h3 className="rw-card__title">{ch2?.title}</h3>
                            <p className="rw-card__desc">{ch2?.description}</p>
                          </div>
                          <div className="rw-card__foot">
                            <span className="rw-card__count">{ch2?.process}</span>
                            <span className="rw-card__go ui-action">ENTER NOW →</span>
                          </div>
                        </div>
                      </div>
                    </Link>
                  </div>
                </div>

                {/* 03 */}
                <div className="rw-row rw-row--3">
                  <Link className="rw-card rw-card--grey" to={CHAPTER_START["chapter-03"]}>
                    <div className="rw-card__top mono-cap">
                      <span className="rw-card__tag"><i /> {ch3?.input}</span>
                      <span>{ch3?.year}</span>
                    </div>
                    <div className="rw-card__grid">
                      <div className="rw-card__img">
                        <img src={ch3?.image} alt="Early programming code sheets and punch cards" />
                      </div>
                      <div className="rw-card__text">
                        <div>
                          <h3 className="rw-card__title">{ch3?.title}</h3>
                          <p className="rw-card__desc">{ch3?.description}</p>
                        </div>
                        <div className="rw-card__foot">
                          <span className="rw-card__count">{ch3?.process}</span>
                          <span className="rw-card__go ui-action">ENTER →</span>
                        </div>
                      </div>
                    </div>
                  </Link>
                </div>

                {/* 04 */}
                <div className="rw-row rw-row--4">
                  <Link className="rw-browser" to={CHAPTER_START["chapter-04"]}>
                    <div className="rw-browser__bar">
                      <div className="rw-browser__dots"><i /><i /><i /></div>
                      <span className="rw-browser__url">
                        http://info.cern.ch/hypertext/WWW/TheProject.html
                      </span>
                      <span className="rw-browser__ch">{ch4?.input}</span>
                    </div>
                    <div className="rw-browser__body">
                      <div className="rw-card__grid">
                        <div className="rw-card__img">
                          <img src={ch4?.image} alt="First World Wide Web browser at CERN" />
                        </div>
                        <div className="rw-card__text">
                          <div>
                            <span className="rw-browser__era">{ch4?.year}</span>
                            <h3 className="rw-card__title">{ch4?.title}</h3>
                            <p className="rw-card__desc">{ch4?.description}</p>
                          </div>
                          <div className="rw-card__foot">
                            <span className="rw-card__count c-secondary">{ch4?.process}</span>
                            <span className="rw-card__go ui-action">ENTER →</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </Link>
                </div>

                {/* 05 */}
                <div className="rw-row rw-row--5">
                  <Link className="rw-card rw-card--glow" to={CHAPTER_START["chapter-05"]}>
                    <div className="glow" />
                    <div className="inner">
                      <div className="rw-card__top mono-cap">
                        <span className="rw-card__tag"><i /> {ch5?.input}</span>
                        <span>{ch5?.year}</span>
                      </div>
                      <div className="rw-card__grid">
                        <div className="rw-card__img">
                          <img src={ch5?.image} alt="Alan Turing 1950 paper Mind journal" />
                        </div>
                        <div className="rw-card__text">
                          <div>
                            <h3 className="rw-card__title">{ch5?.title}</h3>
                            <p className="rw-card__desc">{ch5?.description}</p>
                          </div>
                          <div className="rw-card__foot">
                            <span className="rw-card__count">{ch5?.process}</span>
                            <span className="rw-card__go ui-action">ENTER GALLERY →</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </Link>
                </div>
              </div>

              {/* Legend */}
              <div className="rw-legend mono-cap">
                <div className="rw-legend__group">
                  <b className="c-primary">CARTOGRAPHY PROTOCOL:</b>
                  <span>FLOORPLAN SCHEMATIC V4.2</span>
                </div>
                <div className="rw-legend__items">
                  <div className="rw-legend__group"><span className="swatch sw-dash" /><span>MECHANICAL COUPLING</span></div>
                  <div className="rw-legend__group"><span className="swatch sw-solid" /><span>SILICON TRACEWAY</span></div>
                  <div className="rw-legend__group"><span className="swatch sw-dot" /><span>PACKET DISTRIBUTION</span></div>
                  <div className="rw-legend__group"><span className="swatch sw-grad" /><span>SYNAPTIC PROJECTION</span></div>
                </div>
                <b className="c-primary">ARCHIVE TOTAL: 104 OBJECTS</b>
              </div>
            </div>
          </div>
        </section>

        {/* ================= DISPATCH STRIP ================= */}
        <section className="rw-dispatch">
          <div className="container rw-dispatch__inner">
            <div className="rw-dispatch__left">
              <span className="muted mono-label">START OF TOUR</span>
              <span className="sep">///</span>
              <span className="rw-dispatch__lead">Ready to step into the past?</span>
            </div>
            <Link className="rw-btn rw-btn--next ui-action" to={ROUTES.ch1Page2}>
              <span>NEXT: 01 BEFORE THE COMPUTER</span>
              <span>→</span>
            </Link>
          </div>
        </section>
      </main>

      {/* ================= FOOTER ================= */}
      <footer className="rw-footer">
        <div className="container rw-footer__inner">
          <div className="rw-footer__brand">
            <b>REWIND ARCHIVE</b>
            <span className="mono-cap muted">
              NATIONAL COMPUTATIONAL REPOSITORY // DEPT. OF ARTIFACTS
            </span>
          </div>
          <div className="rw-footer__links mono-cap">
            <span>1837 — PRESENT</span>
            <span>REGISTRY VOL. IV</span>
            <span>TERMS &amp; ACCESSION PROTOCOL</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
