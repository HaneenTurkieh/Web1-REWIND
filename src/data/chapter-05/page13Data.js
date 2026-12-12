// Text and lists for page 13 - Can Machines Think?

export const chapterIntro = {
  question:
    "How did we progress from machines following programmed rules to systems that learn patterns from data?",
  opening:
    "For decades, computers have followed instructions created by humans. But researchers began asking a much bigger question: could machines perform tasks associated with intelligence? Explore the origins of artificial intelligence, the rise of machine learning, and the technologies transforming our digital world today.",
};

export const timeline = [
  {
    year: "1950",
    tag: "TURING'S PAPER",
    text: "Alan Turing publishes \"Computing Machinery and Intelligence\" and describes the imitation game, later known as the Turing test.",
    note: "Turing guessed that in about fifty years a computer could play the game so well that an average judge would have no more than a 70% chance of picking the machine after five minutes of questions.",
    accent: false,
  },
  {
    year: "1956",
    tag: "DARTMOUTH WORKSHOP",
    text: "Researchers meet at Dartmouth College for a summer workshop. The 1955 proposal for it, by John McCarthy, Marvin Minsky, Nathaniel Rochester and Claude Shannon, introduced the term \"artificial intelligence\".",
    note: "Their starting idea: every part of learning, or any other feature of intelligence, could in principle be described so exactly that a machine could simulate it.",
    accent: true,
  },
];

// The three lines of the example rule (IF ... AND ... THEN ...)
export const ruleLines = [
  { word: "IF", text: "the email contains 'FREE PRIZE'" },
  { word: "AND", text: "the sender is unknown" },
  { word: "THEN", text: "mark it as spam" },
];

export const sources = [
  "Turing, A. M. (1950) Computing Machinery and Intelligence, Mind 59(236), pp. 433-460",
  "McCarthy, J., Minsky, M., Rochester, N., Shannon, C. (1955) A Proposal for the Dartmouth Summer Research Project on Artificial Intelligence",
];
