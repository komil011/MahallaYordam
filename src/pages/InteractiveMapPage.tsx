import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { RequestItem, CategoryType } from '../types';
import {
  MapPin,
  Clock,
  CheckCircle,
  Filter,
  Eye,
  Info,
  Layers,
  Sparkles,
  Plus,
  Minus
} from 'lucide-react';

export const InteractiveMapPage: React.FC = () => {
  const { requests } = useApp();
  const [filterCategory, setFilterCategory] = useState<string>('Barchasi');
  const [selectedPin, setSelectedPin] = useState<RequestItem | null>(null);

  // Filter pins based on coordinates and active Category select
  const filteredPins = requests.filter(req => {
    return filterCategory === 'Barchasi' || req.category === filterCategory;
  });

  // Unique styling helpers
  const categoryColors: Record<CategoryType, string> = {
    Kommunal: 'text-blue-500',
    Xavfsizlik: 'text-amber-500',
    'Ijtimoiy yordam': 'text-red-500',
    Obodonlashtirish: 'text-emerald-500',
    Sanitariya: 'text-indigo-500',
    Boshqa: 'text-slate-500'
  };

  return (
    <div className="space-y-6 pb-12 animate-in fade-in duration-300">
      
      {/* Filters bar overlays */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-white/70 dark:bg-slate-900/70 backdrop-blur border dark:border-slate-800 p-4 rounded-2xl shadow-sm">
        <div className="flex items-center gap-2">
          <Layers className="w-5 h-5 text-blue-600" />
          <div>
            <h4 className="font-bold text-slate-900 dark:text-slate-50 text-sm">Xarita qatlamlari</h4>
            <p className="text-[11px] text-slate-400">Kerakli bo'lim daxllarini ko'rish uchun tanlang</p>
          </div>
        </div>

        <div className="flex items-center gap-3 w-full sm:w-auto">
          <div className="flex items-center gap-1.5 bg-slate-105 bg-slate-100 dark:bg-slate-950 px-3 py-1.5 rounded-xl border dark:border-slate-850 w-full sm:w-auto text-xs font-bold text-slate-700 dark:text-slate-300">
            <Filter className="w-4 h-4 text-slate-400" />
            <select
              value={filterCategory}
              onChange={(e) => setFilterCategory(e.target.value)}
              className="bg-transparent border-none outline-none focus:ring-0 cursor-pointer w-full"
            >
              <option value="Barchasi">Barcha Muammolar</option>
              <option value="Kommunal">Kommunal xizmatlar</option>
              <option value="Yo'l infratuzilmasi">Yo'l infratuzilmasi</option>
              <option value="Xavfsizlik">Xavfsizlik</option>
              <option value="Obodonlashtirish">Obodonlashtirish</option>
              <option value="Sanitariya">Sanitariya</option>
            </select>
          </div>
        </div>
      </div>

      {/* Main Map Box Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        
        {/* Large Vector Map Canvas */}
        <div className="lg:col-span-8 bg-slate-105 bg-slate-100 dark:bg-slate-950/20 rounded-3xl overflow-hidden relative shadow-inner aspect-[4/3] min-h-[400px] border dark:border-slate-800">
          
          {/* Tashkent Map blueprint texture */}
          <div className="absolute inset-0 select-none">
            <img
              alt="Vector scale map layout representing residential quarters"
              className="w-full h-full object-cover grayscale opacity-55 dark:opacity-30"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuCopTs6WaDhhwK8i4TI7n-0wNOVHUmV6NjsujbwQmSYoGGXYLD9J9CV66UnI0ovu37KJocdoIs9EvqcInnp2b9Ojkf7jvWtXgQJsiLYzPIfygConKhg_em2i_kmb0RcDLyfSqzO595ag4kNboAHZAOcZN94_UOokds7e1rRch1v3Y_ejXbCeHr3Bag36SL5HhAQELzmZ-FSbzhzvTzi-dC7oxCnZLZxtzFXCESbwtNf6RSRouYmk_D6IGkeqDEgeZu-APbD2-pNXdc"
            />
            <div className="absolute inset-0 bg-blue-600/5"></div>
          </div>

          {/* Render all chiptas dynamically based on lat/lng scaling offsets */}
          {filteredPins.map((pin, i) => {
            // Deduce relative canvas placement using mock math based from lat/lng values
            const leftPct = 15 + ((pin.location.lng - 69.27) * 1230) % 70;
            const topPct = 20 + ((pin.location.lat - 41.34) * 1340) % 65;

            const isSelected = selectedPin?.id === pin.id;
            const categoryColor = categoryColors[pin.category] || 'text-blue-500';

            return (
              <button
                key={pin.id}
                onClick={() => setSelectedPin(pin)}
                className={`absolute transition-all duration-300 animate-in fade-in hover:scale-125 z-20 ${
                  isSelected ? 'scale-130' : ''
                }`}
                style={{
                  left: `${leftPct}%`,
                  top: `${topPct}%`,
                  transform: 'translate(-50%, -50%)'
                }}
              >
                <div className="relative group/pin">
                  <MapPin className={`w-9 h-9 ${categoryColor} filter drop-shadow-lg`} fill="currentColor" fillOpacity={isSelected ? 0.35 : 0.1} />
                  
                  {/* Subtle pulsing background behind active pins */}
                  <span className={`absolute inset-0 rounded-full scale-110 -z-10 animate-ping opacity-30 ${
                    pin.status === 'Yangi' ? 'bg-blue-400' : 'bg-amber-400'
                  }`} style={{ animationDuration: '3s' }}></span>

                  {/* Micro label tooltip on hover */}
                  <span className="absolute bg-slate-900/90 dark:bg-slate-950 text-white text-[9px] font-bold py-1 px-2.5 rounded shadow-lg border border-white/10 hidden group-hover/pin:block bottom-10 left-1/2 -translate-x-1/2 whitespace-nowrap z-50">
                    {pin.title}
                  </span>
                </div>
              </button>
            );
          })}

          {/* Map info card banner helper */}
          <div className="absolute bottom-4 left-4 bg-white/90 dark:bg-slate-900/95 backdrop-blur p-4 rounded-xl shadow border dark:border-slate-800 space-y-1 text-xs select-none pointer-events-none">
            <span className="font-bold flex items-center gap-1 text-slate-800 dark:text-slate-200">
              <Info className="w-3.5 h-3.5 text-blue-500" />
              Yordamchi ko'rsatma
            </span>
            <p className="text-slate-500 dark:text-slate-400 font-medium">Batafsil ma'lumot olish uchun pinlarning ustiga bosing!</p>
          </div>

          {/* Interactive Zoom tools overlay */}
          <div className="absolute right-4 top-4 flex flex-col gap-1.5">
            <button className="w-9 h-9 bg-white dark:bg-slate-800 rounded-lg shadow border dark:border-slate-700 flex items-center justify-center hover:bg-slate-100">
              <Plus className="w-4 h-4 text-slate-600 dark:text-slate-300" />
            </button>
            <button className="w-9 h-9 bg-white dark:bg-slate-800 rounded-lg shadow border dark:border-slate-700 flex items-center justify-center hover:bg-slate-100">
              <Minus className="w-4 h-4 text-slate-600 dark:text-slate-300" />
            </button>
          </div>
        </div>

        {/* Selected Pin Details Widget sidebar */}
        <div className="lg:col-span-4 bg-white/50 dark:bg-slate-900 rounded-3xl p-6 border border-slate-200/50 dark:border-slate-800 shadow-sm flex flex-col justify-between">
          {selectedPin ? (
            <div className="space-y-6 animate-in fade-in duration-200">
              <div className="flex justify-between items-start">
                <span className="text-[10px] bg-blue-105 bg-blue-100 dark:bg-blue-900/40 text-blue-600 dark:text-blue-400 px-2.5 py-1 rounded-full font-bold uppercase tracking-wider">
                  {selectedPin.category}
                </span>
                <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold ${
                  selectedPin.status === 'Yangi' ? 'bg-blue-100 text-blue-700' : 'bg-emerald-100 text-emerald-700'
                }`}>
                  {selectedPin.status}
                </span>
              </div>

              <div className="space-y-2">
                <h4 className="font-bold text-slate-900 dark:text-slate-50 text-base leading-snug">
                  {selectedPin.title}
                </h4>
                <p className="text-slate-500 dark:text-slate-400 text-xs font-mono">
                  ID: #{selectedPin.id} | Yozuv: {selectedPin.date}
                </p>
              </div>

              <div className="space-y-1.5 bg-slate-100/40 dark:bg-slate-950 p-3 rounded-xl border dark:border-slate-850">
                <p className="text-[11px] text-slate-400 font-extrabold uppercase tracking-wide">Yuboruvchi shaxs</p>
                <div className="flex items-center gap-2">
                  <div className="w-7 h-7 rounded-full bg-slate-200 dark:bg-slate-800 font-bold flex items-center justify-center text-xs">
                    {selectedPin.userAvatarSeed || 'AR'}
                  </div>
                  <span className="font-bold text-sm text-slate-800 dark:text-slate-200">{selectedPin.userFullName}</span>
                </div>
              </div>

              <div className="space-y-1.5">
                <p className="text-[11px] text-slate-400 font-extrabold uppercase tracking-wide">Muammo sharhi</p>
                <p className="text-slate-600 dark:text-slate-350 text-xs leading-relaxed whitespace-pre-wrap">
                  {selectedPin.description}
                </p>
              </div>

              <div className="space-y-1 border-t dark:border-slate-800 pt-4">
                <p className="text-[11px] text-slate-400 font-extrabold uppercase tracking-wide">Mo'ljal Manzil</p>
                <p className="text-slate-705 dark:text-slate-350 text-xs font-medium flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-red-500 shrink-0"></span>
                  {selectedPin.location.address}
                </p>
              </div>
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center text-center py-20 gap-4 text-slate-400">
              <Sparkles className="w-12 h-12 text-blue-500 shrink-0 opacity-40 animate-pulse" />
              <div className="space-y-1">
                <p className="font-bold text-slate-700 dark:text-slate-300 text-sm">Chipta tanlanmagan</p>
                <p className="text-[11px] max-w-xs leading-relaxed">
                  Muammoning tafsilotlarini va mas'ullarini ko'rish uchun xaritadagi istalgan pinni bosing!
                </p>
              </div>
            </div>
          )}

          {selectedPin && (
            <button
              onClick={() => setSelectedPin(null)}
              className="mt-6 w-full py-3 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-600 dark:text-slate-300 font-extrabold rounded-2xl text-xs transition-colors"
            >
              Tanlovni bekor qilish
            </button>
          )}
        </div>

      </div>

    </div>
  );
};
