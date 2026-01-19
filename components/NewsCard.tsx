
import React, { useState } from 'react';
import { NewsItem } from '../types';
import { geminiService } from '../services/geminiService';

interface NewsCardProps {
  news: NewsItem;
}

const NewsCard: React.FC<NewsCardProps> = ({ news }) => {
  const [summary, setSummary] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSummarize = async () => {
    if (summary) {
      setSummary(null);
      return;
    }
    setLoading(true);
    const res = await geminiService.summarizeNews(news.title, news.content);
    setSummary(res);
    setLoading(false);
  };

  return (
    <div className="bg-white rounded-xl shadow-sm hover:shadow-xl transition-all border border-gray-100 overflow-hidden group">
      <div className="relative overflow-hidden h-48">
        <img 
          src={news.imageUrl} 
          alt={news.title}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
        />
        <div className="absolute top-3 left-3 bg-batang-blue text-white text-[10px] font-bold px-2 py-1 rounded uppercase">
          {news.category}
        </div>
      </div>
      
      <div className="p-5">
        <div className="flex items-center gap-2 text-xs text-gray-400 mb-2">
          <span>📅 {news.date}</span>
          <span>•</span>
          <span>👤 {news.author}</span>
        </div>
        
        <h3 className="font-bold text-lg mb-3 leading-snug group-hover:text-batang-blue transition-colors">
          {news.title}
        </h3>
        
        <p className="text-gray-600 text-sm mb-4 line-clamp-2">
          {news.excerpt}
        </p>

        {summary && (
          <div className="mb-4 p-3 bg-blue-50 border-l-4 border-batang-blue rounded-r text-xs text-blue-900 italic animate-pulse">
            <span className="font-bold block mb-1">✨ Ringkasan AI:</span>
            {summary}
          </div>
        )}

        <div className="flex justify-between items-center mt-auto pt-4 border-t border-gray-50">
          <button className="text-batang-blue font-bold text-sm hover:underline">
            Baca Berita →
          </button>
          <button 
            onClick={handleSummarize}
            disabled={loading}
            className="flex items-center gap-1 text-[10px] font-bold px-2 py-1 rounded border border-gray-200 hover:bg-gray-50 transition-colors"
          >
            {loading ? '⏳' : '✨'} AI Ringkasan
          </button>
        </div>
      </div>
    </div>
  );
};

export default NewsCard;
