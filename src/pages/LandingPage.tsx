import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import {
  Compass,
  ArrowRight,
  HandHelping,
  Users2,
  CheckCircle,
  FileText,
  MapPin,
  Newspaper,
  Users,
  Eye,
  ShieldCheck,
  Building2,
  Activity,
  Award
} from 'lucide-react';
import { motion } from 'motion/react';

export const LandingPage: React.FC = () => {
  const { setActiveScreen, news, requests } = useApp();
  const [selectedNews, setSelectedNews] = useState<any | null>(null);

  // Dynamic calculations for real-time vibe
  const resolvedCount = requests.filter(r => r.status === 'Hal etildi').length;
  const totalCount = requests.length;

  return (
    <div className="space-y-16 pb-12 animate-in fade-in slide-in-from-bottom-4 duration-300">
      {/* Hero Section */}
      <section className="relative w-full pt-6 flex flex-col lg:flex-row items-center justify-between gap-12 max-w-7xl mx-auto">
        <div className="w-full lg:w-1/2 space-y-6">
          <span className="inline-block px-4 py-1.5 rounded-full bg-emerald-100 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-400 font-label-sm text-label-sm font-semibold tracking-wider">
            Yangi O'zbekiston Mahallasi
          </span>
          <h2 className="font-display-lg text-4xl sm:text-5xl lg:text-display-lg text-slate-955 bg-gradient-to-r from-slate-900 to-slate-700 dark:from-white dark:to-slate-300 bg-clip-text text-transparent leading-[1.1] tracking-tight">
            Mahallangiz <span className="text-blue-600 dark:text-blue-400 font-extrabold">rivojiga</span> o'z hissangizni qo'shing
          </h2>
          <p className="font-body-lg text-body-lg text-slate-600 dark:text-slate-400 leading-relaxed">
            Mahalla Portali — bu fuqarolar va mahalla faollari o'rtasidagi raqamli ko'prik. Muammolarni birga yechamiz, mahalla obodonchiligini mukammal ta'minlaymiz.
          </p>
          <div className="flex flex-wrap gap-4 pt-4">
            <button
              onClick={() => setActiveScreen('yangi_murojaat')}
              className="bg-blue-600 text-white font-semibold py-3.5 px-8 rounded-2xl shadow-lg shadow-blue-500/20 hover:bg-blue-700 dark:hover:bg-blue-500 hover:scale-[1.02] active:scale-[0.98] transition-all"
            >
              Yangi murojaat
            </button>
            <button
              onClick={() => setActiveScreen('statistika')}
              className="bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-blue-600 dark:text-blue-400 hover:bg-slate-200 dark:hover:bg-slate-700 font-semibold py-3.5 px-8 rounded-2xl transition-all"
            >
              Biz bilan tanishing
            </button>
          </div>
        </div>

        {/* Hero Illustration */}
        <div className="w-full lg:w-1/2 relative aspect-video sm:aspect-[4/3] lg:h-[420px]">
          <div className="absolute inset-0 bg-blue-600/5 rounded-[40px] -rotate-2 translate-x-4 translate-y-4"></div>
          <div className="relative h-full w-full rounded-[32px] overflow-hidden border border-white/20 dark:border-slate-800 shadow-2xl bg-white/40 dark:bg-slate-900/40 backdrop-blur-md">
            <img
              alt="Community building and cooperation digital rendering"
              className="w-full h-full object-cover select-none"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDCGuoT0xKqtExGTZkJcWz1zjyUFn8NJX3mOA7H8vG9MovWHaO5983GJb6xgm-PnXixOqWtTzR3Kzq62V84GS65CmF272d9Q4f1TOqK-_iH4WsuiLE1hxQGAEMeDpzNbgqa_JoWmpDqjrv9aUTdukoVZ8eoitAam_ND1YkInVQHHxzj3YCl-gxWMLsF6IzjmGbccI5MMkaF6jV5S7CfyIJ_nr7NMxgzcyBGo50VYjyDkEYMSHlwiY88lwL_G0-BUDVTb8GV5X5hhGE"
            />
            {/* Hover floating card widget */}
            <div className="absolute bottom-6 left-6 bg-white/90 dark:bg-slate-900/95 backdrop-blur border border-white/50 dark:border-slate-800 p-4 rounded-2xl shadow-xl flex items-center gap-4 animate-bounce">
              <div className="bg-emerald-100 dark:bg-emerald-950 p-2.5 rounded-xl text-emerald-600 dark:text-emerald-400 shrink-0">
                <HandHelping className="w-6 h-6" />
              </div>
              <div>
                <p className="font-label-sm text-label-sm text-slate-500 dark:text-slate-400">Faol ko'ngillilar</p>
                <p className="font-title-md text-title-md font-bold text-slate-900 dark:text-emerald-400">2,400+</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Real-time Statistics Grid */}
      <section className="w-full max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-white/50 dark:bg-slate-905 bg-slate-100/40 dark:bg-slate-900/45 border border-slate-200/50 dark:border-slate-800 backdrop-blur p-8 rounded-3xl flex flex-col items-center text-center hover:scale-[1.02] transition-transform shadow-sm">
            <div className="w-14 h-14 bg-blue-100/70 dark:bg-blue-950/40 rounded-full flex items-center justify-center mb-4">
              <FileText className="w-7 h-7 text-blue-600 dark:text-blue-400" />
            </div>
            <h3 className="text-4xl font-extrabold text-slate-900 dark:text-slate-50">
              {(12842 + totalCount).toLocaleString('uz-UZ')}
            </h3>
            <p className="font-body-md text-body-md text-slate-500 dark:text-slate-400 mt-1 font-medium">
              Umumiy murojaatlar
            </p>
          </div>

          <div className="bg-white/50 dark:bg-slate-905 bg-slate-100/40 dark:bg-slate-900/45 border border-slate-200/50 dark:border-slate-800 backdrop-blur p-8 rounded-3xl flex flex-col items-center text-center hover:scale-[1.02] transition-transform shadow-sm">
            <div className="w-14 h-14 bg-emerald-100/70 dark:bg-emerald-950/40 rounded-full flex items-center justify-center mb-4">
              <CheckCircle className="w-7 h-7 text-emerald-600 dark:text-emerald-400" />
            </div>
            <h3 className="text-4xl font-extrabold text-slate-900 dark:text-slate-50">
              {(10215 + resolvedCount).toLocaleString('uz-UZ')}
            </h3>
            <p className="font-body-md text-body-md text-slate-500 dark:text-slate-400 mt-1 font-medium">
              Hal qilingan masalalar
            </p>
          </div>

          <div className="bg-white/50 dark:bg-slate-905 bg-slate-100/40 dark:bg-slate-900/45 border border-slate-200/50 dark:border-slate-800 backdrop-blur p-8 rounded-3xl flex flex-col items-center text-center hover:scale-[1.02] transition-transform shadow-sm">
            <div className="w-14 h-14 bg-amber-100/70 dark:bg-amber-950/40 rounded-full flex items-center justify-center mb-4">
              <Users2 className="w-7 h-7 text-amber-600 dark:text-amber-500" />
            </div>
            <h3 className="text-4xl font-extrabold text-slate-900 dark:text-slate-50">
              45,000+
            </h3>
            <p className="font-body-md text-body-md text-slate-500 dark:text-slate-400 mt-1 font-medium">
              Faol mahalla a'zolari
            </p>
          </div>
        </div>
      </section>

      {/* Interactive Map Preview */}
      <section className="w-full max-w-7xl mx-auto">
        <div className="bg-slate-100/60 dark:bg-slate-900/60 border border-slate-200/50 dark:border-slate-800/80 p-8 rounded-[32px] flex flex-col lg:flex-row gap-12 items-center">
          <div className="w-full lg:w-2/5 space-y-6">
            <h3 className="font-headline-lg text-3xl text-slate-900 dark:text-slate-100 tracking-tight leading-none">
              Mahallangizning <span className="text-emerald-500 dark:text-emerald-400">raqamli xaritasi</span>
            </h3>
            <p className="font-body-md text-body-md text-slate-600 dark:text-slate-400 leading-relaxed">
              Hududingizdagi mavjud muammolarni raqamli geografik xaritada ko'ring va ularni bartaraf etishda faol ishtirok eting. Har bir kiritilgan nuqta — bu ezgu o'zgarish imkoniyati!
            </p>
            <ul className="space-y-3">
              <li className="flex items-center gap-3 font-label-md text-label-md text-slate-700 dark:text-slate-350">
                <span className="w-3.5 h-3.5 rounded-full bg-red-500 shrink-0 shadow shadow-red-500/20"></span>
                <span>Yo'l infratuzilmasi</span>
              </li>
              <li className="flex items-center gap-3 font-label-md text-label-md text-slate-700 dark:text-slate-350">
                <span className="w-3.5 h-3.5 rounded-full bg-blue-500 shrink-0 shadow shadow-blue-500/20"></span>
                <span>Kommunal xizmatlar</span>
              </li>
              <li className="flex items-center gap-3 font-label-md text-label-md text-slate-700 dark:text-slate-350">
                <span className="w-3.5 h-3.5 rounded-full bg-emerald-500 shrink-0 shadow shadow-emerald-500/20"></span>
                <span>Obodonlashtirish va sanitariya</span>
              </li>
            </ul>
            <button
              onClick={() => setActiveScreen('mahalla_xaritasi')}
              className="mt-4 flex items-center gap-2 text-blue-600 dark:text-blue-400 font-bold hover:gap-3 transition-all"
            >
              <span>To'liq xaritani ko'rish</span>
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>

          <div className="w-full lg:w-3/5 aspect-video rounded-3xl overflow-hidden relative border border-slate-200 dark:border-slate-850 shadow-inner group cursor-pointer" onClick={() => setActiveScreen('mahalla_xaritasi')}>
            <img
              alt="Digital overhead map illustration of Tashkent region neighborhood in blueprint style"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 select-none grayscale opacity-70 dark:opacity-50"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuCqQ-yoFRqfOUPk_sN68Qd890XZSOh9iRiEVZtn7ji4w5818ySHTPRMviuRTHvuarI8vgNqFleoJB1UzWXe-asMpqFTcMNACesmF_VemaA2xGzZXNawDe8J3Xb6VCPcUL1AoIomLRlT4NgAKoTzzoCuCDY7pXKPYcVimkGXGoP-00tggboZeWwOL9OGmoP_3-7YTd6KQguJ6zapYNz22Je2kEn-kOcTFpIXaDPUfEmDVi85nSoyf4RShQXFfHHlilvReK10G-nyXpg"
            />
            <div className="absolute inset-0 bg-blue-600/5 hover:bg-transparent transition-colors"></div>
            
            {/* Visual bouncy geolocation pins */}
            <div className="absolute top-[35%] left-[30%] animate-bounce">
              <MapPin className="w-9 h-9 text-red-500 filter drop-shadow-md" fill="currentColor" fillOpacity={0.2} />
            </div>
            
            <div className="absolute bottom-[28%] right-[42%] animate-bounce" style={{ animationDelay: '0.4s' }}>
              <MapPin className="w-9 h-9 text-blue-500 filter drop-shadow-md" fill="currentColor" fillOpacity={0.2} />
            </div>

            <div className="absolute top-[60%] left-[65%] animate-bounce" style={{ animationDelay: '0.8s' }}>
              <MapPin className="w-9 h-9 text-emerald-500 filter drop-shadow-md" fill="currentColor" fillOpacity={0.2} />
            </div>
          </div>
        </div>
      </section>

      {/* News & Bulletins segment (Bento Grid layout) */}
      <section className="w-full max-w-7xl mx-auto space-y-6">
        <div className="flex justify-between items-end">
          <div>
            <h3 className="font-headline-lg text-3xl text-slate-900 dark:text-slate-100 tracking-tight leading-none">
              So'nggi yangiliklar
            </h3>
            <p className="font-body-md text-body-md text-slate-500 dark:text-slate-400 mt-2">
              Mahallamiz hayotidan olingan eng so'nggi va muhim e'lonlar
            </p>
          </div>
          <button
            onClick={() => setActiveScreen('yangiliklar')}
            className="text-blue-600 dark:text-blue-400 font-semibold hover:underline"
          >
            Barchasini ko'rish
          </button>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 h-auto">
          {/* Main big story */}
          {news[0] && (
            <div
              onClick={() => setSelectedNews(news[0])}
              className="lg:col-span-7 bg-white dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800 rounded-3xl overflow-hidden group cursor-pointer shadow-sm hover:shadow-md transition-all flex flex-col justify-between"
            >
              <div className="aspect-video overflow-hidden relative">
                <img
                  alt={news[0].title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  src={news[0].imageUrl}
                />
                <span className="absolute top-4 left-4 bg-emerald-500 text-white text-[11px] font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                  {news[0].category}
                </span>
              </div>
              <div className="p-6 space-y-4">
                <h4 className="font-title-md text-title-md text-slate-900 dark:text-slate-100 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                  {news[0].title}
                </h4>
                <p className="font-body-md text-body-md text-slate-500 dark:text-slate-400 line-clamp-3">
                  {news[0].content}
                </p>
                <div className="flex items-center justify-between pt-4 border-t border-slate-100 dark:border-slate-900 text-xs text-slate-400 font-medium">
                  <span>{news[0].date}</span>
                  <span className="flex items-center gap-1">
                    <Eye className="w-4 h-4" />
                    {news[0].views} marta o'qildi
                  </span>
                </div>
              </div>
            </div>
          )}

          {/* Secondary smaller stories grouped vertically */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            {news.slice(1, 3).map(item => (
              <div
                key={item.id}
                onClick={() => setSelectedNews(item)}
                className="bg-white dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800 rounded-3xl p-4 flex gap-4 group cursor-pointer shadow-sm hover:shadow-md transition-all h-full"
              >
                <div className="w-1/3 rounded-2xl overflow-hidden shrink-0 relative aspect-square">
                  <img
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    src={item.imageUrl}
                  />
                </div>
                <div className="flex flex-col justify-center space-y-2 flex-grow">
                  <span className={`w-fit px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wide ${
                    item.category === 'Yig\'ilish'
                      ? 'bg-blue-100 text-blue-700 dark:bg-blue-900/40 dark:text-blue-300'
                      : 'bg-red-100 text-red-700 dark:bg-red-900/40 dark:text-red-300'
                  }`}>
                    {item.category}
                  </span>
                  <h4 className="font-label-md text-label-md font-bold text-slate-900 dark:text-slate-100 line-clamp-2 leading-snug group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                    {item.title}
                  </h4>
                  <span className="text-[11px] text-slate-400 font-medium">{item.date}</span>
                </div>
              </div>
            ))}
            
            {/* Direct access to wizard inside bento box dummy */}
            <div
              onClick={() => setActiveScreen('yangi_murojaat')}
              className="bg-gradient-to-br from-blue-600 to-indigo-700 hover:from-blue-700 hover:to-indigo-800 text-white rounded-3xl p-6 flex flex-col justify-between cursor-pointer shadow-lg shadow-blue-500/10 transition-all flex-grow min-h-[140px]"
            >
              <div className="flex justify-between items-start">
                <div className="bg-white/15 p-2 rounded-xl">
                  <Award className="w-6 h-6 text-white" />
                </div>
                <span className="text-[10px] bg-white/20 px-2 py-0.5 rounded-full font-bold uppercase">
                  Faol Fuqaro
                </span>
              </div>
              <div className="space-y-1 mt-4">
                <h4 className="font-semibold text-base leading-snug">Raqamli tashabbus ko'rsating</h4>
                <p className="text-white/85 text-xs">Murojaat kiritib, mahalamizni obod va rivojlangan qilishda ishtirok eting.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Trust and Partners Section (Screenshot 4 footer segment) */}
      <section className="w-full max-w-7xl mx-auto border-t border-slate-200/50 dark:border-slate-800/80 pt-16">
        <p className="text-center font-label-md text-label-md text-slate-400 dark:text-slate-500 uppercase tracking-widest font-extrabold mb-10">
          Ishonchli va hamkor portallar
        </p>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 opacity-60 dark:opacity-40 grayscale hover:grayscale-0 transition-all">
          <div className="flex items-center justify-center gap-3">
            <ShieldCheck className="w-8 h-8 text-blue-600 shrink-0" />
            <span className="font-title-md text-title-md font-bold text-slate-800 dark:text-slate-100">
              Davlat Xizmati
            </span>
          </div>

          <div className="flex items-center justify-center gap-3">
            <Activity className="w-8 h-8 text-emerald-600 shrink-0" />
            <span className="font-title-md text-title-md font-bold text-slate-800 dark:text-slate-100">
              IIB Portali
            </span>
          </div>

          <div className="flex items-center justify-center gap-3">
            <HandHelping className="w-8 h-8 text-red-600 shrink-0" />
            <span className="font-title-md text-title-md font-bold text-slate-800 dark:text-slate-100">
              Sog'liqni Saqlash
            </span>
          </div>

          <div className="flex items-center justify-center gap-3">
            <Building2 className="w-8 h-8 text-indigo-600 shrink-0" />
            <span className="font-title-md text-title-md font-bold text-slate-800 dark:text-slate-100">
              Shahar Hokimiyati
            </span>
          </div>
        </div>
      </section>

      {/* News Details Modal Popover */}
      {selectedNews && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm"
            onClick={() => setSelectedNews(null)}
          />
          <div className="relative bg-white dark:bg-slate-900 w-full max-w-lg rounded-3xl p-6 shadow-2xl overflow-y-auto max-h-[90vh] z-50 animate-in fade-in zoom-in-95 duration-200">
            <div className="rounded-2xl overflow-hidden aspect-video relative mb-4">
              <img
                alt={selectedNews.title}
                className="w-full h-full object-cover"
                src={selectedNews.imageUrl}
              />
              <span className="absolute top-3 left-3 bg-blue-600 text-white text-xs font-bold px-2.5 py-1 rounded-full uppercase tracking-wider">
                {selectedNews.category}
              </span>
            </div>
            <h4 className="font-title-md text-title-md font-extrabold text-slate-900 dark:text-slate-50 mb-2 leading-snug">
              {selectedNews.title}
            </h4>
            <div className="flex items-center gap-4 text-xs text-slate-400 font-medium mb-4">
              <span>Sana: {selectedNews.date}</span>
              <span>Ko'rishlar: {selectedNews.views} marta</span>
            </div>
            <p className="font-body-md text-body-md text-slate-650 dark:text-slate-350 leading-relaxed whitespace-pre-wrap">
              {selectedNews.content}
            </p>
            <button
              onClick={() => setSelectedNews(null)}
              className="mt-6 w-full py-3 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 font-semibold rounded-2xl transition-all"
            >
              Yopish
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
