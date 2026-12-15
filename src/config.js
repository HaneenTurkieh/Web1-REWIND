// All the paths and shared text of Chapter 05 live here.
// The real paths come from src/routes.js (the routes of the whole site).
import { ROUTES } from "./routes.js";

export const PATHS = {
  journeyMap: ROUTES.home, // the journey map on the home page
  chapter4End: ROUTES.ch4Page3, // last page of Chapter 04
  page13: ROUTES.ch5Page1,
  page14: ROUTES.ch5Page2,
  page15: ROUTES.ch5Page3,
};

export const CHAPTER_TITLE = "CH 05 - THE INTELLIGENT ERA";
export const TOTAL_PAGES = 15;

// Links shown in the top menu
export const NAV_LINKS = [
  { label: "HOME", to: "/" },
  { label: "JOURNEY", to: PATHS.journeyMap },
  { label: "CHAPTERS", to: "/" },
  { label: "SOURCES", to: "/" },
];
