import FactCard from "./FactCard.jsx";

// The API gives the title, image and fact of each card.
// The photo credits are not in the API, so they stay here (matched by card title).
const CREDITS = {
    "Personal Computing": {
        credit: "Photo: Bernard Gotfryd",
        source: "https://commons.wikimedia.org/wiki/File:Macintosh_128k_computer,_January_1984,_by_Bernard_Gotfryd_-_(cropped_to_remove_individual).jpg",
    },
    "Early Web": {
        credit: "Photo: Coolcaesar",
        source: "https://commons.wikimedia.org/wiki/File:First_Web_Server.jpg",
        license: "https://creativecommons.org/licenses/by-sa/3.0/",
    },
    "Mobile Computing": {
        credit: "Photo: Aido2002",
        source: "https://commons.wikimedia.org/wiki/File:IPhone.jpg",
        license: "https://creativecommons.org/licenses/by-sa/3.0/",
    },
};

function ChapterCards({ intro, cards = [] }) {
    return (
        <div className="mt-10">

            <h2 className="text-2xl font-bold mb-2">
                {intro?.title}
            </h2>

            <p className="text-gray-600 mb-6">
                {intro?.description}
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

                {cards.map((card) => (
                    <FactCard
                        key={card.title}
                        title={card.title}
                        image={card.image}
                        fact={card.description}
                        {...CREDITS[card.title]}
                    />
                ))}

            </div>

        </div>
    );
}

export default ChapterCards;
