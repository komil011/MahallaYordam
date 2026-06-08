import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { NewsItem } from '../types';
import {
  Newspaper,
  Eye,
  Plus,
  Compass,
  Megaphone,
  X,
  FileText,
  Calendar
} from 'lucide-react';

export const NewsPage: React.FC = () => {
  const { news, addNews, currentUser } = useApp();
  const [selectedNews, setSelectedNews] = useState<NewsItem | null>(null);
  const [isAddModalOpen, setIsAddModalOpen] = useState<boolean>(false);

  // Form states for adding announcement
  const [newsTitle, setNewsTitle] = useState<string>('');
  const [newsCategory, setNewsCategory] = useState<string>('Obodonlashtirish');
  const [newsContent, setNewsContent] = useState<string>('');
  const [newsImage, setNewsImage] = useState<string>('');

  const handleCreateNews = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsTitle.trim() || !newsContent.trim()) {
      alert('Iltimos, barcha maydonlarni yuklang.');
      return;
    }
    
    // Choose beautiful random preset placeholder images if none specified
    const fallbackImages = [
      'https://images.unsplash.com/photo-1541807084-5c52b6b3adef?auto=format&fit=crop&w=600&q=80',
      'https://images.unsplash.com/photo-1517048676732-d65bc937f952?auto=format&fit=crop&w=600&q=80',
      'https://images.unsplash.com/photo-1556761175-b413da4baf72?auto=format&fit=crop&w=600&q=80'
    ];
    const imageToUse = newsImage.trim() || fallbackImages[Math.floor(Math.random() * fallbackImages.length)] || '';

    addNews(newsTitle, newsContent, newsCategory, imageToUse);

    // reset states
    setNewsTitle('');
    setNewsContent('');
    setNewsCategory('Obodonlashtirish');
    setNewsImage('');
    setIsAddModalOpen(false);
  };

  return (
    <div className="space-y-8 pb-12 animate-in fade-in duration-300">
      
      {/* Intro section */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="font-headline-lg text-3xl font-black text-slate-900 dark:text-white leading-none">
            Mahalla Axborotnomasi
          </h2>
          <p className="text-slate-550 dark:text-slate-400 text-xs mt-2">Eng so'nggi va ishonchli yangiliklar, e'lonlar va tahlillar</p>
        </div>

        {currentUser.role === 'Admin' && (
          <button
            onClick={() => setIsAddModalOpen(true)}
            className="bg-blue-600 hover:bg-blue-700 dark:bg-blue-550 dark:hover:bg-blue-600 text-white font-bold py-2.5 px-5 rounded-xl text-xs flex items-center gap-2 shadow hover:scale-[1.01] transition-transform"
          >
            <Plus className="w-4 h-4" />
            <span>Yangi e'lon qo'shish</span>
          </button>
        )}
      </div>

      {/* Grid List layout */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {news.map(item => (
          <div
            key={item.id}
            onClick={() => setSelectedNews(item)}
            className="bg-white dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800 rounded-3xl overflow-hidden group cursor-pointer shadow-sm hover:shadow-md transition-all flex flex-col justify-between"
          >
            <div className="aspect-video relative overflow-hidden bg-slate-100">
              <img
                alt={item.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                src={item.imageUrl}
              />
              <span className={`absolute top-4 left-4 text-white text-[10px] font-extrabold px-3 py-1 rounded-full uppercase tracking-wider ${
                item.category === 'Yig\'ilish' ? 'bg-blue-600' : 'bg-emerald-600'
              }`}>
                {item.category}
              </span>
            </div>

            <div className="p-5 space-y-3 grow flex flex-col justify-between">
              <div className="space-y-2">
                <h4 className="font-bold text-slate-905 dark:text-slate-100 group-hover:text-blue-600 dark:group-hover:text-blue-400 text-sm transition-colors line-clamp-2 leading-snug">
                  {item.title}
                </h4>
                <p className="font-body-md text-xs text-slate-500 dark:text-slate-400 line-clamp-3 leading-relaxed">
                  {item.content}
                </p>
              </div>

              <div className="flex items-center justify-between pt-4 border-t border-slate-100 dark:border-slate-800/80 text-[10px] text-slate-400 font-bold uppercase tracking-wider">
                <span className="flex items-center gap-1">
                  <Calendar className="w-3.5 h-3.5" />
                  {item.date}
                </span>
                <span className="flex items-center gap-1">
                  <Eye className="w-3.5 h-3.5" />
                  {item.views} o'qildi
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Add News Dialog popup (only for Admin privilege simulation) */}
      {isAddModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            className="fixed inset-0 bg-slate-900/65 backdrop-blur-sm animate-in fade-in"
            onClick={() => setIsAddModalOpen(false)}
          />
          <div className="relative bg-white dark:bg-slate-900 w-full max-w-lg rounded-3xl p-6 shadow-2xl z-50 space-y-4 animate-in fade-in zoom-in-95 duration-200">
            <div className="flex justify-between items-center border-b pb-3 dark:border-slate-800">
              <h4 className="font-bold text-slate-950 dark:text-slate-50 text-base flex items-center gap-2">
                <Megaphone className="w-5 h-5 text-blue-600" />
                Yangi mahalla e'loni
              </h4>
              <button
                onClick={() => setIsAddModalOpen(false)}
                className="p-1 rounded-full text-slate-400 hover:bg-slate-100"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleCreateNews} className="space-y-4 text-xs">
              <div className="space-y-1.5">
                <label className="block text-slate-400 font-bold uppercase">Sarlavha (Mavzu)</label>
                <input
                  type="text"
                  required
                  value={newsTitle}
                  onChange={(e) => setNewsTitle(e.target.value)}
                  className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl outline-none p-3 font-semibold text-sm dark:text-white"
                  placeholder="E'lon sarlavhasini kiriting..."
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="block text-slate-400 font-bold uppercase">Kategoriya</label>
                  <select
                    value={newsCategory}
                    onChange={(e) => setNewsCategory(e.target.value)}
                    className="w-full bg-slate-50 dark:bg-slate-955 border border-slate-200 dark:border-slate-800 rounded-xl p-3 font-bold text-slate-705 dark:text-slate-355 cursor-pointer"
                  >
                    <option value="Obodonlashtirish">Obodonlashtirish</option>
                    <option value="Yig'ilish">Mahalla yig'ilishi</option>
                    <option value="Ijtimoiy yordam">Ijtimoiy yordam</option>
                    <option value="Tadbir">Madaniy tadbir</option>
                  </select>
                </div>
                <div className="space-y-1.5">
                  <label className="block text-slate-400 font-bold uppercase">Rasm manzili (ixtiyoriy)</label>
                  <input
                    type="text"
                    value={newsImage}
                    onChange={(e) => setNewsImage(e.target.value)}
                    className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl outline-none p-3 font-mono dark:text-white"
                    placeholder="https://example.com/image.jpg"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="block text-slate-400 font-bold uppercase">Ma'lumot batafsil matni</label>
                <textarea
                  required
                  rows={5}
                  value={newsContent}
                  onChange={(e) => setNewsContent(e.target.value)}
                  className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl outline-none p-3 font-semibold dark:text-white"
                  placeholder="Yig'ilish kuni, soati yoki yangilik hisoboti bayonnomasi..."
                ></textarea>
              </div>

              <div className="pt-4 flex gap-3 border-t dark:border-slate-800">
                <button
                  type="button"
                  onClick={() => setIsAddModalOpen(false)}
                  className="w-1/3 py-3 bg-slate-105 border border-slate-200 text-slate-500 rounded-xl font-bold"
                >
                  Bekor qilish
                </button>
                <button
                  type="submit"
                  className="flex-grow py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl text-center"
                >
                  E'lonni Chop etish
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* News details modal */}
      {selectedNews && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm"
            onClick={() => setSelectedNews(null)}
          />
          <div className="relative bg-white dark:bg-slate-900 w-full max-w-[500px] rounded-3xl p-6 shadow-2xl overflow-y-auto max-h-[90vh] z-50 animate-in fade-in zoom-in-95 duration-200 space-y-4">
            <div className="rounded-2xl overflow-hidden aspect-video relative">
              <img
                alt={selectedNews.title}
                className="w-full h-full object-cover"
                src={selectedNews.imageUrl}
              />
              <span className="absolute top-3 left-3 bg-blue-600 text-white text-[11px] font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                {selectedNews.category}
              </span>
            </div>
            
            <div className="space-y-2">
              <h4 className="font-bold text-slate-905 dark:text-slate-100 text-base leading-snug">
                {selectedNews.title}
              </h4>
              <div className="flex items-center gap-4 text-xs text-slate-400 font-bold border-b pb-2 dark:border-slate-800">
                <span>Sanasi: {selectedNews.date}</span>
                <span>Ko'rishlar: {selectedNews.views} marta</span>
              </div>
            </div>

            <p className="text-slate-650 dark:text-slate-350 text-xs leading-relaxed whitespace-pre-wrap">
              {selectedNews.content}
            </p>

            <button
              onClick={() => setSelectedNews(null)}
              className="w-full py-3 bg-slate-100 dark:bg-slate-800 hover:bg-slate-105 text-slate-700 dark:text-slate-300 font-bold rounded-xl transition-all text-xs"
            >
              Yopish
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
