import { useState } from 'react';

const LanguageComparison = ({ page }) => {
    const [selected, setSelected] = useState(0);
    return (
        <section className="bg-[#F1EFE7] text-black p-6 md:p-12">
            <p className="text-blue-700 text-xs font-mono mb-4">{page.comparisonLabel}</p>
            <h2 className="text-4xl font-bold mb-8">{page.comparisonTitle}</h2>

            {page.comparison && (
                <div>
                    <div className="flex flex-col md:flex-row">
                        {page.comparison.map((language, index) => (
                            <button
                                key={language.id}
                                onClick={() => setSelected(index)}
                                className={`w-full md:w-1/2 p-6 text-2xl font-bold
                                ${selected === index ? "bg-blue-700 text-white" : "bg-gray-200 text-black"}`}
                            >
                                {language.name} · {language.year}
                            </button>
                        ))}
                    </div>
                    <div className="bg-[#0C1C2C] text-white p-6 md:p-12 flex flex-col md:flex-row justify-between">
                        <div className="w-full md:w-1/2 bg-[#071321] p-6">
                            <p className="text-blue-300 text-xs mb-4">{page.comparison[selected].codeTitle}</p>
                            <p className="font-mono text-lg">{page.comparison[selected].code}</p>
                            <p className="text-blue-300 mt-6">{page.comparison[selected].output}</p>
                        </div>
                        <div className="w-full md:w-[45%] mt-6 md:mt-0">
                            <h3 className="text-2xl font-bold">{page.comparison[selected].creator}</h3>
                            <p className="text-gray-300 mt-4">{page.comparison[selected].description}</p>
                        </div>
                    </div>
                </div>
            )}
        </section>
    );
}
export default LanguageComparison;