// Text and lists for page 14 - Machines That Learn

// Rules written by a person. "evaded" = how spammers get around the rule.
export const rules = [
  { id: 1, rule: "IF sender contains 'bank_transfer' THEN mark as spam", evaded: "" },
  {
    id: 2,
    rule: "IF text contains 'VIAGRA' THEN mark as spam",
    evaded: "Spammers write 'V1AGRA' or 'V I A G R A'.",
  },
  {
    id: 3,
    rule: "IF most letters are CAPITALS and text contains 'FREE' THEN mark as spam",
    evaded: "Spammers hide the words inside images.",
  },
];

// 12 labelled training examples (made up, only to explain the idea)
export const examples = [
  { file: "msg_001", isSpam: true },
  { file: "msg_002", isSpam: false },
  { file: "msg_003", isSpam: false },
  { file: "msg_004", isSpam: true },
  { file: "msg_005", isSpam: false },
  { file: "msg_006", isSpam: true },
  { file: "msg_007", isSpam: true },
  { file: "msg_008", isSpam: false },
  { file: "msg_009", isSpam: false },
  { file: "msg_010", isSpam: true },
  { file: "msg_011", isSpam: false },
  { file: "msg_012", isSpam: true },
];

// The three steps of the demo
export const stages = [
  {
    id: "data",
    number: "01",
    name: "DATA",
    title: "STEP 1: TRAINING EXAMPLES",
    text: "We collect many examples and a person labels each one, for example 'spam' or 'not spam'. The computer does not get any rules.",
  },
  {
    id: "learning",
    number: "02",
    name: "LEARNING",
    title: "STEP 2: PATTERN LEARNING",
    text: "The model changes many internal numbers, called parameters, so its guesses on the training examples get closer to the correct labels. It is finding patterns, not memorizing.",
  },
  {
    id: "prediction",
    number: "03",
    name: "PREDICTION",
    title: "STEP 3: PREDICTION",
    text: "When a new message arrives that the model has never seen, it uses the patterns it learned to guess a label.",
  },
];

export const everydayUses = [
  { id: 1, name: "Spam filters", text: "Sort junk email from real email." },
  { id: 2, name: "Photo recognition", text: "Find faces or objects in pictures." },
  { id: 3, name: "Recommendations", text: "Suggest videos, songs or products." },
  { id: 4, name: "Translation and voice", text: "Turn speech into text and one language into another." },
];

export const history = [
  {
    year: "1958",
    tag: "THE PERCEPTRON",
    text: "Frank Rosenblatt describes the perceptron, an early model that learned by adjusting numbers (weights) after its mistakes.",
    note: "It was one of the first machines that learned from examples instead of following fixed rules.",
    accent: false,
  },
  {
    year: "2010s",
    tag: "DATA AND POWER",
    text: "Huge collections of data and much faster processors make big neural networks practical.",
    note: "This is the moment when machine learning leaves the lab and enters everyday apps.",
    accent: true,
  },
];

export const sources = [
  "Rosenblatt, F. (1958) The perceptron, Psychological Review 65(6)",
  "LeCun, Y., Bengio, Y., Hinton, G. (2015) Deep learning, Nature 521",
];
