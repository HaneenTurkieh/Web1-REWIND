import FactCard from "./FactCard.jsx";

function ChapterCards() {
    return (
        <div className="mt-10">

            <h2 className="text-2xl font-bold mb-2">
                EXPLORE THE CONNECTED WORLD
            </h2>

            <p className="text-gray-600 mb-6">
                Click on each image to discover a historical fact.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

                <FactCard
                    title="Personal Computing"
                    image="https://upload.wikimedia.org/wikipedia/commons/0/05/Macintosh_128k_computer%2C_January_1984%2C_by_Bernard_Gotfryd_-_%28cropped_to_remove_individual%29.jpg"
                    fact="The Macintosh helped popularize graphical user interfaces in 1984."
                    credit="Photo: Bernard Gotfryd"
                    source="https://commons.wikimedia.org/wiki/File:Macintosh_128k_computer,_January_1984,_by_Bernard_Gotfryd_-_(cropped_to_remove_individual).jpg"
                />

                <FactCard
                    title="Early Web"
                    image="https://upload.wikimedia.org/wikipedia/commons/d/d1/First_Web_Server.jpg"
                    fact="The World Wide Web was invented at CERN in 1989."
                    credit="Photo: Coolcaesar"
                    source="https://commons.wikimedia.org/wiki/File:First_Web_Server.jpg"
                    license="https://creativecommons.org/licenses/by-sa/3.0/"
                />

                <FactCard
                    title="Mobile Computing"
                    image="https://upload.wikimedia.org/wikipedia/commons/d/dc/IPhone.jpg"
                    fact="The original iPhone was introduced in January 2007."
                    credit="Photo: Aido2002"
                    source="https://commons.wikimedia.org/wiki/File:IPhone.jpg"
                    license="https://creativecommons.org/licenses/by-sa/3.0/"
                />

            </div>

        </div>
    );
}

export default ChapterCards;