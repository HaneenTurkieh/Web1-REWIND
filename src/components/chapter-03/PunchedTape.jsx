const PunchedTape = ({ page }) => {

    return (
        <section className="bg-[#F1EFE7] text-black p-6 md:p-12">

            <div className="flex flex-col md:flex-row">

                <div className="w-full md:w-[60%]">
                    <img className="w-full" src={page.tapeImage} alt="Punched paper tape"/>
                    <p className="bg-gray-800 text-white text-xs font-mono p-3">{page.tapeImageCaption}</p>
                </div>

                <div className="w-full md:w-[40%] md:pl-12 mt-8 md:mt-0">
                    <p className="text-blue-700 text-xs font-mono">{page.tapeLabel}</p>
                    <h2 className="text-3xl font-bold mt-4">{page.tapeTitle}</h2>
                    <p className="mt-6 text-lg leading-relaxed">{page.tapeDescription}</p>
                    <p className="mt-4 text-sm leading-relaxed">{page.tapeDetails}</p>
                    <div className="bg-gray-200 p-5 mt-6">
                        <h3 className="text-blue-700 font-mono font-bold text-xs">{page.tapeFactTitle}</h3>
                        <p className="text-sm mt-3"> {page.tapeFact}</p>
                    </div>
                </div>

            </div>

        </section>
    );
}

export default PunchedTape;