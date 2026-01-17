
import React from 'react';
import { NavLink } from 'react-router-dom';

interface LayoutProps {
  children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <header className="bg-red-700 text-white shadow-lg sticky top-0 z-50">
        <div className="container mx-auto px-4 py-3 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="bg-white text-red-700 w-10 h-10 flex items-center justify-center rounded-full font-black text-xl shadow-inner">XS</div>
            <div>
              <h1 className="text-2xl font-black tracking-tight leading-none">VIETLOTTERY PLUS</h1>
              <span className="text-[10px] uppercase font-bold tracking-widest opacity-80">Hệ thống xổ số thông minh</span>
            </div>
          </div>
          <nav className="flex flex-wrap justify-center gap-1 md:gap-4">
            <NavLink to="/" className={({ isActive }) => `px-3 py-2 rounded-lg font-medium transition-all ${isActive ? 'bg-red-800 shadow-inner' : 'hover:bg-red-600'}`}>Trang Chủ</NavLink>
            <NavLink to="/mien-bac" className={({ isActive }) => `px-3 py-2 rounded-lg font-medium transition-all ${isActive ? 'bg-red-800 shadow-inner' : 'hover:bg-red-600'}`}>Miền Bắc</NavLink>
            <NavLink to="/mien-trung" className={({ isActive }) => `px-3 py-2 rounded-lg font-medium transition-all ${isActive ? 'bg-red-800 shadow-inner' : 'hover:bg-red-600'}`}>Miền Trung</NavLink>
            <NavLink to="/mien-nam" className={({ isActive }) => `px-3 py-2 rounded-lg font-medium transition-all ${isActive ? 'bg-red-800 shadow-inner' : 'hover:bg-red-600'}`}>Miền Nam</NavLink>
            <NavLink to="/quay-thu" className={({ isActive }) => `px-3 py-2 rounded-lg font-medium transition-all ${isActive ? 'bg-red-800 shadow-inner' : 'hover:bg-red-600'}`}>Quay Thử</NavLink>
            <NavLink to="/admin" className={({ isActive }) => `px-3 py-2 rounded-lg font-medium transition-all text-yellow-300 ${isActive ? 'bg-red-800 shadow-inner' : 'hover:bg-red-600'}`}>Quản Lý</NavLink>
          </nav>
        </div>
      </header>

      <main className="flex-grow container mx-auto px-4 py-8">
        {children}
      </main>

      <footer className="bg-slate-900 text-slate-400 py-10 border-t border-slate-800 mt-12">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
            <div className="md:col-span-2">
              <div className="flex items-center gap-2 mb-6">
                <div className="bg-red-600 text-white w-8 h-8 flex items-center justify-center rounded font-bold">XS</div>
                <h3 className="text-white font-black text-xl tracking-tight">VietLottery Plus</h3>
              </div>
              <p className="text-sm leading-relaxed max-w-md">
                Hệ thống cập nhật kết quả xổ số 3 miền nhanh nhất và chính xác nhất Việt Nam. 
                Sử dụng công nghệ AI để phân tích và dự đoán xu hướng số học.
              </p>
            </div>
            <div>
              <h3 className="text-white font-bold mb-6 text-sm uppercase tracking-widest border-l-2 border-red-600 pl-3">Liên Kết Nhanh</h3>
              <ul className="text-sm space-y-3">
                <li><a href="#" className="hover:text-red-500 transition-colors">Trực Tiếp XSMB</a></li>
                <li><a href="#" className="hover:text-red-500 transition-colors">Kết Quả XSMN</a></li>
                <li><a href="#" className="hover:text-red-500 transition-colors">Quay Thử Miền Trung</a></li>
                <li><a href="#" className="hover:text-red-500 transition-colors">Vietlott Hôm Nay</a></li>
              </ul>
            </div>
            <div>
              <h3 className="text-white font-bold mb-6 text-sm uppercase tracking-widest border-l-2 border-red-600 pl-3">Phát Triển</h3>
              <div className="space-y-4">
                <div className="bg-slate-800/50 p-4 rounded-xl border border-slate-700/50">
                  <p className="text-xs text-slate-500 mb-1">Lead Developer</p>
                  <p className="text-white font-bold text-lg">tonyhoaivu</p>
                  <a href="mailto:tonyhoaivu@gmail.com" className="text-red-400 text-xs hover:underline">tonyhoaivu@gmail.com</a>
                </div>
                <p className="text-xs">Hỗ trợ kỹ thuật 24/7 qua email.</p>
              </div>
            </div>
          </div>
          <div className="mt-12 pt-8 border-t border-slate-800 text-center flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-xs">&copy; {new Date().getFullYear()} VietLottery Plus. All rights reserved.</p>
            <div className="flex gap-4 text-xs font-medium uppercase tracking-widest">
              <a href="#" className="hover:text-white transition-colors">Bảo Mật</a>
              <a href="#" className="hover:text-white transition-colors">Điều Khoản</a>
              <a href="#" className="hover:text-white transition-colors">Quảng Cáo</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Layout;
