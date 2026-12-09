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
    <section className="relative overflow-hidden bg-[#0C1C2C] min-h-screen text-white p-12">
      <div className="absolute top-1/3 left-0 w-full pointer-events-none select-none font-mono font-bold text-[160px] leading-none opacity-10 z-0">
    <p className="text-blue-500 whitespace-nowrap">
        0100101011010010
    </p>

    <p className="text-gray-400 whitespace-nowrap">
        1011000100101101
    </p>

</div>
      <div className="flex justify-between items-center border-b border-white/10 pb-6 text-xs font-mono tracking-wider">
          <div className="flex items-center gap-2">
          <span className="w-2 h-2 bg-blue-500"></span>
          <span>{page.roomTitle}</span>
          </div>
          <span className="text-gray-400">{page.archiveTitle}</span>
      </div>
      <div className="relative z-10 grid grid-cols-1 md:grid-cols-3 gap-12 mt-16">
        <div className="md:col-span-2">
          <p className="mt-16 mb-4 text-blue-400 text-xs font-mono tracking-widest">{page.epoch}</p>
          <h1 className="text-7xl font-bold uppercase leading-none max-w-2xl">{page.title}</h1>
          <p className="mt-6 text-lg text-gray-300 leading-relaxed max-w-xl">{page.description}</p>
        </div>

      <div className="flex flex-col justify-center">
        <h2 className="text-blue-400 text-xs font-mono tracking-widest mb-4">{page.historicalTitle}</h2>
        <p className="text-gray-300 text-base leading-relaxed">{page.historicalDescription}</p>
      </div>
      </div>

        <p className="text-sm text-gray-500 mt-6 text-right">{page.pageNumber}</p>
      </section>
      );
}

export default Page7;
