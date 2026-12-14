import { useState, useEffect } from "react";
import ChapterLayout from "../../components/chapter-05/ChapterLayout.jsx";
import SectionLabel from "../../components/chapter-05/SectionLabel.jsx";
import TimelineCard from "../../components/chapter-05/TimelineCard.jsx";
import StagePanel from "../../components/chapter-05/StagePanel.jsx";
import NeuralNetSketch from "../../components/chapter-05/NeuralNetSketch.jsx";
import BigLink from "../../components/chapter-05/BigLink.jsx";
import SourcesStrip from "../../components/chapter-05/SourcesStrip.jsx";
import usePageTitle from "../../hooks/chapter-05/usePageTitle.js";
import { PATHS } from "../../config.js";

const API_URL =
  "https://6b07db9358419b87a438af78.mockapi.io/api/v1/artifacts2?chapterId=5";
const PAGE = "14";

function MachinesThatLearn() {
  usePageTitle("Machines That Learn");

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

  const rules = items.filter((i) => i.type === "rule");
  const examples = items.filter((i) => i.type === "example");
  const stages = items.filter((i) => i.type === "stage");
  const everydayUses = items.filter((i) => i.type === "everydayUse");
  const history = items.filter((i) => i.type === "timeline");
  const sources = items.filter((i) => i.type === "source");

  // the name of the step that is shown now: "DATA", "LEARNING" or "PREDICTION"
  const [activeStage, setActiveStage] = useState("DATA");

  // find the full object of the active step
  const currentStage = stages.find((stage) => stage.name === activeStage);

  return (
    <ChapterLayout
      page={14}
      prev={{ label: "CAN MACHINES THINK?", to: PATHS.page13 }}
      next={{ label: "THE GENERATIVE ERA", to: PATHS.page15 }}
    >
      {/* Hero */}
      <section className="pt-12 pb-16">
        <p className="font-label text-xs tracking-widest text-mist uppercase">
          Room 14 - 1958 to today // learning from examples
        </p>
        <h1 className="mt-6 font-display font-bold uppercase leading-none tracking-tight text-5xl sm:text-7xl lg:text-9xl">
          From rules to{" "}
          <span className="font-accent italic font-normal normal-case text-violet">
            patterns.
          </span>
        </h1>
        <p className="mt-10 text-xl text-snow max-w-3xl">
          Writing every rule by hand is slow and fragile. Instead of writing
          the rules, we show the computer many labelled examples and let it find
          the patterns itself. This is machine learning.
        </p>
      </section>

      {/* Rules versus examples */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-panel rounded-2xl shadow-sm p-6">
          <p className="font-label text-xs font-bold tracking-widest">
            PARADIGM A: RULES
          </p>
          <p className="mt-2 text-mist">
            A person writes the logic. It fails when the input changes a little.
          </p>
          <div className="mt-6 flex flex-col gap-4">
            {rules.map((item) => (
              <div key={item.id} className="bg-ink rounded p-4">
                <p className="font-label text-sm">
                  {item.order}. {item.text}
                </p>
                {item.evaded && (
                  <p className="mt-2 font-label text-xs text-alert">
                    Evaded: {item.evaded}
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>

        <div className="bg-panel rounded-2xl shadow-sm p-6">
          <p className="font-label text-xs font-bold tracking-widest">
            PARADIGM B: PATTERNS
          </p>
          <p className="mt-2 text-mist">
            We give labelled examples, and the model finds the pattern.
          </p>
          <div className="mt-6 grid grid-cols-2 sm:grid-cols-3 gap-3">
            {examples.map((example) => (
              <div
                key={example.id}
                className="bg-ink rounded p-3 flex flex-col gap-2"
              >
                <span className="font-label text-xs text-mist">
                  {example.file}.eml
                </span>
                <span
                  className={
                    "self-start font-label text-xs font-bold px-2 py-1 rounded " +
                    (example.isSpam
                      ? "bg-violet text-ink"
                      : "bg-panel-soft text-snow")
                  }
                >
                  {example.isSpam ? "SPAM" : "NOT SPAM"}
                </span>
              </div>
            ))}
          </div>
          <p className="mt-4 font-label text-xs text-mist">
            ILLUSTRATIVE: these 12 examples are made up to explain the idea.
          </p>
        </div>
      </section>

      {/* The 3-step demo */}
      <section className="mt-24">
        <SectionLabel text="Exhibit // how a machine learns in three steps" />

        <div className="flex flex-col sm:flex-row gap-3" role="group" aria-label="Choose a step">
          {stages.map((stage) => (
            <button
              key={stage.id}
              onClick={() => setActiveStage(stage.name)}
              aria-pressed={activeStage === stage.name}
              className={
                "flex-1 text-left rounded-2xl border-2 p-4 shadow-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet " +
                (activeStage === stage.name
                  ? "border-violet bg-panel-soft text-snow"
                  : "border-line bg-panel text-mist hover:text-snow")
              }
            >
              <span className="block font-label text-xs">{stage.number}</span>
              <span className="block font-display font-bold text-3xl sm:text-4xl">
                {stage.name}
              </span>
            </button>
          ))}
        </div>

        <div className="mt-6 grid grid-cols-1 lg:grid-cols-3 gap-6">
          <StagePanel
            active={activeStage === "DATA"}
            title="LABELLED EXAMPLES"
            subtitle="Many examples, each with a label"
          >
            <div className="flex flex-col gap-2 items-center">
              <span className="bg-ink px-3 py-1 rounded font-label text-xs">
                msg_001.eml - SPAM
              </span>
              <span className="bg-ink px-3 py-1 rounded font-label text-xs">
                msg_002.eml - NOT SPAM
              </span>
              <span className="bg-ink px-3 py-1 rounded font-label text-xs">
                msg_003.eml - NOT SPAM
              </span>
            </div>
          </StagePanel>

          <StagePanel
            active={activeStage === "LEARNING"}
            title="A SIMPLE NEURAL NETWORK"
            subtitle="Concept drawing"
          >
            <NeuralNetSketch />
          </StagePanel>

          <StagePanel
            active={activeStage === "PREDICTION"}
            title="A NEW MESSAGE"
            subtitle="Illustrative guess, not a real model"
          >
            <div className="bg-ink rounded p-4 flex flex-col gap-3 items-start">
              <span className="font-label text-xs text-mist">
                UNSEEN MESSAGE
              </span>
              <span className="bg-violet text-ink font-label text-xs font-bold px-2 py-1 rounded">
                LIKELY SPAM
              </span>
            </div>
          </StagePanel>
        </div>

        <div className="mt-6 bg-panel rounded-2xl shadow-sm p-6" aria-live="polite">
          <p className="font-label text-xs font-bold tracking-widest text-violet">
            {currentStage?.title}
          </p>
          <p className="mt-3 text-lg">{currentStage?.text}</p>
        </div>
      </section>

      {/* Everyday uses */}
      <section className="mt-24">
        <SectionLabel text="Where you meet it every day" />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {everydayUses.map((use) => (
            <div key={use.id} className="bg-panel rounded-2xl shadow-sm p-6">
              <p className="font-display font-bold text-2xl uppercase break-words">
                {use.name}
              </p>
              <p className="mt-2 text-mist">{use.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* History */}
      <section className="mt-24">
        <SectionLabel text="Two moments" />
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {history.map((item, index) => (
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
        <div className="mt-12">
          <BigLink to={PATHS.page15} text="THE GENERATIVE ERA" />
        </div>
      </section>

      <SourcesStrip sources={sources.map((s) => s.text)} />
    </ChapterLayout>
  );
}

export default MachinesThatLearn;
