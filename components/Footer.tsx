
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-900 text-gray-300 pt-16 pb-8">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* About */}
          <div>
            <div className="flex items-center gap-3 mb-6">
              <img src="https://upload.wikimedia.org/wikipedia/commons/e/e0/Coat_of_arms_of_Batang_Regency.png" alt="Logo Batang" className="h-10 brightness-0 invert" />
              <h4 className="text-white font-bold text-lg">PEMKAB BATANG</h4>
            </div>
            <p className="text-sm leading-relaxed mb-6">
              Pusat informasi dan portal berita resmi Pemerintah Kabupaten Batang. Menyajikan informasi terkini, akurat, dan transparan untuk masyarakat.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-8 h-8 rounded-full bg-gray-800 flex items-center justify-center hover:bg-batang-blue transition-colors">f</a>
              <a href="#" className="w-8 h-8 rounded-full bg-gray-800 flex items-center justify-center hover:bg-batang-blue transition-colors">𝕏</a>
              <a href="#" className="w-8 h-8 rounded-full bg-gray-800 flex items-center justify-center hover:bg-batang-blue transition-colors">ig</a>
              <a href="#" className="w-8 h-8 rounded-full bg-gray-800 flex items-center justify-center hover:bg-batang-blue transition-colors">yt</a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h5 className="text-white font-bold mb-6 border-l-4 border-batang-yellow pl-3 uppercase text-sm tracking-widest">Tautan Cepat</h5>
            <ul className="space-y-3 text-sm">
              <li><a href="#" className="hover:text-batang-yellow transition-colors">Profil Daerah</a></li>
              <li><a href="#" className="hover:text-batang-yellow transition-colors">Struktur Organisasi</a></li>
              <li><a href="#" className="hover:text-batang-yellow transition-colors">Informasi Publik (PPID)</a></li>
              <li><a href="#" className="hover:text-batang-yellow transition-colors">Produk Hukum (JDIH)</a></li>
              <li><a href="#" className="hover:text-batang-yellow transition-colors">Layanan Aspirasi (LAPOR)</a></li>
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h5 className="text-white font-bold mb-6 border-l-4 border-batang-yellow pl-3 uppercase text-sm tracking-widest">Kategori Berita</h5>
            <ul className="space-y-3 text-sm">
              <li><a href="#" className="hover:text-batang-yellow transition-colors">Pemerintahan</a></li>
              <li><a href="#" className="hover:text-batang-yellow transition-colors">Ekonomi & Bisnis</a></li>
              <li><a href="#" className="hover:text-batang-yellow transition-colors">Pendidikan & Budaya</a></li>
              <li><a href="#" className="hover:text-batang-yellow transition-colors">Kesehatan & Sosial</a></li>
              <li><a href="#" className="hover:text-batang-yellow transition-colors">Pariwisata</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h5 className="text-white font-bold mb-6 border-l-4 border-batang-yellow pl-3 uppercase text-sm tracking-widest">Hubungi Kami</h5>
            <ul className="space-y-4 text-sm">
              <li className="flex gap-3">
                <span className="text-batang-yellow">📍</span>
                <span>Jl. Veteran No.1, Batang, Jawa Tengah 51216</span>
              </li>
              <li className="flex gap-3">
                <span className="text-batang-yellow">📞</span>
                <span>(0285) 391021</span>
              </li>
              <li className="flex gap-3">
                <span className="text-batang-yellow">✉️</span>
                <span>diskominfo@batangkab.go.id</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-gray-800 text-center text-xs text-gray-500">
          <p>© {new Date().getFullYear()} Pemerintah Kabupaten Batang. All rights reserved.</p>
          <p className="mt-2 uppercase tracking-tighter opacity-50 font-bold">Bangun Batang Lebih Baik</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
