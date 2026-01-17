
import React, { useState } from 'react';
import Layout from '../components/Layout';
import { Region, LotteryResult } from '../types';
import { generateSimulatedResult } from '../services/lotteryService';
import { PRIZE_NAMES, PRIZE_ORDER, DAY_NAMES, LOTTERY_SCHEDULE } from '../constants';
import LotteryTable from '../components/LotteryTable';

const SimulatedDrawPage: React.FC = () => {
  const [region, setRegion] = useState<Region>(Region.NORTH);
  const [selectedDayIdx, setSelectedDayIdx] = useState<number>(new Date().getDay());
  const [isDrawing, setIsDrawing] = useState(false);
  const [drawResults, setDrawResults] = useState<LotteryResult[]>([]);

  const startDraw = () => {
    setIsDrawing(true);
    setDrawResults([]);
    
    // Simulate a delay for the draw "feel"
    setTimeout(() => {
      const provinces = LOTTERY_SCHEDULE[region][selectedDayIdx] || ['Toàn Miền'];
      const results = provinces.map(prov => 
        generateSimulatedResult(region, prov, DAY_NAMES[selectedDayIdx])
      );
      setDrawResults(results);
      setIsDrawing(false);
    }, 2000);
  };

  return (
    <Layout>
      <div className="max-w-5xl mx-auto">
        <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-slate-200">
          <div className="bg-gradient-to-r from-red-600 to-red-800 p-8 text-center text-white">
            <h2 className="text-3xl font-black mb-2 tracking-tight">HỆ THỐNG QUAY THỬ VẬN MAY</h2>
            <p className="opacity-80">Chọn miền, chọn ngày và bắt đầu thử vận may của bạn</p>
          </div>

          <div className="p-6 md:p-8">
            <div className="space-y-6 mb-10">
              {/* Region Selector */}
              <div className="flex flex-col items-center gap-3">
                <span className="text-sm font-bold text-slate-500 uppercase">1. Chọn Vùng Miền</span>
                <div className="flex bg-slate-100 p-1 rounded-xl w-full max-w-md">
                  {(Object.values(Region)).map(r => (
                    <button
                      key={r}
                      onClick={() => setRegion(r)}
                      className={`flex-1 px-4 py-2.5 rounded-lg font-bold transition-all ${region === r ? 'bg-white text-red-600 shadow-md scale-105' : 'text-slate-500 hover:text-slate-700'}`}
                    >
                      {r}
                    </button>
                  ))}
                </div>
              </div>

              {/* Day Selector */}
              <div className="flex flex-col items-center gap-3">
                <span className="text-sm font-bold text-slate-500 uppercase">2. Chọn Ngày Thứ</span>
                <div className="flex flex-wrap justify-center bg-slate-100 p-1 rounded-xl w-full">
                  {DAY_NAMES.map((day, idx) => (
                    <button
                      key={day}
                      onClick={() => setSelectedDayIdx(idx)}
                      className={`px-4 py-2 rounded-lg font-medium text-sm transition-all m-0.5 ${selectedDayIdx === idx ? 'bg-red-600 text-white shadow-md' : 'text-slate-600 hover:bg-slate-200'}`}
                    >
                      {day}
                    </button>
                  ))}
                </div>
                <p className="text-xs text-slate-400 italic">
                  Tỉnh mở thưởng: {LOTTERY_SCHEDULE[region][selectedDayIdx]?.join(', ') || 'Đang cập nhật...'}
                </p>
              </div>

              <div className="flex justify-center pt-4">
                <button
                  onClick={startDraw}
                  disabled={isDrawing}
                  className={`w-full md:w-auto px-16 py-4 rounded-xl font-black text-lg text-white transition-all transform active:scale-95 flex items-center gap-3 shadow-xl ${isDrawing ? 'bg-slate-400 cursor-not-allowed' : 'bg-red-600 hover:bg-red-700 hover:shadow-red-200'}`}
                >
                  {isDrawing ? (
                    <>
                      <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                      ĐANG XỬ LÝ...
                    </>
                  ) : 'BẮT ĐẦU QUAY THỬ'}
                </button>
              </div>
            </div>

            {isDrawing && (
              <div className="text-center py-20 border-2 border-dashed border-red-100 rounded-2xl bg-red-50/30">
                <div className="inline-block w-16 h-16 border-4 border-red-600 border-t-transparent rounded-full animate-spin mb-6"></div>
                <h3 className="text-xl font-bold text-red-800 animate-pulse">Lồng quay đang quay...</h3>
                <p className="text-slate-500 mt-2">Dữ liệu ngẫu nhiên đang được khởi tạo dựa trên xác suất thực tế</p>
              </div>
            )}

            {!isDrawing && drawResults.length > 0 && (
              <div className="animate-fadeIn space-y-12">
                <div className="bg-yellow-50 border-2 border-yellow-200 rounded-xl p-4 text-center">
                  <p className="text-yellow-800 font-bold flex items-center justify-center gap-2">
                    <span>⚠️</span> Lưu ý: Kết quả quay thử chỉ mang tính chất tham khảo, không có giá trị lĩnh thưởng.
                  </p>
                </div>
                
                <div className="grid grid-cols-1 gap-8">
                  {drawResults.map(res => (
                    <div key={res.id}>
                       <LotteryTable result={res} />
                    </div>
                  ))}
                </div>
              </div>
            )}

            {!isDrawing && drawResults.length === 0 && (
              <div className="text-center py-24 bg-slate-50 rounded-2xl border-2 border-dashed border-slate-200">
                <div className="text-6xl mb-6 grayscale opacity-50">🎰</div>
                <h3 className="text-lg font-bold text-slate-400 uppercase tracking-widest">Sẵn sàng quay thưởng</h3>
                <p className="text-slate-400 mt-2">Nhấn nút "Bắt đầu quay thử" để hiển thị kết quả ngẫu nhiên</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default SimulatedDrawPage;
