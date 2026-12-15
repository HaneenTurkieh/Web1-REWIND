const InstructionComparison = ({ page }) => {

    return (
         <section className="bg-[#F1EFE7] text-black p-6 md:p-12">
      <div className="flex justify-between items-center font-mono text-xs">
        <span className="text-blue-700">{page.comparisonLabel}</span>
        <span className="bg-gray-200 p-2">{page.comparisonSubtitle}</span>
      </div>
      <h2 className="text-3xl md:text-5xl font-bold mt-6 w-full md:w-2/3">{page.comparisonTitle}</h2>
      <div className="flex items-center border-b border-gray-500 mt-12 pb-4 font-mono text-xs font-bold">
         <span className="w-[35%] text-blue-700">{page.binaryLabel}</span>
         <span className="w-[15%]">{page.hexLabel}</span>
         <span className="w-[20%] text-blue-700">{page.assemblyLabel}</span> 
         <span className="w-[30%]">{page.meaningLabel}</span>
      </div>
      
      {page.instructions && page.instructions.map((instruction) => (
        <div key={instruction.id}className="flex items-center border-b border-gray-300 py-6">
          <span className="w-[35%] text-blue-700 font-mono font-bold">{instruction.binary} </span>
          <span className="w-[15%] font-mono font-bold">{instruction.hex}</span>
          <span className="w-[20%] font-mono font-bold">{instruction.assembly}</span>
          <span className="w-[30%] text-sm">{instruction.meaning}</span>
        </div>))}
        <div className="flex flex-col md:flex-row justify-between mt-12">
            <div className="w-full md:w-[60%] md:pr-8">
                <p className="text-lg leading-relaxed">{page.comparisonDescription}</p>
            </div> 
            <div className="w-full md:w-[40%] bg-gray-200 p-5 mt-6 md:mt-0">
                <h3 className="text-blue-700 font-mono font-bold text-sm mb-3">{page.assemblerTitle}</h3>
                <p className="text-sm leading-relaxed">{page.assemblerDescription}</p>
            </div>
        </div>

    </section>
    );
}

export default InstructionComparison;