import { useState } from "react";
import "../../styles/rewind.css";

const NAV = [
  { label: "HOME", path: "exhibition-home" },
  { label: "JOURNEY", path: "curatorial-journey", active: true },
  { label: "CHAPTERS", path: "chapter-index" },
  { label: "SOURCES", path: "archive-sources" },
];

const MILESTONES = [
  {
    year: "1642",
    caption: "GEARED ARITHMETIC WHEEL",
    place: "ROUEN, FRANCE",
    title: "Blaise Pascal",
    text: "Pascal’s calculator adds and subtracts directly using an arrangement of geared accumulator wheels, designed to relieve his father's taxing job.",
    alt: "Blaise Pascal's arithmetic machine Pascaline made of polished brass with 8 circular dials and internal cog mechanisms.",
    img: "https://lh3.googleusercontent.com/aida-public/AB6AXuAMxPRirKysgruIEZUKK70ZZ2kpmPuX4N9V6CWDlrXVhcPR_V_CyyQ7UPVmM-Ku2dz4-RNl8SJv5YpwwQrWD5-azOVm4Ait1uIDQ0yCkrucEnwO1lFE_Jk35XQYm11Gu5K1d5wNTp5X0Og-MRRzWyXyQ_F0r1MGq32oY-jjybwhJlF5ItxalxsWNxVbryUkBI458SITSV9Ly4WtU67BzeJnJRGFLokNzM5N-1vB9A",
  },
  {
    year: "c. 1673",
    caption: "THE STEPPED DRUM CYLINDER",
    place: "HANOVER / LONDON",
    title: "Gottfried W. Leibniz",
    text: "Demonstrates the stepped-drum machine that can perform multiplication and division through repeated mechanical additions.",
    alt: "Close-up of Leibniz stepped reckoner gear mechanism with stepped drum.",
    img: "https://lh3.googleusercontent.com/aida-public/AB6AXuC6WAqqKiehXZ2wYR9UpHqbc88R7fdVa3k3zgPEg1_YmYtPIVgFgFKRbvre8P5fZA2nPoA1HxqplaeRTz2NUM3v0umiDcA-zYXeIzruv-eSFnZaZlG1Un4NS4PerJ3J6xVR-dbgVhjVpD5mub3OfDeZor6NPNmbrZMVuYE_3ZBVnXoRIv5WyER0RGEPjZlaDafEhbtsAimPpFQnxIkdM8lNdOVxK41TKxLjX3_HRQ",
  },
  {
    year: "1804",
    caption: "PROGRAMMABLE CARD SEQUENCE",
    place: "LYON, FRANCE",
    title: "Joseph-Marie Jacquard",
    text: "His automated silk loom weaves intricate brocade patterns stored permanently on chains of perforated card stock — the ancestor of stored programs.",
    alt: "Jacquard loom head with a continuous chain of punched cards.",
    img: "https://lh3.googleusercontent.com/aida-public/AB6AXuDcPx4XfFmaPq21yrJQcZ8KQy5wq8TYylVOjg6rGaQFXnyNgQyCE_vZn6HfrKQtLNB87ToScOAoPERRbDyWD3q5TQz4lNU4CXXfcRefRqvad3ZbvHagBEKIwb2tCUguJM5cKLKakAequDWVpNJ1EnjE5CkVGD51twNYd9lwdsWPAqGuxHHvk7SScLVUywzOdtL_tIuPYb8cYU2EELBONEvgwBtPeVBAw1IdBLHiyw",
  },
  {
    year: "1822",
    caption: "THE DIFFERENCE ENGINE",
    place: "ROYAL ASTRONOMICAL SOC.",
    title: "Charles Babbage",
    text: "Presents his landmark paper on calculating polynomial tables without human intervention by method of finite differences.",
    alt: "Technical drawing of Babbage's Difference Engine No. 1 gear arrays.",
    img: "https://lh3.googleusercontent.com/aida-public/AB6AXuD1l-b-50F3lAsS6kboiiVy1xSp8uv7WWeEnnWhpwNrE9RnasdrMjqHcUDbYGY4l_Mbal91LtS5GgJoddkV9OlXij5XhRxx52qlPT9-iLAROXQ3VO7MoiDPp2o_jXEwf7zh4bJhA01DCX9SfW3uqZrARyLUnDVjPae1pqzLmtY3B7RuVcMWnnIoe2vj57ogcyIyOU0_oYbrBeGvhnnTCiF25Vinzumn8xODLQou8A",
  },
  {
    year: "1837",
    caption: "TURING-COMPLETE ARCHITECTURE",
    place: "LONDON, ENGLAND",
    title: "The Analytical Engine",
    text: "Babbage describes a fully programmable general-purpose machine featuring a ‘store’ (memory), a ‘mill’ (CPU), and punched-card control.",
    alt: "Schematic drawing of the Analytical Engine showing the Store, the Mill, and the card reader.",
    img: "https://lh3.googleusercontent.com/aida-public/AB6AXuAFxuDnbvP9GTS-V1ZmTuuyUymzcnqd9U_bOf57d2NLY1Xm0uj-cN03Tk1Ejk8Z9LFSLc-hoQcwS2L56_NNUvwfDGRqQfGhC45luPyae55vIfb_K9JEuWUnnaG3k9Dq5aQ9Q9Mnk6CGLPR7kBQJVPxo6edlUKKUlzfINucJfxpHbHkh5bKNIwVXdZWYtvfAA4GaDeaWoapiMqBoSpUDTtmqf-KkIgwRCp0xZTBgLg",
  },
];

const IMG = {
  pascaline:
    "https://lh3.googleusercontent.com/aida-public/AB6AXuCDgURWoL98RJbFMutXRtBe76A6zwlHjw9lMMSg3pR9H7nZA5FH7nmpSG5FORLV3B7tmKG-8-L1jRBeUCIdM2gTbU_yO3X9tn9J0z7Xv1OU1i_laoG-VBuHkkAw_dQri1YSC_swapsnpuedK-92y0XwhYBPwtKtU3k0LCmGT3dU68HrvhWnlyV3tSwx6CIVi2T_Hvspj90hjWLbZ87YW6lzofUSzUCurNEKisNDNg",
  engine:
    "https://lh3.googleusercontent.com/aida-public/AB6AXuCxzyJv5mGt1lx0hZy80taqcFS_Bfin1zSeelwAp2ZOutdOmLo817Hgj2MiI_-FTKy0M4FboXpwAsXyPNH1D1eW5fkbDnA46nTMhG4ZxMtjf9sQhvykkuqLRGOnMl0O2dAK6tl0aE1CKuOwDu3v7GaYziKgZLZx1dTAERseT2rMHzwMAYz2Mezpf4wCRXuWBQ5b3Fa8ISlqCCYn5ulRhfLCOidFdfLt2NKCtcoQIw",
  jacquard:
    "https://lh3.googleusercontent.com/aida-public/AB6AXuAipUr-TC44Mqi6fpmExg6pl7PUCv1FyyNpf5NB-t_Io5fHryyn_cvCxQV6b1DZaJgug0P3_8EOJ07BNE--WJTzJQflwWZNTntqkjKJ_XcEJfiGg1iB4dTKSTHu6HY_158upCU8KsuAVd_INUBGNpmI5DoLqQZHFhAxVl0m5silIWFgCG1gK3KnN-TPfm3cMai8Q0RGRT2h3z2ldlRc4McP2yn_CnkX68oG8WaVg",
  ada: "https://lh3.googleusercontent.com/aida-public/AB6AXuBycKPEuYCI3FJ0LyyNEFRIcSZHskIHsNAGjytalNOfcDMBgn62xuEZNU_GsCkEhMk40sTYI1q8PRaAGVGdF3ThpPFxjnf0o25M_OfYXUZMwBodro3_vKh5coiH_RKLlN6vTAWtRgaxgU9QoYdi-gX0T5gxQx-4HobdREcOH3pzPDjyBnMcqBH2OZ0VdE6yAVVwi4D0m6_MpmrH7CuOdzmCUEu8_nKrpgly6XY0YA",
  noteG:
    "https://lh3.googleusercontent.com/aida-public/AB6AXuDrYbQY66mpXhwCaz_R-E1VzD6kIs_BYoJQtLw4CF07vvIZqr1kGHc_NCKtVT2HenmI8XD8xFWlhzNmihwcYxWnQM8Z8IM79r86qukcew9Cb2ZMQoGlQ4yWmgHhX-oeAbX8zASkv6pohZasJFMX5zXl-BEV9Ce94vHqv-prx5gdqwu4ZWsPxrsT3-ik3RRejTIQ4FxeFb-Yi4uhMhWBGEVKxmLus8C6B6GEW3_10w",
  babbage:
    "https://lh3.googleusercontent.com/aida-public/AB6AXuDjcFQvqaNJXhtTOcgKX--ESXSs6BmNeqfTEGarLzB3sYvuitTDhaAe5L8d3_qaznJZcSAliFH3lZPrEahlk0cKgXpCE1ccxtx_RZWBWYOk1iWgYUOlxT_BDkMDnfn2l9rM4duBEuJBllesPYXFDJT3N_1yXIlynRDDRIZihTTiNaMydcpcfS5iZFrpEVDjUlD0S5CYPYOub9SDsZsUA85GfSBUfxHl3L5xmiz9aQ",
};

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
        <a href="#" className="flex items-center text-primary font-display-ch02 text-[20px] font-[900] tracking-tight">
          <span className="mr-2 text-[14px] select-none">◀◀</span>REWIND
        </a>
        <div className="flex items-center gap-gutter">
          <nav className="flex items-center gap-gutter">
            {NAV.map((item, i) => (
              <span key={item.path} className="flex items-center gap-gutter">
                {i > 0 && (
                  <span className="text-outline-variant font-museum-caption-mono text-museum-caption-mono select-none">·</span>
                )}
                <a
                  href="#"
                  aria-current={item.active ? "page" : undefined}
                  className={
                    item.active
                      ? "uppercase transition-colors text-primary font-bold"
                      : "font-museum-label-mono text-museum-label-mono text-on-surface-variant hover:text-on-surface uppercase transition-colors"
                  }
                >
                  {item.label}
                </a>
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

function Hero() {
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
              <span className="font-museum-caption-mono text-museum-caption-mono text-on-tertiary-container font-bold">CAT. NO. 1822-DIFF-02</span>
            </div>
            <p className="font-curatorial-body text-curatorial-body text-on-surface text-sm">
              Difference Engine No. 2, designed by Charles Babbage between 1847 and 1849, comprising 8,000 bronze and cast-iron parts weighing five metric tons.
            </p>
            <div className="mt-4 pt-3 flex items-center justify-between font-museum-caption-mono text-museum-caption-mono text-on-surface-variant bg-surface px-3 py-1.5">
              <span>CALCULATION DEPTH: 31 DIGITS</span>
              <span>7TH ORDER DIFFERENCE</span>
            </div>
          </div>

          <div className="mt-space-lg bg-surface-container-lowest p-space-sm shadow-md max-w-xs -rotate-1 hover:rotate-0 transition-transform duration-200">
            <div className="flex items-center gap-1.5 pb-2 mb-2 font-museum-caption-mono text-museum-caption-mono text-on-surface-variant">
              <Icon name="push_pin" size={14} />
              <span>STUDY PRINT A-01 // 1642</span>
            </div>
            <img
              className="w-full h-32 object-cover grayscale brightness-95 mb-2"
              alt="Engraving of Blaise Pascal's Pascaline calculator"
              src={IMG.pascaline}
            />
            <p className="font-museum-caption-mono text-museum-caption-mono text-on-surface font-semibold">THE PASCALINE (1642)</p>
            <p className="font-museum-caption-mono text-museum-caption-mono text-on-surface-variant">
              Geared wheels designed by Blaise Pascal for tax arithmetic in Rouen.
            </p>
          </div>
        </div>

        {/* Right column */}
        <div className="col-span-12 lg:col-span-7 relative">
          <div className="relative w-full h-[760px] bg-surface-container-high overflow-hidden shadow-xl">
            <img
              className="w-full h-full object-cover"
              alt="Charles Babbage's Difference Engine No. 2, built by the Science Museum London in 1991"
              src={IMG.engine}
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
                src={IMG.jacquard}
              />
              <div className="font-museum-caption-mono text-museum-caption-mono text-on-surface">
                <span className="font-bold block">JACQUARD LOOM (1804)</span>
                <span className="text-on-surface-variant text-[11px]">
                  Punched cardboard sequence encoding physical textile pattern data.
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

function Timeline() {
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
            {MILESTONES.map((m, i) => {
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
                      <img className="w-full h-full object-cover" alt={m.alt} src={m.img} />
                      <span className="absolute top-2 left-2 bg-primary text-on-primary font-museum-caption-mono text-museum-caption-mono px-2 py-0.5">
                        {m.place}
                      </span>
                    </div>
                    <h3 className="font-display-ch01 text-4xl text-tertiary font-bold mb-1">{m.title}</h3>
                    <p className="font-curatorial-body text-curatorial-body text-on-surface-variant text-base">{m.text}</p>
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
                      {m.caption}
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

function Lovelace() {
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
              <img className="w-full h-[420px] object-cover contrast-105" alt="Portrait of Ada Lovelace, circa 1840" src={IMG.ada} />
            </div>
            <div className="mt-3">
              <span className="font-display-ch01 text-2xl font-bold text-tertiary block">Augusta Ada King, Countess of Lovelace</span>
              <span className="font-museum-caption-mono text-museum-caption-mono text-on-surface-variant block mt-1">
                1815–1852 // MATHEMATICIAN & WRITER
              </span>
            </div>
          </div>
          <p className="font-curatorial-body text-curatorial-body text-on-surface-variant mt-4 text-sm">
            Lovelace understood that the Analytical Engine could process not only numerical quantities, but any symbols governed by rules — even music and graphic harmony.
          </p>
        </div>

        {/* Note G */}
        <div className="col-span-12 lg:col-span-5 flex flex-col">
          <div className="bg-surface-container p-space-md shadow-lg">
            <div className="flex items-center justify-between pb-3 mb-3 bg-surface px-3 py-2">
              <span className="font-museum-label-mono text-museum-label-mono font-bold text-tertiary">TABLE 1 FROM NOTE G (1843)</span>
              <span className="font-museum-caption-mono text-museum-caption-mono text-on-tertiary-container font-semibold">FIRST PUBLISHED ALGORITHM</span>
            </div>
            <div className="relative bg-surface-container-lowest p-2 shadow-inner">
              <img className="w-full h-[320px] object-contain bg-white" alt="Ada Lovelace's 1843 Note G diagram" src={IMG.noteG} />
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
              Note G contains an algorithm designed to compute Bernoulli numbers with conditional branching and looping structures. Because Babbage could never secure funding to finish the full mechanical engine, the program lived only on paper.
            </p>
          </div>
        </div>

        {/* Babbage */}
        <div className="col-span-12 lg:col-span-3 flex flex-col -mt-4 lg:-mt-12">
          <div className="bg-surface-container-high p-4 shadow-xl">
            <div className="bg-surface-container-lowest p-3 shadow-inner">
              <img className="w-full h-[340px] object-cover" alt="Portrait of Charles Babbage, 1860" src={IMG.babbage} />
            </div>
            <div className="mt-3">
              <span className="font-display-ch01 text-2xl font-bold text-tertiary block">Charles Babbage, FRS</span>
              <span className="font-museum-caption-mono text-museum-caption-mono text-on-surface-variant block mt-1">
                1791–1871 // LUCASIAN PROFESSOR
              </span>
            </div>
          </div>
          <div className="bg-surface-container-lowest p-3 shadow-md mt-4">
            <span className="font-museum-caption-mono text-museum-caption-mono text-on-surface-variant block mb-1">CONSTRUCTION LOG</span>
            <p className="font-curatorial-body text-xs text-on-surface leading-tight">
              Despite spending £17,000 of British Treasury grants and his own personal fortune, precision engineering limitations of the 1840s prevented the completion of the full Mill and Store.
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
          <a
            href="#"
            className="group relative inline-flex items-center gap-space-sm bg-primary text-on-primary px-space-lg py-space-md font-ui-action text-ui-action uppercase tracking-widest hover:bg-on-tertiary-container transition-colors duration-0 shadow-lg"
          >
            <span>WHEN MACHINES BECAME ELECTRONIC</span>
            <span className="group-hover:translate-x-1 transition-transform">
              <Icon name="arrow_forward" size={18} />
            </span>
          </a>
          <span className="font-museum-caption-mono text-museum-caption-mono text-on-surface-variant mt-4">
            NEXT DISPATCH: CH 02 — THE VACUUM TUBE & BINARY PULSES (1940–1956)
          </span>
        </div>
      </section>

      <div className="w-full bg-surface py-space-md px-margin flex flex-col sm:flex-row items-center justify-between gap-space-sm shadow-sm">
        <a href="#" className="flex items-center gap-2 font-museum-label-mono text-museum-label-mono text-on-surface-variant hover:text-primary transition-colors">
          <Icon name="arrow_back" />
          <span>PREVIOUS 01 HOMEPAGE</span>
        </a>
        <div className="flex items-center gap-4 font-museum-caption-mono text-museum-caption-mono text-outline">
          <span>SERIES 1 / EXHIBIT 2</span>
          <span>•</span>
          <span>OCTOBER 1843 REGISTRY</span>
        </div>
        <a href="#" className="flex items-center gap-2 font-museum-label-mono text-museum-label-mono text-primary font-bold hover:text-secondary transition-colors">
          <span>NEXT → 03 WHEN MACHINES BECAME ELECTRONIC</span>
          <Icon name="arrow_forward" />
        </a>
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

  return (
    <div className="bg-surface text-on-surface font-curatorial-body text-curatorial-body min-h-screen">
      <Header lang={lang} setLang={setLang} />
      <main className="w-full pt-[72px] bg-surface">
        <div className="flex flex-col w-full">
          <ChapterBar />
          <Hero />
          <Timeline />
          <Lovelace />
          <Closing />
        </div>
      </main>
      <Footer />
    </div>
  );
}
