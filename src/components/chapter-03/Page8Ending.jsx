import { Link } from "react-router";

const Page8Ending = ({ page, next }) => {

    return (
        <section className="bg-[#0C1C2C] text-white p-6 md:p-12">

            {page.ending && (
                <div>
                    <p className="text-blue-300 text-xs font-mono mb-6">{page.ending.label}</p>
                    <h2 className="text-4xl md:text-6xl font-bold">{page.ending.title}
                    <br />
                    {page.ending.secondTitle}
                    </h2>
                    
                    <p className="mt-6 text-gray-300">{page.ending.description}</p>

                    <Link to={next} className="inline-block bg-[#F1EFE7] text-black font-bold p-4 mt-8">
                        {page.ending.buttonText}
                    </Link>

                </div>
            )}

        </section>
    );
}

export default Page8Ending;