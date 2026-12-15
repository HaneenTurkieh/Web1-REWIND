const LanguageCard = ({ language, index }) => {

    return (
        <div className={`border border-gray-300 p-6 mb-6 w-full md:w-[70%]
            ${index === 1 ? "md:ml-[10%]" : ""}
            ${index === 2 ? "md:ml-[20%]" : ""}
            ${index === 3 ? "md:ml-[30%]" : ""}`}>

            <p className="text-blue-700 font-bold">
                {language.year}
            </p>

            <h2 className="text-4xl font-bold mt-2">
                {language.name}
            </h2>

            <p className="text-blue-700 text-xs font-mono mt-2">
                {language.category}
            </p>

            <p className="text-sm mt-4">
                {language.description}
            </p>
            <div className="bg-[#0C1C2C] p-4 mt-4">
                <p className="text-gray-400 text-xs mb-2">
                    {language.exampleTitle}
                </p>
                <p className="text-blue-300 font-mono text-sm">{language.example}</p>
            </div>

        </div>
    );
}

export default LanguageCard;