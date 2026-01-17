
import React from 'react';
import { LotteryResult, Region } from '../types';
import { PRIZE_NAMES, PRIZE_ORDER } from '../constants';

interface LotteryTableProps {
  result: LotteryResult;
}

const LotteryTable: React.FC<LotteryTableProps> = ({ result }) => {
  return (
    <div className="bg-white rounded-xl shadow-md overflow-hidden border border-slate-200 mb-8">
      <div className="bg-red-600 text-white px-6 py-3 flex justify-between items-center">
        <div>
          <h2 className="text-xl font-bold uppercase">{result.region} - {result.province}</h2>
          <p className="text-xs opacity-90">Ngày: {result.date}</p>
        </div>
        <div className="bg-yellow-400 text-red-900 font-black px-3 py-1 rounded text-sm">
          TRỰC TIẾP
        </div>
      </div>
      <div className="p-0">
        <table className="w-full text-center border-collapse">
          <tbody>
            {PRIZE_ORDER.map((prizeKey) => {
              const numbers = result.prizes[prizeKey];
              if (!numbers) return null;
              
              const isSpecial = prizeKey === 'special';
              
              return (
                <tr key={prizeKey} className="border-b border-slate-100 last:border-0 hover:bg-slate-50">
                  <td className="w-1/3 md:w-1/4 p-3 bg-slate-50 border-r border-slate-100 font-semibold text-slate-600 text-sm md:text-base">
                    {PRIZE_NAMES[prizeKey as keyof typeof PRIZE_NAMES]}
                  </td>
                  <td className="p-4">
                    <div className="flex flex-wrap justify-center gap-4">
                      {numbers.map((num, idx) => (
                        <span 
                          key={idx} 
                          className={`lottery-number font-bold text-lg md:text-2xl tracking-widest ${isSpecial ? 'text-red-600 text-3xl md:text-4xl' : 'text-slate-800'}`}
                        >
                          {num}
                        </span>
                      ))}
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default LotteryTable;
