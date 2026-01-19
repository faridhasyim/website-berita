
import React from 'react';
import { MOCK_NEWS } from '../constants';

const Hero: React.FC = () => {
  const featured = MOCK_NEWS[0];

  return (
    <section className="relative h-[400px] md:h-[600px] overflow-hidden bg-gray-900">
      <img 
        src={featured.imageUrl} 
        alt={featured.title}
        className="absolute inset-0 w-full h-full object-cover opacity-60"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent"></div>
      
      <div className="container mx-auto px-4 h-full flex items-end pb-12 md:pb-24 relative z-10">
        <div className="max-w-3xl">
          <span className="bg-batang-yellow text-batang-blue font-bold px-3 py-1 rounded text-xs md:text-sm uppercase mb-4 inline-block">
            Berita Utama
          </span>
          <h2 className="text-white text-3xl md:text-5xl font-bold mb-4 leading-tight">
            {featured.title}
          </h2>
          <p className="text-gray-200 text-sm md:text-lg mb-6 line-clamp-2 md:line-clamp-none">
            {featured.excerpt}
          </p>
          <div className="flex gap-4">
            <button className="bg-batang-blue hover:bg-blue-700 text-white px-6 py-3 rounded-full font-bold transition-all transform hover:scale-105">
              Baca Selengkapnya
            </button>
          </div>
        </div>
      </div>

      <div className="absolute bottom-8 right-8 hidden lg:flex gap-4">
        {MOCK_NEWS.slice(1, 4).map((news, idx) => (
          <div key={news.id} className="w-48 bg-white/10 backdrop-blur-md rounded-lg p-3 border border-white/20 cursor-pointer hover:bg-white/20 transition-all">
            <div className="h-1 bg-batang-yellow w-1/3 mb-2"></div>
            <p className="text-white text-xs font-medium line-clamp-2">{news.title}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Hero;
