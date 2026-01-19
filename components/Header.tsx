
import React, { useState } from 'react';

const Header: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="bg-white shadow-md fixed w-full z-50">
      <div className="bg-batang-blue text-white py-2 hidden md:block">
        <div className="container mx-auto px-4 flex justify-between items-center text-xs font-medium">
          <div className="flex gap-4">
            <span>📞 (0285) 391021</span>
            <span>✉️ setda@batangkab.go.id</span>
          </div>
          <div className="flex gap-4 items-center">
            <span id="current-date">{new Date().toLocaleDateString('id-ID', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</span>
          </div>
        </div>
      </div>
      
      <nav className="container mx-auto px-4 py-4 flex justify-between items-center">
        <div className="flex items-center gap-3">
          <img src="https://upload.wikimedia.org/wikipedia/commons/e/e0/Coat_of_arms_of_Batang_Regency.png" alt="Logo Batang" className="h-10 md:h-12" />
          <div>
            <h1 className="text-batang-blue font-bold text-lg md:text-xl leading-none">BERITA BATANG</h1>
            <p className="text-gray-500 text-[10px] md:text-xs font-medium uppercase tracking-wider">Portal Berita Resmi Kab. Batang</p>
          </div>
        </div>

        {/* Desktop Menu */}
        <div className="hidden lg:flex gap-8 items-center font-semibold text-gray-700">
          <a href="#" className="hover:text-batang-blue transition-colors border-b-2 border-transparent hover:border-batang-yellow pb-1">Beranda</a>
          <a href="#" className="hover:text-batang-blue transition-colors border-b-2 border-transparent hover:border-batang-yellow pb-1">Pemerintahan</a>
          <a href="#" className="hover:text-batang-blue transition-colors border-b-2 border-transparent hover:border-batang-yellow pb-1">Ekonomi</a>
          <a href="#" className="hover:text-batang-blue transition-colors border-b-2 border-transparent hover:border-batang-yellow pb-1">Pariwisata</a>
          <a href="#" className="hover:text-batang-blue transition-colors border-b-2 border-transparent hover:border-batang-yellow pb-1">Pengumuman</a>
          <button className="bg-batang-yellow hover:bg-yellow-400 text-batang-blue px-4 py-2 rounded-lg text-sm transition-all shadow-sm">
            Layanan Publik
          </button>
        </div>

        {/* Mobile Toggle */}
        <button 
          className="lg:hidden text-gray-700"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            {isMenuOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16m-7 6h7" />
            )}
          </svg>
        </button>
      </nav>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="lg:hidden bg-white border-t border-gray-100 py-4 px-4 flex flex-col gap-4 shadow-xl">
          <a href="#" className="text-gray-700 font-medium hover:text-batang-blue">Beranda</a>
          <a href="#" className="text-gray-700 font-medium hover:text-batang-blue">Pemerintahan</a>
          <a href="#" className="text-gray-700 font-medium hover:text-batang-blue">Ekonomi</a>
          <a href="#" className="text-gray-700 font-medium hover:text-batang-blue">Pariwisata</a>
          <a href="#" className="text-gray-700 font-medium hover:text-batang-blue">Pengumuman</a>
          <button className="bg-batang-blue text-white py-3 rounded-lg font-bold">
            Layanan Publik
          </button>
        </div>
      )}
    </header>
  );
};

export default Header;
