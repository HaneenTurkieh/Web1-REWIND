import { useState } from "react";

function useToggle() {

    const [showFact, setShowFact] = useState(false);

    function handleClick() {
        setShowFact(!showFact);
    }

    return { showFact, handleClick };
}

export default useToggle;