// Text and lists for page 15 - The Generative Era

export const steps = [
  {
    id: 1,
    tag: "2010s",
    name: "DEEP LEARNING",
    text: "Neural networks with many layers, trained on huge amounts of data with powerful processors, get very good at recognising images, speech and language.",
  },
  {
    id: 2,
    tag: "2017",
    name: "THE TRANSFORMER",
    text: "Google researchers publish \"Attention Is All You Need\", which introduces the Transformer design. It is the base of many of today's language models.",
  },
  {
    id: 3,
    tag: "TODAY",
    name: "GENERATIVE AI",
    text: "Generative AI systems learn patterns from very large collections of text, images, sound or code, and use them to produce new content when we ask.",
  },
];

export const strengths = [
  "Translating and summarising information in many languages.",
  "Making software tools easier to use through plain-language chat.",
  "Helping people learn, practise and ask questions at their own pace.",
  "Speeding up research, data cleaning and creative work.",
];

export const limits = [
  "It can state false or invented things in a confident voice (hallucination).",
  "It can copy and repeat the biases found in the data it learned from.",
  "It often hides where its knowledge came from and whose work it used.",
  "Training and running big models needs a lot of electricity.",
];

export const openQuestions = [
  { id: 1, label: "01 / RESPONSIBILITY", before: "Who is responsible when a machine is", accent: "wrong?" },
  { id: 2, label: "02 / LIMITS", before: "What should never be", accent: "automated?" },
  { id: 3, label: "03 / TRUTH", before: "How will we know what is", accent: "true?" },
  { id: 4, label: "04 / POWER", before: "Who gets to", accent: "decide?" },
];

export const closingText =
  "From the first mechanical ideas to machines that learn, every technological revolution began with a question. Computing continues to evolve. The next chapter has yet to be written.";

export const sources = [
  "Vaswani, A. et al. (2017) Attention Is All You Need, NeurIPS",
  "LeCun, Y., Bengio, Y., Hinton, G. (2015) Deep learning, Nature 521",
];
