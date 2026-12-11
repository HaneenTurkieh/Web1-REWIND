import { useEffect } from "react";

// Custom hook: changes the browser tab title when a page opens.
function usePageTitle(title) {
  useEffect(() => {
    document.title = title + " | REWIND";
  }, [title]);
}

export default usePageTitle;
