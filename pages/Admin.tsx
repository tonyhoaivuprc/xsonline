
import React, { useState, useEffect } from 'react';
import Layout from '../components/Layout';
import { Advertisement } from '../types';

const AdminPage: React.FC = () => {
  const [ads, setAds] = useState<Advertisement[]>([]);
  const [newAd, setNewAd] = useState<Partial<Advertisement>>({
    position: 'top',
    active: true,
    link: 'https://',
    imageUrl: 'https://picsum.photos/800/200'
  });

  useEffect(() => {
    const savedAds = JSON.parse(localStorage.getItem('ads') || '[]');
    setAds(savedAds);
  }, []);

  const saveAds = (updatedAds: Advertisement[]) => {
    setAds(updatedAds);
    localStorage.setItem('ads', JSON.stringify(updatedAds));
  };

  const handleAddAd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newAd.imageUrl || !newAd.link) return;
    
    const ad: Advertisement = {
      id: Date.now().toString(),
      imageUrl: newAd.imageUrl as string,
      link: newAd.link as string,
      position: newAd.position as any,
      active: newAd.active as boolean,
    };
    
    saveAds([...ads, ad]);
    setNewAd({ position: 'top', active: true, link: 'https://', imageUrl: 'https://picsum.photos/800/200' });
  };

  const toggleAd = (id: string) => {
    saveAds(ads.map(ad => ad.id === id ? { ...ad, active: !ad.active } : ad));
  };

  const deleteAd = (id: string) => {
    saveAds(ads.filter(ad => ad.id !== id));
  };

  return (
    <Layout>
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl font-black text-slate-800 mb-8 border-b-4 border-yellow-400 inline-block">BẢNG QUẢN TRỊ VIÊN</h2>
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-1">
            <div className="bg-white p-6 rounded-2xl shadow-lg border border-slate-200 sticky top-24">
              <h3 className="text-xl font-bold mb-6 text-slate-800 flex items-center gap-2">
                <span>➕</span> Thêm Quảng Cáo Mới
              </h3>
              <form onSubmit={handleAddAd} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Vị trí hiển thị</label>
                  <select 
                    value={newAd.position} 
                    onChange={e => setNewAd({...newAd, position: e.target.value as any})}
                    className="w-full p-2 border border-slate-300 rounded-md focus:ring-2 focus:ring-red-500"
                  >
                    <option value="top">Phía trên (Top Banner)</option>
                    <option value="sidebar">Thanh bên (Sidebar)</option>
                    <option value="bottom">Phía dưới (Footer Area)</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Đường dẫn ảnh</label>
                  <input 
                    type="text" 
                    value={newAd.imageUrl} 
                    onChange={e => setNewAd({...newAd, imageUrl: e.target.value})}
                    placeholder="https://..."
                    className="w-full p-2 border border-slate-300 rounded-md focus:ring-2 focus:ring-red-500 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Đường dẫn khi click (URL)</label>
                  <input 
                    type="text" 
                    value={newAd.link} 
                    onChange={e => setNewAd({...newAd, link: e.target.value})}
                    placeholder="https://..."
                    className="w-full p-2 border border-slate-300 rounded-md focus:ring-2 focus:ring-red-500 text-sm"
                  />
                </div>
                <button type="submit" className="w-full bg-red-600 text-white font-bold py-3 rounded-lg hover:bg-red-700 transition shadow-md">
                  THÊM QUẢNG CÁO
                </button>
              </form>
            </div>
          </div>

          <div className="lg:col-span-2">
            <div className="bg-white rounded-2xl shadow-lg border border-slate-200 overflow-hidden">
              <div className="bg-slate-50 p-4 border-b border-slate-200 flex justify-between items-center">
                <h3 className="font-bold text-slate-800">DANH SÁCH QUẢNG CÁO ĐANG CHẠY</h3>
                <span className="text-xs text-slate-500 uppercase font-bold">{ads.length} ĐƠN VỊ</span>
              </div>
              
              <div className="divide-y divide-slate-100">
                {ads.length === 0 ? (
                  <div className="p-12 text-center text-slate-400">
                    Chưa có quảng cáo nào được cấu hình.
                  </div>
                ) : (
                  ads.map(ad => (
                    <div key={ad.id} className="p-4 flex flex-col md:flex-row gap-4 items-center">
                      <div className="w-24 h-16 bg-slate-100 rounded overflow-hidden flex-shrink-0">
                        <img src={ad.imageUrl} alt="Ad Thumbnail" className="w-full h-full object-cover" />
                      </div>
                      <div className="flex-grow">
                        <div className="flex items-center gap-2">
                          <span className={`text-[10px] font-bold px-2 py-0.5 rounded uppercase ${ad.active ? 'bg-green-100 text-green-700' : 'bg-slate-100 text-slate-500'}`}>
                            {ad.active ? 'Hoạt động' : 'Tạm dừng'}
                          </span>
                          <span className="text-xs text-slate-400 font-mono">ID: {ad.id}</span>
                          <span className="text-xs bg-blue-50 text-blue-600 px-2 rounded">{ad.position}</span>
                        </div>
                        <p className="text-sm font-medium text-slate-800 truncate max-w-xs">{ad.link}</p>
                      </div>
                      <div className="flex gap-2">
                        <button 
                          onClick={() => toggleAd(ad.id)}
                          className={`p-2 rounded-md transition ${ad.active ? 'bg-yellow-50 text-yellow-600 hover:bg-yellow-100' : 'bg-green-50 text-green-600 hover:bg-green-100'}`}
                        >
                          {ad.active ? 'Tạm Dừng' : 'Kích Hoạt'}
                        </button>
                        <button 
                          onClick={() => deleteAd(ad.id)}
                          className="p-2 bg-red-50 text-red-600 rounded-md hover:bg-red-100 transition"
                        >
                          Xóa
                        </button>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>

            <div className="mt-8 bg-blue-900 text-white p-6 rounded-2xl">
              <h4 className="font-bold mb-2">💡 Ghi chú dành cho Quản trị viên</h4>
              <ul className="text-sm space-y-2 opacity-80 list-disc pl-4">
                <li>Hệ thống này đang lưu trữ dữ liệu quảng cáo trực tiếp trên trình duyệt của bạn (LocalStorage).</li>
                <li>Để triển khai thực tế trên Profreehost, bạn nên kết nối với cơ sở dữ liệu MySQL thông qua API PHP.</li>
                <li>Hệ thống xổ số được tự động hóa dựa trên logic giả lập theo thời gian thực (seed by date).</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default AdminPage;
