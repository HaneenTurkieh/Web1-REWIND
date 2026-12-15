// One place for every page path in the site.
// They are listed in the order of the journey (page 01 to page 15).

export const ROUTES = {
  home: "/",

  // Chapter 01 - The Origin
  ch1Page1: "/",
  ch1Page2: "/chapter-01/before-the-computer",
  ch1Page3: "/chapter-01/electronic-era",

  // Chapter 02 - The Hardware Revolution
  ch2Page1: "/chapter-02/hardware-evolution",
  ch2Page2: "/chapter-02/microprocessor",
  ch2Page3: "/chapter-02/embedded-systems",

  // Chapter 03 - The Language of Machines
  ch3Page1: "/chapter-03/page7",
  ch3Page2: "/chapter-03/page8",
  ch3Page3: "/chapter-03/page9",

  // Chapter 04 - The Connected World
  ch4Page1: "/chapter-04/page10",
  ch4Page2: "/chapter-04/page11",
  ch4Page3: "/chapter-04/page12",

  // Chapter 05 - The Intelligent Era
  ch5Page1: "/chapter-5/can-machines-think",
  ch5Page2: "/chapter-5/machines-that-learn",
  ch5Page3: "/chapter-5/the-generative-era",
};

// The first page of each chapter (used by the chapter cards on the home page).
export const CHAPTER_START = {
  "chapter-01": ROUTES.ch1Page2,
  "chapter-02": ROUTES.ch2Page1,
  "chapter-03": ROUTES.ch3Page1,
  "chapter-04": ROUTES.ch4Page1,
  "chapter-05": ROUTES.ch5Page1,
};

