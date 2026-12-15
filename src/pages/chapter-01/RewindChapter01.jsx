import { useEffect, useState } from "react";
import { Link } from "react-router";
import "../../styles/rewind.css";
import { ROUTES } from "../../routes.js";

const NAV = [
  { label: "HOME", to: ROUTES.home },
  { label: "JOURNEY", to: ROUTES.home, active: true },
  { label: "CHAPTERS", to: ROUTES.home },
  { label: "SOURCES", to: ROUTES.home },
];

const Icon = ({ name, size = 16 }) => (
  <span className="material-symbols-outlined" style={{ fontSize: size }}>
    {name}
  </span>
);

const Dot = () => (
  <div className="hidden md:flex items-center justify-center w-6 h-6 rounded-full bg-on-tertiary-container text-white absolute left-1/2 -translate-x-1/2 shadow-sm">
    <span className="w-2 h-2 rounded-full bg-surface" />
  </div>
);

function Header({ lang, setLang }) {
  return (
    <header className="fixed top-0 left-0 w-full z-50 h-[72px] bg-surface/90 backdrop-blur-md shadow-[0_1px_8px_rgba(0,0,0,0.04)]">
      <div className="max-w-[1440px] h-[72px] mx-auto px-margin flex items-center justify-between">
        <Link to={ROUTES.home} className="flex items-center text-primary font-display-ch02 text-[20px] font-[900] tracking-tight">
          <span className="mr-2 text-[14px] select-none">◀◀</span>REWIND
        </Link>
        <div className="flex items-center gap-gutter">
          <nav className="flex items-center gap-gutter">
            {NAV.map((item, i) => (
              <span key={item.label} className="flex items-center gap-gutter">
                {i > 0 && (
                  <span className="text-outline-variant font-museum-caption-mono text-museum-caption-mono select-none">·</span>
                )}
                <Link
                  to={item.to}
                  aria-current={item.active ? "page" : undefined}
                  className={
                    item.active
                      ? "uppercase transition-colors text-primary font-bold"
                      : "font-museum-label-mono text-museum-label-mono text-on-surface-variant hover:text-on-surface uppercase transition-colors"
                  }
                >
                  {item.label}
                </Link>
              </span>
            ))}
          </nav>
          <div className="flex items-center gap-space-xs font-museum-label-mono text-museum-label-mono pl-gutter">
            <span className="text-outline-variant select-none">·</span>
            {["EN", "AR"].map((l, i) => (
              <span key={l} className="flex items-center gap-space-xs">
                {i > 0 && <span className="text-outline-variant select-none">/</span>}
                <button
                  type="button"
                  onClick={() => setLang(l)}
                  className={`font-museum-label-mono text-museum-label-mono uppercase ${
                    lang === l ? "text-primary hover:text-secondary" : "text-on-surface-variant hover:text-on-surface"
                  } ${i === 0 ? "ml-space-xs" : ""}`}
                >
                  {l}
                </button>
              </span>
            ))}
          </div>
        </div>
      </div>
    </header>
  );
}

function ChapterBar() {
  return (
    <div className="w-full bg-surface-container-low py-space-sm px-margin flex items-center justify-between shadow-sm">
      <div className="flex items-center gap-space-sm">
        <div aria-label="Progress: Chapter 1 of 5" className="flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-on-tertiary-container inline-block" />
          {[0, 1, 2, 3].map((i) => (
            <span key={i} className="w-2 h-2 rounded-full bg-outline-variant inline-block" />
          ))}
        </div>
        <span className="font-museum-label-mono text-museum-label-mono text-on-surface uppercase tracking-wider font-semibold">
          CH 01 — THE ORIGIN / PAGE 02 OF 15
        </span>
      </div>
      <div className="flex items-center gap-space-sm font-museum-caption-mono text-museum-caption-mono text-on-surface-variant">
        <span>REF. ARCHIVE // C19-MEC</span>
        <span className="text-outline-variant">·</span>
        <span>SCIENCE MUSEUM REPLICA SER. 02</span>
      </div>
    </div>
  );
}

function Note({ icon, label, text, className, dark }) {
  return (
    <div
      className={`absolute p-3 shadow-lg ${
        dark ? "bg-tertiary-container text-tertiary-fixed" : "bg-surface/95 backdrop-blur-sm text-tertiary"
      } ${className}`}
    >
      <div className="flex items-center gap-1 text-on-tertiary-container font-museum-label-mono text-museum-label-mono font-bold mb-1">
        <Icon name={icon} /> {label}
      </div>
      <p className={`font-curatorial-body text-sm font-medium leading-tight ${dark ? "text-tertiary-fixed" : ""}`}>{text}</p>
    </div>
  );
}

function Hero({ hero, studyCards }) {
  const [pascaline, jacquard] = studyCards;

  return (
    <section className="relative w-full max-w-[1440px] mx-auto px-margin pt-space-lg pb-space-xl">
      <div className="absolute top-12 right-12 w-[600px] h-[600px] rounded-full bg-tertiary-fixed/40 blur-3xl pointer-events-none -z-10" />
      <div className="grid grid-cols-12 gap-gutter items-start relative">
        {/* Left column */}
        <div className="col-span-12 lg:col-span-5 flex flex-col z-10 pt-4">
          <div className="inline-flex items-center gap-2 mb-space-sm bg-surface-container px-3 py-1.5 rounded-none self-start shadow-sm">
            <span className="w-1.5 h-1.5 bg-on-tertiary-container inline-block" />
            <span className="font-museum-caption-mono text-museum-caption-mono text-on-surface uppercase tracking-widest">
              ROOM 02 — MECHANICAL CALCULATION — 1642–1843
            </span>
          </div>
          <h1 className="font-display-ch01 text-display-ch01 text-tertiary mb-space-md leading-[0.95]">
            BEFORE THE<br />COMPUTER.
          </h1>
          <p className="font-curatorial-lead text-curatorial-lead text-on-surface-variant max-w-md mb-space-lg">
            For centuries, every calculation was done by hand — and hands make mistakes. Inventors began asking whether a machine could do the work instead.
          </p>

          <div className="bg-surface-container-high p-space-md shadow-md max-w-sm">
            <div className="flex justify-between items-baseline mb-2">
              <span className="font-museum-caption-mono text-museum-caption-mono text-on-surface-variant">ACCESSION REGISTRY</span>
              <span className="font-museum-caption-mono text-museum-caption-mono text-on-tertiary-container font-bold">{hero?.input}</span>
            </div>
            <p className="font-curatorial-body text-curatorial-body text-on-surface text-sm">
              {hero?.description}
            </p>
            <div className="mt-4 pt-3 flex items-center justify-between font-museum-caption-mono text-museum-caption-mono text-on-surface-variant bg-surface px-3 py-1.5">
              <span>{hero?.process}</span>
              <span>{hero?.output}</span>
            </div>
          </div>

          <div className="mt-space-lg bg-surface-container-lowest p-space-sm shadow-md max-w-xs -rotate-1 hover:rotate-0 transition-transform duration-200">
            <div className="flex items-center gap-1.5 pb-2 mb-2 font-museum-caption-mono text-museum-caption-mono text-on-surface-variant">
              <Icon name="push_pin" size={14} />
              <span>{pascaline?.input}</span>
            </div>
            <img
              className="w-full h-32 object-cover grayscale brightness-95 mb-2"
              alt="Engraving of Blaise Pascal's Pascaline calculator"
              src={pascaline?.image}
            />
            <p className="font-museum-caption-mono text-museum-caption-mono text-on-surface font-semibold">{pascaline?.title}</p>
            <p className="font-museum-caption-mono text-museum-caption-mono text-on-surface-variant">
              {pascaline?.description}
            </p>
          </div>
        </div>

        {/* Right column */}
        <div className="col-span-12 lg:col-span-7 relative">
          <div className="relative w-full h-[760px] bg-surface-container-high overflow-hidden shadow-xl">
            <img
              className="w-full h-full object-cover"
              alt="Charles Babbage's Difference Engine No. 2, built by the Science Museum London in 1991"
              src={hero?.image}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-primary/80 via-transparent to-transparent pointer-events-none" />

            <Note
              icon="arrow_downward"
              label="NOTE 01"
              text="“Each column holds one number, stacked vertically to compute decimal places.”"
              className="top-20 left-8 max-w-[210px] -rotate-2"
            />
            <Note
              icon="turn_slight_right"
              label="NOTE 02"
              text="“Turn the heavy crank handle to calculate results mechanically.”"
              className="bottom-28 left-12 max-w-[220px] rotate-1"
            />
            <Note
              dark
              icon="power_off"
              label="NOTE 03"
              text="“No electricity whatsoever — pure brass, steel shafts, and mechanical gears.”"
              className="top-1/3 right-8 max-w-[200px] rotate-2"
            />

            <div className="absolute bottom-6 right-6 bg-surface-container-lowest p-2 shadow-2xl max-w-[220px]">
              <img
                className="w-full h-24 object-cover sepia mb-1.5"
                alt="Jacquard loom punched card chain"
                src={jacquard?.image}
              />
              <div className="font-museum-caption-mono text-museum-caption-mono text-on-surface">
                <span className="font-bold block">{jacquard?.title}</span>
                <span className="text-on-surface-variant text-[11px]">
                  {jacquard?.description}
                </span>
              </div>
            </div>
          </div>
          <div className="flex items-center justify-between mt-3 px-2">
            <span className="font-museum-caption-mono text-museum-caption-mono text-on-surface-variant">
              FIG 02.1 — DIFFERENCE ENGINE NO. 2 (1991 RECONSTRUCTION), SCIENCE MUSEUM, LONDON
            </span>
            <span className="font-museum-caption-mono text-museum-caption-mono text-on-tertiary-container font-bold">
              SCALE: 1:1 WORKING MODEL
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}

function Timeline({ milestones }) {
  return (
    <section className="w-full bg-surface-container-low py-space-xl relative shadow-inner">
      <div className="max-w-[1440px] mx-auto px-margin">
        <div className="flex flex-col items-center text-center mb-space-xl">
          <span className="font-museum-label-mono text-museum-label-mono text-on-tertiary-container uppercase tracking-widest mb-space-xs font-semibold">
            CHRONOLOGICAL REGISTRATION
          </span>
          <h2 className="font-display-ch01 text-display-ch01 text-tertiary max-w-2xl leading-none">
            Five Epochs of Pure Mechanism
          </h2>
          <p className="font-curatorial-body text-curatorial-body text-on-surface-variant max-w-lg mt-space-sm">
            Tracing the progressive transfer of computational logic from human cranial labor into physical assemblies of stepped drums, gears, and cards.
          </p>
        </div>

        <div className="relative w-full max-w-5xl mx-auto">
          <div className="absolute left-1/2 top-0 bottom-0 w-0.5 bg-outline-variant -translate-x-1/2 hidden md:block" />
          <div className="flex flex-col gap-space-xl">
            {milestones.map((m, i) => {
              const cardLeft = i % 2 === 0;
              const card = (
                <div
                  className={
                    cardLeft
                      ? "md:text-right flex flex-col md:items-end"
                      : "order-1 md:order-2 flex flex-col md:items-start"
                  }
                >
                  <div className="bg-surface p-space-md shadow-md max-w-md w-full">
                    <div className="relative mb-3 overflow-hidden bg-surface-container h-44">
                      <img className="w-full h-full object-cover" alt={m.title} src={m.image} />
                      <span className="absolute top-2 left-2 bg-primary text-on-primary font-museum-caption-mono text-museum-caption-mono px-2 py-0.5">
                        {m.process}
                      </span>
                    </div>
                    <h3 className="font-display-ch01 text-4xl text-tertiary font-bold mb-1">{m.title}</h3>
                    <p className="font-curatorial-body text-curatorial-body text-on-surface-variant text-base">{m.description}</p>
                  </div>
                </div>
              );
              const year = (
                <div
                  className={
                    cardLeft
                      ? "flex items-center md:pl-space-md"
                      : "order-2 md:order-1 flex items-center md:justify-end md:pr-space-md"
                  }
                >
                  <Dot />
                  <div className={cardLeft ? "" : "md:text-right"}>
                    <span className="font-display-ch01 text-6xl md:text-7xl font-semibold text-tertiary block leading-none">
                      {m.year}
                    </span>
                    <span className="font-museum-label-mono text-museum-label-mono text-on-surface-variant uppercase mt-1 block">
                      {m.input}
                    </span>
                  </div>
                </div>
              );
              return (
                <div key={m.year} className="grid grid-cols-1 md:grid-cols-2 gap-space-lg items-center relative">
                  {cardLeft ? (
                    <>
                      {card}
                      {year}
                    </>
                  ) : (
                    <>
                      {year}
                      {card}
                    </>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

function Lovelace({ ada, noteG, babbage }) {
  return (
    <section className="w-full max-w-[1440px] mx-auto px-margin py-space-xl">
      <div className="max-w-4xl mb-space-lg">
        <span className="font-museum-label-mono text-museum-label-mono text-on-tertiary-container uppercase tracking-widest block mb-space-xs font-semibold">
          CURATORIAL STUDY // NOTE G COLLABORATION
        </span>
        <h2 className="font-display-ch01 text-display-ch01 text-tertiary leading-[1.0]">
          A program for a machine<br />that was never built.
        </h2>
      </div>

      <div className="grid grid-cols-12 gap-gutter items-start">
        {/* Ada */}
        <div className="col-span-12 lg:col-span-4 flex flex-col">
          <div className="bg-surface-container-high p-4 shadow-xl">
            <div className="bg-surface-container-lowest p-3 shadow-inner">
              <img className="w-full h-[420px] object-cover contrast-105" alt="Portrait of Ada Lovelace, circa 1840" src={ada?.image} />
            </div>
            <div className="mt-3">
              <span className="font-display-ch01 text-2xl font-bold text-tertiary block">{ada?.title}</span>
              <span className="font-museum-caption-mono text-museum-caption-mono text-on-surface-variant block mt-1">
                {ada?.year}
              </span>
            </div>
          </div>
          <p className="font-curatorial-body text-curatorial-body text-on-surface-variant mt-4 text-sm">
            {ada?.description}
          </p>
        </div>

        {/* Note G */}
        <div className="col-span-12 lg:col-span-5 flex flex-col">
          <div className="bg-surface-container p-space-md shadow-lg">
            <div className="flex items-center justify-between pb-3 mb-3 bg-surface px-3 py-2">
              <span className="font-museum-label-mono text-museum-label-mono font-bold text-tertiary">{noteG?.title}</span>
              <span className="font-museum-caption-mono text-museum-caption-mono text-on-tertiary-container font-semibold">{noteG?.input}</span>
            </div>
            <div className="relative bg-surface-container-lowest p-2 shadow-inner">
              <img className="w-full h-[320px] object-contain bg-white" alt="Ada Lovelace's 1843 Note G diagram" src={noteG?.image} />
            </div>
            <div className="mt-4">
              <p className="font-curatorial-body text-curatorial-body text-on-surface text-base italic leading-relaxed">
                “The Analytical Engine weaves algebraical patterns just as the Jacquard-loom weaves flowers and leaves.”
              </p>
              <p className="font-museum-caption-mono text-museum-caption-mono text-on-surface-variant mt-2">
                — Ada Lovelace, Translation and Notes on Menabrea's Sketch of the Analytical Engine (1843).
              </p>
            </div>
          </div>
          <div className="mt-space-md p-space-md bg-tertiary-fixed text-on-tertiary-fixed shadow-sm">
            <div className="flex items-center gap-2 mb-2 font-museum-label-mono text-museum-label-mono font-bold">
              <Icon name="verified" size={18} /> THE HISTORICAL SIGNIFICANCE
            </div>
            <p className="font-curatorial-body text-sm text-on-tertiary-fixed leading-normal">
              {noteG?.process}
            </p>
          </div>
        </div>

        {/* Babbage */}
        <div className="col-span-12 lg:col-span-3 flex flex-col -mt-4 lg:-mt-12">
          <div className="bg-surface-container-high p-4 shadow-xl">
            <div className="bg-surface-container-lowest p-3 shadow-inner">
              <img className="w-full h-[340px] object-cover" alt="Portrait of Charles Babbage, 1860" src={babbage?.image} />
            </div>
            <div className="mt-3">
              <span className="font-display-ch01 text-2xl font-bold text-tertiary block">{babbage?.title}</span>
              <span className="font-museum-caption-mono text-museum-caption-mono text-on-surface-variant block mt-1">
                {babbage?.year}
              </span>
            </div>
          </div>
          <div className="bg-surface-container-lowest p-3 shadow-md mt-4">
            <span className="font-museum-caption-mono text-museum-caption-mono text-on-surface-variant block mb-1">{babbage?.input}</span>
            <p className="font-curatorial-body text-xs text-on-surface leading-tight">
              {babbage?.description}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

function Closing() {
  return (
    <>
      <section className="w-full bg-surface-container-low py-space-xl">
        <div className="max-w-[1440px] mx-auto px-margin flex flex-col items-center text-center">
          <p className="font-display-ch01 text-3xl md:text-5xl italic text-tertiary max-w-4xl leading-tight mb-space-lg">
            “The idea of programmable machines existed long before electronic computers became reality.”
          </p>
          <Link
            to={ROUTES.ch1Page3}
            className="group relative inline-flex items-center gap-space-sm bg-primary text-on-primary px-space-lg py-space-md font-ui-action text-ui-action uppercase tracking-widest hover:bg-on-tertiary-container transition-colors duration-0 shadow-lg"
          >
            <span>WHEN MACHINES BECAME ELECTRONIC</span>
            <span className="group-hover:translate-x-1 transition-transform">
              <Icon name="arrow_forward" size={18} />
            </span>
          </Link>
          <span className="font-museum-caption-mono text-museum-caption-mono text-on-surface-variant mt-4">
            NEXT DISPATCH: CH 02 — THE VACUUM TUBE & BINARY PULSES (1940–1956)
          </span>
        </div>
      </section>

      <div className="w-full bg-surface py-space-md px-margin flex flex-col sm:flex-row items-center justify-between gap-space-sm shadow-sm">
        <Link to={ROUTES.ch1Page1} className="flex items-center gap-2 font-museum-label-mono text-museum-label-mono text-on-surface-variant hover:text-primary transition-colors">
          <Icon name="arrow_back" />
          <span>PREVIOUS 01 HOMEPAGE</span>
        </Link>
        <div className="flex items-center gap-4 font-museum-caption-mono text-museum-caption-mono text-outline">
          <span>SERIES 1 / EXHIBIT 2</span>
          <span>•</span>
          <span>OCTOBER 1843 REGISTRY</span>
        </div>
        <Link to={ROUTES.ch1Page3} className="flex items-center gap-2 font-museum-label-mono text-museum-label-mono text-primary font-bold hover:text-secondary transition-colors">
          <span>NEXT → 03 WHEN MACHINES BECAME ELECTRONIC</span>
          <Icon name="arrow_forward" />
        </Link>
      </div>
    </>
  );
}

function Footer() {
  return (
    <footer className="w-full bg-surface-container-low mt-space-xl">
      <div className="max-w-[1440px] mx-auto px-margin py-space-lg flex flex-col md:flex-row items-baseline justify-between gap-space-md">
        <div className="flex flex-col gap-space-xs">
          <span className="font-display-ch02 text-[16px] font-[900] tracking-wider text-primary">REWIND ARCHIVE</span>
          <span className="font-museum-caption-mono text-museum-caption-mono text-on-surface-variant">
            NATIONAL COMPUTATIONAL REPOSITORY // DEPT. OF ARTIFACTS
          </span>
        </div>
        <div className="flex items-center gap-gutter font-museum-caption-mono text-museum-caption-mono text-on-surface-variant">
          <span>1837 — PRESENT</span>
          <span>REGISTRY VOL. IV</span>
          <span>TERMS &amp; ACCESSION PROTOCOL</span>
        </div>
      </div>
    </footer>
  );
}

export default function RewindChapter01() {
  const [lang, setLang] = useState("EN");
  const [page, setPage] = useState({});
  const [error, setError] = useState("");

  // get the data of this page from the mock API
  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch(
          "https://6b074b9758419b87a4381ec0.mockapi.io/api/v1/artifacts/2"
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
  const hero = items.find((i) => i.type === "hero");
  const studyCards = items.filter((i) => i.type === "study-card");
  const milestones = items.filter((i) => i.type === "milestone");
  const profiles = items.filter((i) => i.type === "curator-profile");
  const ada = profiles[0];
  const babbage = profiles[1];
  const noteG = items.find((i) => i.type === "curator-artifact");

  return (
    <div className="bg-surface text-on-surface font-curatorial-body text-curatorial-body min-h-screen">
      <Header lang={lang} setLang={setLang} />
      <main className="w-full pt-[72px] bg-surface">
        <div className="flex flex-col w-full">
          <ChapterBar />
          {error && <p role="alert">{error}</p>}
          <Hero hero={hero} studyCards={studyCards} />
          <Timeline milestones={milestones} />
          <Lovelace ada={ada} noteG={noteG} babbage={babbage} />
          <Closing />
        </div>
      </main>
      <Footer />
    </div>
  );
}
