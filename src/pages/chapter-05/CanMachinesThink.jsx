import { useState, useEffect } from "react";
import ChapterLayout from "../../components/chapter-05/ChapterLayout.jsx";
import SectionLabel from "../../components/chapter-05/SectionLabel.jsx";
import ImageSlot from "../../components/chapter-05/ImageSlot.jsx";
import TimelineCard from "../../components/chapter-05/TimelineCard.jsx";
import BigLink from "../../components/chapter-05/BigLink.jsx";
import SourcesStrip from "../../components/chapter-05/SourcesStrip.jsx";
import usePageTitle from "../../hooks/chapter-05/usePageTitle.js";
import { PATHS } from "../../config.js";

const API_URL =
  "https://6b07db9358419b87a438af78.mockapi.io/api/v1/artifacts2?chapterId=5";
const PAGE = "13";

function CanMachinesThink() {
  usePageTitle("Can Machines Think?");

  const [items, setItems] = useState([]);

  // get the data of this page from the mock API
  useEffect(() => {
    fetch(API_URL)
      .then((res) => {
        if (!res.ok) throw new Error("Wrong URL: " + res.status);
        return res.json();
      })
      .then((data) => setItems(data.filter((i) => String(i.pageId) === PAGE)))
      .catch((err) => console.log(err));
  }, []);

  const intros = items.filter((i) => i.type === "intro");
  const question = intros.find((i) => i.id.includes("question"));
  const opening = intros.find((i) => i.id.includes("opening"));
  const paper = items.find((i) => i.type === "paper");
  const image = items.find((i) => i.type === "image");
  const timeline = items.filter((i) => i.type === "timeline");
  const ruleLines = items.filter((i) => i.type === "ruleLine");
  const sources = items.filter((i) => i.type === "source");

  return (
    <ChapterLayout
      page={13}
      prev={{ label: "CH 04", to: PATHS.chapter4End }}
      next={{ label: "MACHINES THAT LEARN", to: PATHS.page14 }}
    >
      {/* Hero */}
      <section className="pt-12 pb-16">
        <p className="font-label text-xs tracking-widest text-mist uppercase">
          Room 13 - 1950 // Turing's imitation game
        </p>

        <h1 className="mt-6 font-display font-bold uppercase leading-none tracking-tight text-6xl sm:text-8xl lg:text-9xl">
          Can machines
          <br />
          think
          <span className="font-accent italic font-normal text-violet normal-case">
            ?
          </span>
        </h1>

        <div className="mt-12 grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">
          <div className="flex flex-col gap-6">
            <p className="text-xl text-snow">
              In 1950 Alan Turing opened a paper with this question. Instead of
              defining "thinking", he proposed a test: could a machine hold a
              conversation that people could not tell apart from a human's?
            </p>
            <p className="font-label text-xs text-mist leading-relaxed">
              {paper && (
                <>
                  PAPER: {paper.journal}, volume {paper.volume}, no. {paper.issue}
                  <br />
                  PAGES {paper.pages}, {paper.date.toUpperCase()}
                </>
              )}
            </p>
          </div>

          <ImageSlot
            src={image?.src}
            alt={image?.alt}
            caption={image?.caption}
            credit={image?.credit}
            hint="a licensed portrait of Alan Turing"
          />
        </div>
      </section>

      {/* Chapter introduction (text from the team leader) */}
      <section className="bg-panel rounded-2xl shadow-sm p-6 sm:p-10">
        <p className="font-label text-xs tracking-widest text-violet">
          CHAPTER 05 - THE INTELLIGENT ERA
        </p>
        <h2 className="mt-4 font-accent italic text-3xl sm:text-4xl text-snow">
          {question?.text}
        </h2>
        <p className="mt-6 text-mist max-w-3xl">{opening?.text}</p>
      </section>

      {/* Two dates */}
      <section className="mt-24">
        <SectionLabel text="Chronology // two dates, one new field" />
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {timeline.map((item, index) => (
            <TimelineCard
              key={item.id}
              year={item.year}
              tag={item.tag}
              text={item.text}
              note={item.note}
              accent={index === 1}
            />
          ))}
        </div>
      </section>

      {/* The first idea: rules */}
      <section className="mt-24 bg-panel rounded-2xl shadow-sm p-6 sm:p-10">
        <p className="inline-block bg-panel-soft px-3 py-1 rounded-full font-label text-xs text-mist">
          ILLUSTRATIVE EXAMPLE
        </p>

        <h2 className="mt-6 font-display font-bold uppercase leading-none text-4xl sm:text-6xl">
          The first idea: write down the{" "}
          <span className="font-accent italic font-normal normal-case text-violet">
            rules.
          </span>
        </h2>

        <div className="mt-8 bg-ink rounded-lg p-6 font-label text-base sm:text-xl flex flex-col gap-3">
          {ruleLines.map((line) => (
            <p key={line.id}>
              <span className="text-violet font-bold">{line.word}</span>{" "}
              {line.text}
            </p>
          ))}
        </div>

        <p className="mt-8 text-mist max-w-2xl">
          Early AI programs, such as the Logic Theorist (1956), followed rules
          and logic written by people. This worked for clear problems, but it
          struggled with the messy real world.
        </p>

        <div className="mt-8">
          <BigLink to={PATHS.page14} text="MACHINES THAT LEARN" />
        </div>
      </section>

      <SourcesStrip sources={sources.map((s) => s.text)} />
    </ChapterLayout>
  );
}

export default CanMachinesThink;
