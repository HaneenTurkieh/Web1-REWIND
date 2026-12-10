const Page8Intro = ({ page }) => {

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
                <div className="w-full md:w-2/3">
                  <p className="text-blue-700 text-xs font-mono mb-6">{page.introLabel}</p>
                  <h1 className="text-5xl md:text-7xl lg:text-9xl font-bold leading-none">{page.title}
                    <br />
                    {page.secondTitle}
                    <br />
                     <span className="text-blue-700">{page.highlightTitle}</span>
                  </h1>
                  <p className="mt-8 text-lg leading-relaxed">{page.description}</p>
                  <div className="flex flex-col md:flex-row justify-between mt-8 md:pr-8">
                    {page.features && page.features.map((feature) => (
                        <div key={feature.id} className="bg-gray-200 w-full md:w-[32%] p-4 mb-3">
                            <h3 className="text-blue-700 text-xs font-mono font-bold">{feature.title}</h3>
                            <p className="text-sm font-bold mt-3">{feature.description}</p>
                        </div>))}
                  </div>
                </div>
              

            <div className="w-full md:w-1/3">
            {page.pioneer && (
                <div className="border border-gray-300 p-4">
                    <img
                    src={page.pioneer.image}
                    alt={page.pioneer.name}
                    className="w-full"
                    />
                    <p className="text-blue-700 text-xs font-mono mt-4">{page.pioneer.title}</p>
                    <h2 className="text-2xl font-bold mt-2">{page.pioneer.name}</h2>
                    <p className="text-gray-500 text-sm">{page.pioneer.years}</p>
                    <p className="text-sm mt-4">{page.pioneer.description}</p>
                </div>)}
            </div>
        
        
        
        
        </div>

    </section>
    );
}

export default Page8Intro;