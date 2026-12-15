import { useState, useEffect } from "react";
import ChapterCards from "./components/ChapterCards.jsx";
import ImageCredit from "./components/ImageCredit.jsx";

function Page12() {
    const [page, setPage] = useState({});
    const [error, setError] = useState("");

    // get the data of this page from the mock API
    useEffect(() => {
        const fetchData = async () => {
            try {
                const response = await fetch(
                    "https://6b074b9758419b87a4381ec0.mockapi.io/api/v1/artifacts/12"
                );
                if (!response.ok) throw new Error("API error: " + response.status);
                const data = await response.json();
                setPage(data);
            } catch (err) {
                setError(err.message);
            }
        };

        fetchData();
    }, []);

    // the list of records of this page (empty until the data arrives)
    const items = page.records || [];
    const intro = items.find((i) => i.type === "intro");
    const image = items.find((i) => i.type === "image");
    const story = items.find((i) => i.type === "story");
    const timeline = items.filter((i) => i.type === "timeline");
    const cardsIntro = items.find((i) => i.type === "cards-intro");
    const cards = items.filter((i) => i.type === "card");
    const closing = items.find((i) => i.type === "closing");

    return (
        <div className="min-h-screen bg-[#E8EAE5] text-black p-4 md:p-6">

            <div className="max-w-6xl mx-auto">

                <div className="flex justify-between border-b pb-4 text-sm">
                    <span>REWIND / 04</span>
                    <span>PAGE 12</span>
                </div>

                {error && <p role="alert" className="mt-4 text-red-700">{error}</p>}

                <p className="mt-8 text-gray-600">
                    THE CONNECTED WORLD / {intro?.year}
                </p>

                <h1 className="text-3xl md:text-4xl font-bold mt-4 mb-6">
                    {intro?.title}
                </h1>

                <p className="mb-8 text-gray-700">
                    {intro?.description}
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">

                    <div>
                        <img
                            src={image?.image}
                            alt="Original iPhone 2007"
                            className="w-full h-56 md:h-80 object-contain bg-[#D2D6D7] rounded-2xl"
                        />

                        <p className="text-sm text-gray-600 mt-2">
                            {image?.title}
                        </p>

                        <ImageCredit text={image?.description} />
                    </div>

                    <div>
                        <h2 className="text-xl md:text-2xl font-bold mb-4">
                            {story?.title}
                        </h2>

                        {story?.description.split("\n\n").map((paragraph) => (
                            <p key={paragraph} className="text-gray-700 mb-4 last:mb-0">
                                {paragraph}
                            </p>
                        ))}
                    </div>

                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-10">

                    {timeline.map((event) => (
                        <div key={event.title} className="border-t pt-4">
                            <h2 className="text-3xl font-bold">{event.year}</h2>
                            <h3 className="font-semibold">{event.title}</h3>
                            <p>{event.description}</p>
                        </div>
                    ))}

                </div>

                <ChapterCards intro={cardsIntro} cards={cards} />

                <div className="bg-black text-white rounded-2xl p-5 md:p-8 mt-10">

                    <p className="text-sm text-gray-400 mb-3">
                        THE NEXT CHAPTER
                    </p>

                    <h2 className="text-2xl md:text-3xl font-bold mb-4">
                        {closing?.title}
                    </h2>

                    <p>{closing?.description}</p>

                </div>

            </div>

        </div>
    );
}

export default Page12;