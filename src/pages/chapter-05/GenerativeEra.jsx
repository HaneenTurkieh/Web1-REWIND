import { useState, useEffect } from "react";
import { Link } from "react-router";
import ChapterLayout from "../../components/chapter-05/ChapterLayout.jsx";
import SectionLabel from "../../components/chapter-05/SectionLabel.jsx";
import SourcesStrip from "../../components/chapter-05/SourcesStrip.jsx";
import usePageTitle from "../../hooks/chapter-05/usePageTitle.js";
import { PATHS } from "../../config.js";

const API_URL =
  "https://6b07db9358419b87a438af78.mockapi.io/api/v1/artifacts2?chapterId=5";
const PAGE = "15";

function GenerativeEra() {
  usePageTitle("The Generative Era");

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

  const steps = items.filter((i) => i.type === "step");
  const strengths = items.filter((i) => i.type === "strength");
  const limits = items.filter((i) => i.type === "limit");
  const openQuestions = items.filter((i) => i.type === "question");
  const closing = items.find((i) => i.type === "closing");
  const sources = items.filter((i) => i.type === "source");

  return (
    <ChapterLayout
      page={15}
      prev={{ label: "MACHINES THAT LEARN", to: PATHS.page14 }}
    >
      {/* Hero */}
      <section className="pt-12 pb-16">
        <p className="font-label text-xs tracking-widest text-mist uppercase">
          Room 15 - now // machines that make things
        </p>
        <h1 className="mt-6 font-display font-bold uppercase leading-none tracking-tight text-6xl sm:text-8xl lg:text-9xl">
          The generative{" "}
          <span className="font-accent italic font-normal normal-case text-violet">
            era.
          </span>
        </h1>
        <p className="mt-10 text-xl text-snow max-w-3xl">
          Better learning methods and much more computing power let models do
          more than recognise things. They can now write text, draw pictures and
          produce code, and that brings new possibilities and new
          responsibilities.
        </p>
      </section>

      {/* Three steps */}
      <section>
        <SectionLabel text="From deep learning to generative AI" />
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {steps.map((step) => (
            <article key={step.id} className="bg-panel rounded-2xl shadow-sm p-6">
              <p className="font-display font-bold text-6xl text-violet leading-none">
                {step.tag}
              </p>
              <h2 className="mt-4 font-label text-sm font-bold tracking-widest">
                {step.name}
              </h2>
              <p className="mt-3 text-mist">{step.text}</p>
            </article>
          ))}
        </div>
      </section>

      {/* Strengths and limits */}
      <section className="mt-24">
        <SectionLabel text="Strengths and limits" />
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-panel rounded-2xl shadow-sm p-6">
            <h2 className="font-label text-sm font-bold tracking-widest text-violet">
              WHAT IT CAN HELP WITH
            </h2>
            <ul className="mt-4 flex flex-col gap-3">
              {strengths.map((item, index) => (
                <li key={item.id} className="flex gap-4">
                  <span className="font-label text-xs text-mist pt-1">
                    0{index + 1}
                  </span>
                  <span>{item.text}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-panel rounded-2xl shadow-sm p-6">
            <h2 className="font-label text-sm font-bold tracking-widest text-alert">
              WHERE IT FALLS SHORT
            </h2>
            <ul className="mt-4 flex flex-col gap-3">
              {limits.map((item, index) => (
                <li key={item.id} className="flex gap-4">
                  <span className="font-label text-xs text-mist pt-1">
                    0{index + 1}
                  </span>
                  <span>{item.text}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <p className="mt-8 text-mist max-w-3xl">
          <span className="font-label text-xs font-bold tracking-widest text-snow">
            USE IT RESPONSIBLY:{" "}
          </span>
          check important facts, credit your sources, protect personal data, and
          keep people responsible for important decisions.
        </p>
      </section>

      {/* Open questions */}
      <section className="mt-24">
        <SectionLabel text="Questions we cannot answer yet" />
        <div className="flex flex-col">
          {openQuestions.map((question) => (
            <div
              key={question.id}
              className="py-6 border-b border-line flex flex-col md:flex-row md:items-baseline gap-2 md:gap-8"
            >
              <span className="font-label text-xs text-mist md:w-48">
                {question.label}
              </span>
              <p className="font-display font-bold uppercase text-3xl sm:text-4xl">
                {question.before}{" "}
                <span className="font-accent italic font-normal normal-case text-violet">
                  {question.accent}
                </span>
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Closing of REWIND */}
      <section className="mt-24 bg-panel rounded-2xl shadow-sm px-6 py-16 sm:px-10 text-center">
        <p className="font-label text-xs tracking-widest text-mist">
          END OF THE JOURNEY
        </p>
        <p className="mt-6 mx-auto max-w-3xl font-accent italic text-3xl sm:text-5xl leading-snug">
          {closing?.text}
        </p>
        <Link
          to={PATHS.journeyMap}
          className="mt-10 inline-block bg-snow text-ink font-label text-sm font-bold tracking-widest px-8 py-4 rounded-lg hover:bg-violet focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-snow"
        >
          RETURN TO THE BEGINNING
        </Link>
      </section>

      <SourcesStrip sources={sources.map((s) => s.text)} />
    </ChapterLayout>
  );
}

export default GenerativeEra;
