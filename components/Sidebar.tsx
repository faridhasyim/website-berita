
import React from 'react';
import { MOCK_ANNOUNCEMENTS } from '../constants';

const Sidebar: React.FC = () => {
  return (
    <aside className="flex flex-col gap-8">
      {/* Search Widget */}
      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
        <h4 className="font-bold text-batang-blue border-b-2 border-batang-yellow inline-block mb-4">Pencarian Berita</h4>
        <div className="relative">
          <input 
            type="text" 
            placeholder="Cari berita..." 
            className="w-full bg-gray-50 border border-gray-200 rounded-lg py-2 px-4 focus:ring-2 focus:ring-batang-blue outline-none transition-all"
          />
          <span className="absolute right-3 top-2.5">🔍</span>
        </div>
      </div>

      {/* Announcements Widget */}
      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
        <h4 className="font-bold text-batang-blue border-b-2 border-batang-yellow inline-block mb-6">Pengumuman Terkini</h4>
        <div className="space-y-6">
          {MOCK_ANNOUNCEMENTS.map(item => (
            <div key={item.id} className="group cursor-pointer">
              <span className={`text-[9px] font-bold px-1.5 py-0.5 rounded ${
                item.type === 'PENTING' ? 'bg-red-100 text-red-600' : 
                item.type === 'ACARA' ? 'bg-green-100 text-green-600' : 'bg-blue-100 text-blue-600'
              }`}>
                {item.type}
              </span>
              <p className="text-sm font-semibold mt-1 group-hover:text-batang-blue transition-colors line-clamp-2">
                {item.title}
              </p>
              <span className="text-[10px] text-gray-400">{item.date}</span>
            </div>
          ))}
        </div>
        <button className="w-full mt-6 py-2 border-2 border-gray-100 hover:border-batang-blue hover:text-batang-blue transition-all rounded-lg text-xs font-bold uppercase tracking-wider">
          Lihat Semua
        </button>
      </div>

      {/* Social Media Feed Simulate */}
      <div className="bg-batang-blue p-6 rounded-xl shadow-sm text-white">
        <h4 className="font-bold mb-4 flex items-center gap-2">
          <span>📱</span> Instagram @batangkabgoid
        </h4>
        <div className="grid grid-cols-3 gap-2">
          {[1,2,3,4,5,6].map(i => (
            <div key={i} className="aspect-square bg-white/20 rounded-md overflow-hidden hover:opacity-80 cursor-pointer">
               <img src={`https://picsum.photos/seed/insta${i}/100/100`} alt="Post" className="w-full h-full object-cover" />
            </div>
          ))}
        </div>
      </div>

      {/* Weather Widget */}
      <div className="bg-gradient-to-br from-yellow-400 to-orange-400 p-6 rounded-xl shadow-sm text-white">
        <div className="flex justify-between items-start">
          <div>
            <p className="text-xs font-medium uppercase opacity-80">Cuaca Batang</p>
            <h5 className="text-3xl font-bold">31°C</h5>
            <p className="text-sm font-medium">Cerah Berawan</p>
          </div>
          <span className="text-4xl">☀️</span>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
