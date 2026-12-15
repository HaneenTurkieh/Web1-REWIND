import { Link } from "react-router";

const Page9Ending = ({ page, next }) => {

    return (
        <section className="bg-[#E5E3DA] p-6 md:p-12">
            {page.ending && (
                <div className="bg-[#F1EFE7] p-6 md:p-12 flex flex-col md:flex-row justify-between items-center">
                    <div className="w-full md:w-[65%]">
                        <p className="text-blue-700 text-xs font-mono mb-6">{page.ending.label}</p>
                        <h2 className="text-3xl md:text-5xl font-bold">{page.ending.title}</h2>
                        <h2 className="text-3xl md:text-5xl font-bold mt-4">{page.ending.secondTitle}</h2>
                        <p className="text-sm mt-6 leading-relaxed">{page.ending.description}</p>
                    </div>
                    <Link to={next} className="inline-block bg-blue-700 text-white font-bold p-5 mt-6">{page.ending.buttonText}</Link>
                </div>
            )}
        </section>
    );
}

export default Page9Ending;