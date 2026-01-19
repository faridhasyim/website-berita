
import React from 'react';
import Layout from './components/Layout';
import Hero from './components/Hero';
import NewsCard from './components/NewsCard';
import Sidebar from './components/Sidebar';
import AIAssistant from './components/AIAssistant';
import { MOCK_NEWS } from './constants';

const App: React.FC = () => {
  return (
    <Layout>
      {/* Hero Section */}
      <Hero />

      {/* Main Content */}
      <div className="container mx-auto px-4 py-12 md:py-20">
        <div className="flex flex-col lg:flex-row gap-12">
          
          {/* News Feed */}
          <div className="lg:w-2/3">
            <div className="flex justify-between items-center mb-10">
              <div>
                <h2 className="text-3xl font-bold text-batang-blue mb-2">Berita Terbaru</h2>
                <div className="h-1.5 bg-batang-yellow w-24 rounded-full"></div>
              </div>
              <div className="flex gap-2">
                <button className="bg-gray-100 hover:bg-batang-blue hover:text-white px-4 py-2 rounded-full text-sm font-semibold transition-all">Terbaru</button>
                <button className="bg-gray-100 hover:bg-batang-blue hover:text-white px-4 py-2 rounded-full text-sm font-semibold transition-all">Populer</button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {MOCK_NEWS.map((item) => (
                <NewsCard key={item.id} news={item} />
              ))}
            </div>

            <div className="mt-12 text-center">
              <button className="inline-flex items-center gap-2 bg-white border-2 border-batang-blue text-batang-blue hover:bg-batang-blue hover:text-white px-8 py-3 rounded-full font-bold transition-all shadow-sm">
                Lihat Berita Lainnya
                <span>⬇️</span>
              </button>
            </div>

            {/* Infographic Section */}
            <div className="mt-20 bg-batang-blue rounded-3xl p-8 md:p-12 text-white overflow-hidden relative">
              <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -mr-20 -mt-20"></div>
              <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
                <div>
                  <h3 className="text-2xl md:text-3xl font-bold mb-4">Batang Dalam Angka</h3>
                  <p className="text-blue-100 mb-8">Data statistik perkembangan Kabupaten Batang tahun {new Date().getFullYear()}.</p>
                  <div className="grid grid-cols-2 gap-6">
                    <div>
                      <p className="text-3xl font-bold text-batang-yellow">820k+</p>
                      <p className="text-sm opacity-80 uppercase tracking-wider">Penduduk</p>
                    </div>
                    <div>
                      <p className="text-3xl font-bold text-batang-yellow">15</p>
                      <p className="text-sm opacity-80 uppercase tracking-wider">Kecamatan</p>
                    </div>
                    <div>
                      <p className="text-3xl font-bold text-batang-yellow">248</p>
                      <p className="text-sm opacity-80 uppercase tracking-wider">Desa/Kel</p>
                    </div>
                    <div>
                      <p className="text-3xl font-bold text-batang-yellow">KITB</p>
                      <p className="text-sm opacity-80 uppercase tracking-wider">Kawasan Industri</p>
                    </div>
                  </div>
                </div>
                <div className="bg-white/10 backdrop-blur-sm p-6 rounded-2xl border border-white/20">
                   <img src="https://picsum.photos/seed/stat/500/300" alt="Statistik" className="rounded-lg shadow-2xl" />
                </div>
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="lg:w-1/3">
            <Sidebar />
          </div>
        </div>
      </div>

      {/* Gallery Section */}
      <section className="bg-white py-20 border-t border-gray-100">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-batang-blue mb-4">Galeri Kegiatan</h2>
            <div className="h-1.5 bg-batang-yellow w-24 rounded-full mx-auto mb-6"></div>
            <p className="text-gray-500 max-w-2xl mx-auto">Momen-momen penting dalam pembangunan dan kemasyarakatan di Kabupaten Batang.</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
             {[5,6,7,8,9,10,11,12].map(i => (
               <div key={i} className="group relative aspect-square overflow-hidden rounded-2xl cursor-pointer">
                  <img src={`https://picsum.photos/seed/gallery${i}/400/400`} alt="Gallery" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                  <div className="absolute inset-0 bg-batang-blue/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <span className="text-white font-bold text-sm">Lihat Detail</span>
                  </div>
               </div>
             ))}
          </div>
        </div>
      </section>

      {/* AI Floating Assistant */}
      <AIAssistant />
    </Layout>
  );
};

export default App;
