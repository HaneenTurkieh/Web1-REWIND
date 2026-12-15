import { Link } from "react-router";

const Page7Ending = ({ page, next }) => {

    return (
        <section className="bg-[#0C1C2C] text-white text-center p-6 md:p-12">

            <p className="text-blue-400 text-xs font-mono mt-12">
                {page.endingLabel}
            </p>

            <h2 className="text-3xl md:text-5xl font-bold mt-6">
                {page.endingTitle}
            </h2>

            <Link to={next} className="inline-block bg-blue-600 text-white font-mono text-sm font-bold p-5 mt-8 mb-12">
                {page.endingButton}
            </Link>

        </section>
    );
}

export default Page7Ending;