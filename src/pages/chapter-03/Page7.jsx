import { useState, useEffect } from 'react';


function Page7() {

    const [page, setPage] = useState({});

    const fetchData = async () => {
    const response = await fetch("https://6b074b9758419b87a4381ec0.mockapi.io/api/v1/pages/1");
    const data = await response.json();
    setPage(data);
    }

    useEffect(() => {
      fetchData();
    }, []);
    
    return (
    <section className="relative bg-[#0C1C2C] md:h-screen text-white p-6 md:p-12">
      <div className="absolute top-1/3 left-0 w-full font-mono font-bold text-[20px] md:text-[70px] lg:text-[160px] leading-none z-0">
       <p className="text-[#193653]">0100101011010010</p>
       <p className="text-[#263B50]">1011000100101101</p>
      </div>

      <div className="flex justify-between items-center border-b border-gray-700 pb-6 text-xs font-mono">
        <div className="flex items-center">
          <span className="w-2 h-2 bg-blue-500 mr-2"></span>
          <span>{page.roomTitle}</span>
          </div>
        <span className="text-gray-400">{page.archiveTitle}</span>
      </div>

      <div className="relative z-10 flex flex-col md:flex-row justify-between mt-16">
        <div className="w-full md:w-2/3 md:pr-12">
          <p className="mt-16 mb-4 text-blue-400 text-xs font-mono">{page.epoch}</p>
          <h1 className="text-4xl md:text-5xl lg:text-7xl font-bold leading-none">{page.title}</h1>
          <p className="mt-6 text-lg text-gray-300 leading-relaxed">{page.description}</p>
        </div>

        <div className="w-full md:w-1/3 flex flex-col justify-center mt-8 md:mt-0">
          <h2 className="text-blue-400 text-xs font-mono mb-4">{page.historicalTitle}</h2>
          <p className="text-gray-300 text-base leading-relaxed">{page.historicalDescription}</p>
         </div>
      </div>

      <div className="relative z-10 flex justify-end mt-12">
        <span className="text-gray-400 text-xs font-mono">{page.pageNumber}</span>
      </div>
    </section>
  );
}

export default Page7;
