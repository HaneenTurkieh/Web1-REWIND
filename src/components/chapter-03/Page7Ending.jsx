const Page7Ending = ({ page }) => {

    return (
        <section className="bg-[#0C1C2C] text-white text-center p-6 md:p-12">

            <p className="text-blue-400 text-xs font-mono mt-12">
                {page.endingLabel}
            </p>

            <h2 className="text-3xl md:text-5xl font-bold mt-6">
                {page.endingTitle}
            </h2>

            <button className="bg-blue-600 text-white font-mono text-sm font-bold p-5 mt-8 mb-12">
                {page.endingButton}
            </button>

        </section>
    );
}

export default Page7Ending;