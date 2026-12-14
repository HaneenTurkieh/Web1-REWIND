import { useEffect } from "react";
import { useLocation } from "react-router";

// Scrolls to the top of the window every time the URL path changes.
function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}

export default ScrollToTop;
