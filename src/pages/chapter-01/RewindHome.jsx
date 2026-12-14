import { useRef, useState } from "react";
import "../../styles/RewindHome.css";
/* ---------- Image sources ---------- */
const IMG = {
  pascaline:
    "https://lh3.googleusercontent.com/aida-public/AB6AXuAmLAJie702a8BBdGI3jVtxQT7sPkIryflHgtBJiYclDrvBCJk5UgDy5eea-JzBSf3JC8mWRFTulBsgXRDYSOpeIkg7_tII4bsdhcPumjvno-mGC7VAZ1elmhfgmmOjuhAypF0P5XOJIQj0WBPaWrxkg_UjWt4Zs1Ikz4K1kkKS-Rup0qFYqht-zrBimZB1NWWQM1BgkcX94TL3zetfwu7f3JJ_jyYD4gGJxsC6cQ",
  punchCard:
    "https://lh3.googleusercontent.com/aida-public/AB6AXuBn0PIf_YvtkI83hyR5tX7_NJkAy8oxOVzDnMbAK3kyZ61PSsu0JGB1hGUcIpVOhrE3IhqD6G7yegzOM119gitvtH40p_mEdQkPbbGxwpMqf-Jx1pSEowFvuYwCBMK02Cu1HMk_pnQCWpcgJRwX_X4rHUWxtoa-RobSQLf2b2WYXCOA2tHTsDLCT1Eut4-iUw5IkIusDGsmfK2Lzq0Hmn1zTOfacmhnaQkkyj9pcA",
  eniac:
    "https://lh3.googleusercontent.com/aida-public/AB6AXuDqQ36E9ZET804qYuj0ieE3DikQb2ugMgfTvNuKiVpCFyD44S25GSXe0R2KRvL7hojLEInC8KPyu9wu7s9PyvcEJLwoTQ8vKvXaOcCFqtlSnE1W_MQVZrGBMPNo8d5brBbU5lVCJDuHt_2dgXG0oa1OWSQ6FT6qw6QKrx9c97_lYBKruvwSm94c-fhB4VvRC2oiTK4giYJL22HL-2yTc9mIdvOp9w-vTgEPfg2Liw",
  ch1:
    "https://lh3.googleusercontent.com/aida-public/AB6AXuACATDIAsA1jPUd106GfOFltoPS0xLwtcxOuiB9ElEuxY53995n-lb-6pESfpPpQh4ADvxPhsGoB8huP_DmJneCMs61Y3LEMPxcXCE3jZ8xriAfjAXSYxq4qcl5zXcAjef_VWYdCJC2_I0MoyUCcAXTBBcQUkCWINKuNtVdobQZooAacUh9FFVptyazK-TQJWkni_kD2ws5je3yCcYA-V9RQ0AcUnzllETrMjQRUA",
  ch2:
    "https://lh3.googleusercontent.com/aida-public/AB6AXuAOPQrmHXAh3X-TjEZ9ER06QXXDMa6Gv03l8HMuVcL3CdXnIQj2hqD8T7L4VqcwdcfvtkJQ4go7gqV6JanZCYMquJnHQWlp2W_-HlRU_76qX5cr0y8it_YSyW00ZFmnMqC_InflxrlDjEhfLp2o9jbfZlej7X2VBj8AZCDY1WqdRYiq7vat9IPadYBxls40SnDqMggN169qq5TlCIh2HzBq4jEMeXqBqUTrC3na1A",
  ch3:
    "https://lh3.googleusercontent.com/aida-public/AB6AXuCfUHffzeYiYh6BWZyIMGXPMwTlnT-m32Cmd8c8BKmy4GRQoyIxnn6yRFHiJ-enPtawi6KgO7HohM_V5DhFn8LQLLyUMm0nDqs5F0kAUMldMifAENoD0VBkcBehmAjb0IKe_XnX96iSUzzSG_MHLJIuWxCwVMIOU4GC6lliF53oOus1fmbedfoXV2CZSyVTvbgR3d0ed1donjkG6Z2mmV8WDu2jgkxfwr8yoUjlTw",
  ch4:
    "https://lh3.googleusercontent.com/aida-public/AB6AXuBeFCPXxy0uPUu-uOhzioSWbX3HfM7VEpaFnx87cVm89YIltY3pNil7VAAop6vhDyJlSJpfzicphBXAvLO0csF521vHcEBmIuYf8DQHLwUfsWoXNZAqCXwaJs_4m_CEnJKBdHHRukXw8nLf5_sd7ZZaz3iuypT_2RWOcz1BGaIWJYoy-5SMgMXW3SmzDRc_pg2ErveYSCMKt425cAlYcQ4gr3zMk02omw1B1SWEHw",
  ch5:
    "https://lh3.googleusercontent.com/aida-public/AB6AXuBytfhuwqZ-ZsZc8IkFXO_CNQsi-K-x1OtoODRSRj_KesrydNmhrRaimuM2YuNcR4Cap1xdL9LdyDjZ9pkGu_wmB6de64010fVy2oA-rWPHJzf6_alhr3u1aRDSgZEv5GT57EVftNl0xyVXEhxMG2qB0AHekiv5BXPoQ4p3vpOe5NmNitYKmV6P6YShoNhhBikvS2ArkxJAI_ZRO58o8SJaRDoXjK7j7GD_qYgLOQ",
};

const NAV = [
  { path: "exhibition-home", label: "HOME" },
  { path: "curatorial-journey", label: "JOURNEY" },
  { path: "chapter-index", label: "CHAPTERS" },
  { path: "archive-sources", label: "SOURCES" },
];

/**
 * RewindHome
 * @param {string}   activePath   - currently active nav path
 * @param {function} onNavigate   - called with a route key, e.g. "chapter-01"
 */
export default function RewindHome({
  activePath = "exhibition-home",
  onNavigate = () => {},
}) {
  const [lang, setLang] = useState("EN");
  const journeyRef = useRef(null);

  const go = (path) => (e) => {
    e.preventDefault();
    onNavigate(path);
  };

  const scrollToJourney = (e) => {
    e.preventDefault();
    journeyRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="rw" dir={lang === "AR" ? "rtl" : "ltr"}>
      {/* ================= HEADER ================= */}
      <header className="rw-header">
        <div className="rw-header__inner">
          <a className="rw-logo" href="#" onClick={go("exhibition-home")}>
            <span>◀◀</span>REWIND
          </a>

          <div className="rw-header__right">
            <nav className="rw-nav mono-label">
              {NAV.map((item, i) => (
                <span key={item.path} style={{ display: "contents" }}>
                  {i > 0 && <span className="dot mono-cap">·</span>}
                  <a
                    href="#"
                    className={activePath === item.path ? "is-active" : ""}
                    aria-current={activePath === item.path ? "page" : undefined}
                    onClick={go(item.path)}
                  >
                    {item.label}
                  </a>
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
              <figure className="rw-fig rw-fig--1" style={{ margin: 0 }}>
                <img src={IMG.pascaline} alt="Pascaline 1642 mechanical calculator" />
                <div className="cap">
                  <span>FIG. 01 — PASCALINE (1642)</span>
                  <b className="c-tertiary">BRASS / WOOD</b>
                </div>
              </figure>

              <figure className="rw-fig rw-fig--2" style={{ margin: 0 }}>
                <img src={IMG.punchCard} alt="Tabulating punched card specimen" />
                <div className="cap">
                  <span>FIG. 02 — TABULATING SPECIMEN</span>
                  <b className="c-secondary">80-COL</b>
                </div>
              </figure>

              <figure className="rw-fig rw-fig--3" style={{ margin: 0 }}>
                <img src={IMG.eniac} alt="ENIAC vacuum tube computer installation" />
                <div className="cap">
                  <span>FIG. 03 — ENIAC MAIN FRAME (1946)</span>
                  <b className="c-primary">PHILADELPHIA, PA</b>
                </div>
              </figure>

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
                  <a className="rw-card rw-card--white" href="#" onClick={go("chapter-01")}>
                    <div className="rw-card__top mono-cap">
                      <span className="rw-card__tag"><i /> CHAPTER 01</span>
                      <span>FROM 1642 // MECHANICAL COMPUTATION</span>
                    </div>
                    <div className="rw-card__grid">
                      <div className="rw-card__img">
                        <img src={IMG.ch1} alt="Mechanical cog calculator" />
                      </div>
                      <div className="rw-card__text">
                        <div>
                          <h3 className="rw-card__title">THE ORIGIN</h3>
                          <p className="rw-card__desc">
                            From brass gears to the first electronic computers. How
                            pure mechanics paved the way for automated calculation.
                          </p>
                        </div>
                        <div className="rw-card__foot">
                          <span className="rw-card__count c-tertiary">14 ARTIFACTS</span>
                          <span className="rw-card__go ui-action">ENTER →</span>
                        </div>
                      </div>
                    </div>
                  </a>
                </div>

                {/* 02 */}
                <div className="rw-row rw-row--2">
                  <div className="rw-active">
                    <div className="rw-active__chip">
                      <i />
                      <span>ACTIVE SPOTLIGHT: INTEL 4004 (1971)</span>
                    </div>
                    <a className="rw-card rw-card--dark" href="#" onClick={go("chapter-02")}>
                      <div className="rw-card__top mono-cap">
                        <span className="rw-card__tag"><i /> CHAPTER 02</span>
                        <span>FROM 1947 // SOLID-STATE REVOLUTION</span>
                      </div>
                      <div className="rw-card__grid">
                        <div className="rw-card__img">
                          <img src={IMG.ch2} alt="First transistor specimen" />
                        </div>
                        <div className="rw-card__text">
                          <div>
                            <h3 className="rw-card__title">THE HARDWARE REVOLUTION</h3>
                            <p className="rw-card__desc">
                              How computers shrank from cavernous rooms to fingertips.
                              Transistors, silicon planar dies, and monolithic
                              integrated microprocessors.
                            </p>
                          </div>
                          <div className="rw-card__foot">
                            <span className="rw-card__count">22 ARTIFACTS</span>
                            <span className="rw-card__go ui-action">ENTER NOW →</span>
                          </div>
                        </div>
                      </div>
                    </a>
                  </div>
                </div>

                {/* 03 */}
                <div className="rw-row rw-row--3">
                  <a className="rw-card rw-card--grey" href="#" onClick={go("chapter-03")}>
                    <div className="rw-card__top mono-cap">
                      <span className="rw-card__tag"><i /> CHAPTER 03</span>
                      <span>FROM 1940s // ABSTRACTION &amp; SYNTAX</span>
                    </div>
                    <div className="rw-card__grid">
                      <div className="rw-card__img">
                        <img src={IMG.ch3} alt="Early programming code sheets and punch cards" />
                      </div>
                      <div className="rw-card__text">
                        <div>
                          <h3 className="rw-card__title">THE LANGUAGE OF MACHINES</h3>
                          <p className="rw-card__desc">
                            How humans learned to give machines instructions. From
                            binary wiring looms to assembly codes, high-level
                            compilers, and human interfaces.
                          </p>
                        </div>
                        <div className="rw-card__foot">
                          <span className="rw-card__count">18 ARTIFACTS</span>
                          <span className="rw-card__go ui-action">ENTER →</span>
                        </div>
                      </div>
                    </div>
                  </a>
                </div>

                {/* 04 */}
                <div className="rw-row rw-row--4">
                  <a className="rw-browser" href="#" onClick={go("chapter-04")}>
                    <div className="rw-browser__bar">
                      <div className="rw-browser__dots"><i /><i /><i /></div>
                      <span className="rw-browser__url">
                        http://info.cern.ch/hypertext/WWW/TheProject.html
                      </span>
                      <span className="rw-browser__ch">CHAPTER 04</span>
                    </div>
                    <div className="rw-browser__body">
                      <div className="rw-card__grid">
                        <div className="rw-card__img">
                          <img src={IMG.ch4} alt="First World Wide Web browser at CERN" />
                        </div>
                        <div className="rw-card__text">
                          <div>
                            <span className="rw-browser__era">FROM 1969 // GLOBAL NETWORKS</span>
                            <h3 className="rw-card__title">THE CONNECTED WORLD</h3>
                            <p className="rw-card__desc">
                              Computers come home, then connect the planet. ARPANET
                              packets, hyperlinking protocols, and personal computing
                              terminals.
                            </p>
                          </div>
                          <div className="rw-card__foot">
                            <span className="rw-card__count c-secondary">31 ARTIFACTS</span>
                            <span className="rw-card__go ui-action">ENTER →</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </a>
                </div>

                {/* 05 */}
                <div className="rw-row rw-row--5">
                  <a className="rw-card rw-card--glow" href="#" onClick={go("chapter-05")}>
                    <div className="glow" />
                    <div className="inner">
                      <div className="rw-card__top mono-cap">
                        <span className="rw-card__tag"><i /> CHAPTER 05</span>
                        <span>FROM 1950 // GENERATIVE &amp; NEURAL HORIZONS</span>
                      </div>
                      <div className="rw-card__grid">
                        <div className="rw-card__img">
                          <img src={IMG.ch5} alt="Alan Turing 1950 paper Mind journal" />
                        </div>
                        <div className="rw-card__text">
                          <div>
                            <h3 className="rw-card__title">THE INTELLIGENT ERA</h3>
                            <p className="rw-card__desc">
                              Machines that learn from examples rather than explicit
                              rules. From Turing’s imitation game and perceptrons to
                              transformer models shaping contemporary thought.
                            </p>
                          </div>
                          <div className="rw-card__foot">
                            <span className="rw-card__count">19 ARTIFACTS</span>
                            <span className="rw-card__go ui-action">ENTER GALLERY →</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </a>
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
            <a className="rw-btn rw-btn--next ui-action" href="#" onClick={go("chapter-01")}>
              <span>NEXT: 01 BEFORE THE COMPUTER</span>
              <span>→</span>
            </a>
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
