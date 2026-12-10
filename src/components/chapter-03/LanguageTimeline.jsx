import LanguageCard from './LanguageCard.jsx';

const LanguageTimeline = ({ page }) => {

    return (
        <section className="bg-[#F1EFE7] text-black p-6 md:p-12">

            <h2 className="text-4xl font-bold mb-10">
                {page.timelineTitle}
            </h2>

            {page.languages && page.languages.map((language, index) => (
                <LanguageCard
                key={language.id}
                language={language}
                index={index}
                />
))}
        </section>
    );
}

export default LanguageTimeline;