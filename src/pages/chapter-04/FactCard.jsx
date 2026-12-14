import { useState } from "react";

function FactCard({ title, image, fact, credit, source, license }) {

    const [showFact, setShowFact] = useState(false);

    function handleClick() {
        setShowFact(!showFact);
    }

    return (
        <div className="bg-[#D2D6D7] rounded-2xl p-3">

            <button
                type="button"
                onClick={handleClick}
                aria-expanded={showFact}
                className="w-full text-left cursor-pointer"
            >
                <img
                    src={image}
                    alt={title}
                    className="w-full h-56 object-cover rounded-xl"
                />

                <h3 className="font-bold text-lg mt-3">
                    {title}
                </h3>

                <p className="text-sm text-gray-600 mt-2">
                    {showFact ? "Click to hide -" : "Click to explore +"}
                </p>
            </button>

            {showFact && (
                <p className="mt-3 text-gray-700">
                    {fact}
                </p>
            )}

            <div className="text-xs text-gray-600 mt-3">
                <a href={source} className="underline">
                    {credit}
                </a>

                {license && (
                    <a href={license} className="ml-2 underline">
                        CC BY-SA 3.0
                    </a>
                )}
            </div>

        </div>
    );
}

export default FactCard;