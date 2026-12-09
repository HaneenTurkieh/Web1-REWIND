import { useState } from 'react';

const BinaryRegister = ({ page }) => {
     const [bits, setBits] = useState([0, 0, 0, 0, 0, 1, 0, 1]);

    const changeBit = (index) => {
    const newBits = [];

    for (let i = 0; i < bits.length; i++) {
        if (i === index) {
            if (bits[i] === 0) {
                newBits[i] = 1;
            } else {
                newBits[i] = 0;
            }
        } else {
            newBits[i] = bits[i];
        }
    }

    setBits(newBits);
}

const calculateDecimal = () => {
    let decimal = 0;

    for (let i = 0; i < bits.length; i++) {
        decimal = decimal * 2 + bits[i];
    }

    return decimal;
}

    return (
        <div className="bg-[#081522] mt-50 p-5">
          <div className="flex justify-between items-center font-mono text-xs">
            <span>{page.registerTitle}</span>
            <span className="text-blue-400">{page.registerStatus}</span>
          </div>
            <div className="flex justify-between mt-5">
               {bits.map((bit, index) => (
                <button key={index} 
                  onClick={() => changeBit(index)}
                  className={bit === 1 ?
                    "bg-blue-600 text-white font-mono font-bold w-[11%] h-12" :
                    "bg-gray-700 text-white font-mono font-bold w-[11%] h-12"}>
                  {bit}
                </button>))}

            </div>
            <div className="flex justify-between items-center mt-5 font-mono text-sm">
              <span>{page.decimalLabel}</span>
              <span className="text-blue-400 font-bold">{calculateDecimal()}</span>
            </div>
        </div>
    );
}

export default BinaryRegister;