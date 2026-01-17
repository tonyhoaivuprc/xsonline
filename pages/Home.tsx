
import React, { useState, useEffect } from 'react';
import Layout from '../components/Layout';
import AdZone from '../components/AdZone';
import LotteryTable from '../components/LotteryTable';
import { getLatestResults } from '../services/lotteryService';
import { getLotteryAnalysis } from '../services/geminiService';
import { Region, LotteryResult } from '../types';

const HomePage: React.FC = () => {
  const [results, setResults] = useState<LotteryResult[]>([]);
  const [analysis, setAnalysis] = useState<string>('Đang tải phân tích AI...');
  const today = new Date().toLocaleDateString('vi-VN');

  useEffect(() => {
    const mb = getLatestResults(Region.NORTH, today);
    const mt = getLatestResults(Region.CENTRAL, today);
    const mn = getLatestResults(Region.SOUTH, today);
    const all = [...mb, ...mt, ...mn];
    setResults(all);

    const fetchAnalysis = async () => {
      const dataStr = mb[0].prizes.special[0] + ", " + mn[0].prizes.special[0];
      const aiResponse = await getLotteryAnalysis(Region.NORTH, dataStr);
      setAnalysis(aiResponse);
    };
    fetchAnalysis();
  }, [today]);

  return (
    <Layout>
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        <div className="lg:col-span-3">
          <div className="mb-6">
            <AdZone position="top" />
          </div>

          <div className="mb-8">
            <h2 className="text-2xl font-bold text-slate-800 border-l-4 border-red-600 pl-4 mb-6">KẾT QUẢ MỚI NHẤT HÔM NAY - {today}</h2>
            
            <div className="space-y-8">
              {results.map(res => (
                <LotteryTable key={res.id} result={res} />
              ))}
            </div>
          </div>

          <div className="bg-blue-50 rounded-xl p-6 border border-blue-100 shadow-sm">
            <div className="flex items-center gap-2 mb-4">
              <span className="text-2xl">🤖</span>
              <h3 className="text-xl font-bold text-blue-900 uppercase">Phân tích chuyên sâu từ AI</h3>
            </div>
            <div className="prose prose-blue max-w-none text-blue-800 whitespace-pre-line">
              {analysis}
            </div>
          </div>
        </div>

        <div className="lg:col-span-1 space-y-8">
          <div className="bg-white rounded-xl shadow-md border border-slate-200 p-4">
            <h3 className="font-bold text-red-700 mb-4 border-b pb-2">LỊCH MỞ THƯỞNG</h3>
            <ul className="text-sm space-y-3">
              <li className="flex justify-between border-b border-dotted pb-2">
                <span className="font-medium">Thứ Hai</span>
                <span className="text-slate-500">HN, TP.HCM, ĐT, CM</span>
              </li>
              <li className="flex justify-between border-b border-dotted pb-2">
                <span className="font-medium">Thứ Ba</span>
                <span className="text-slate-500">QN, Bến Tre, VT, BL</span>
              </li>
              <li className="flex justify-between border-b border-dotted pb-2">
                <span className="font-medium">Thứ Tư</span>
                <span className="text-slate-500">BN, Đồng Nai, CT, ST</span>
              </li>
              <li className="flex justify-between border-b border-dotted pb-2">
                <span className="font-medium">Thứ Năm</span>
                <span className="text-slate-500">HP, Tây Ninh, AG, BT</span>
              </li>
              <li className="flex justify-between border-b border-dotted pb-2">
                <span className="font-medium">Thứ Sáu</span>
                <span className="text-slate-500">HP, Vĩnh Long, BD, TV</span>
              </li>
              <li className="flex justify-between border-b border-dotted pb-2">
                <span className="font-medium">Thứ Bảy</span>
                <span className="text-slate-500">HN, TP.HCM, LA, BP, HG</span>
              </li>
              <li className="flex justify-between pb-2">
                <span className="font-medium">Chủ Nhật</span>
                <span className="text-slate-500">TB, Tiền Giang, KG, ĐL</span>
              </li>
            </ul>
          </div>

          <AdZone position="sidebar" />

          <div className="bg-red-50 rounded-xl shadow-md border border-red-100 p-4">
            <h3 className="font-bold text-red-700 mb-4">MẸO SOI CẦU</h3>
            <p className="text-xs text-red-800 leading-relaxed">Hãy theo dõi bảng kết quả hàng ngày và sử dụng công cụ AI của chúng tôi để tăng cơ hội chiến thắng. Lưu ý: Mọi dự đoán chỉ mang tính chất tham khảo vui vẻ.</p>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default HomePage;
