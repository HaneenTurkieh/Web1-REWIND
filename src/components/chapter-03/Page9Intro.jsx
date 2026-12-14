const Page9Intro = ({ page }) => {
    return (
        <section className="bg-[#F1EFE7] text-black p-6 md:p-12">

            <div className="flex justify-between items-center border-b border-gray-300 pb-6 text-xs font-mono">
                <div className="flex items-center">
                    <span className="w-2 h-2 bg-blue-700 mr-2"></span>
                    <span>{page.roomTitle}</span>
                </div>
                <span>{page.archiveTitle}</span>
            </div>

            <div className="flex flex-col md:flex-row justify-between mt-12">
                <div className="w-full md:w-[55%]">
                    <p className="text-blue-700 text-xs font-mono mb-6">{page.introLabel}</p>
                    <h1 className="text-5xl md:text-6xl lg:text-8xl font-bold leading-none">
                        {page.title}
                        <br />
                        {page.secondTitle}
                        <br />
                        <span className="text-blue-700">
                            {page.highlightTitle}
                        </span>
                    </h1>
                    <p className="text-lg mt-8">{page.description}</p>
                    <p className="text-sm mt-4 leading-relaxed">{page.secondDescription}</p>
                </div>

                <div className="w-full md:w-[40%] mt-8 md:mt-0">
                    {page.codeSamples && page.codeSamples.map((sample) => (
                        <div key={sample.id}className="border border-gray-300 p-5 mb-4">
                            <h3 className="text-blue-700 font-bold">{sample.name}</h3>
                            <p className="text-xs font-mono mt-2">{sample.category}</p>
                            <p className="bg-gray-200 text-blue-700 font-mono text-sm p-4 mt-4">{sample.code}</p>
                            <p className="text-sm mt-4">{sample.description}</p>
                        </div>))}
                </div>
            </div>
        </section>
    );}
export default Page9Intro;