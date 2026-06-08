import React from 'react';
import { useApp } from '../context/AppContext';
import {
  Lightbulb,
  CheckCircle,
  Clock,
  TrendingUp,
  BarChart2,
  HeartHandshake
} from 'lucide-react';

export const ReportsPage: React.FC = () => {
  const { requests } = useApp();

  const total = requests.length;
  const solved = requests.filter(r => r.status === 'Hal etildi').length;
  const pending = requests.filter(r => r.status === 'Jarayonda' || r.status === 'Yangi').length;

  const solveRatio = total > 0 ? Math.round((solved / total) * 100) : 94;

  return (
    <div className="space-y-8 pb-12 animate-in fade-in duration-300">
      
      {/* Metrics Row */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white/50 dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800 p-6 rounded-2xl flex items-center justify-between shadow-sm">
          <div className="space-y-1">
            <span className="text-xs text-slate-400 font-extrabold uppercase">O'rtacha ko'rib chiqish</span>
            <h3 className="text-3xl font-black text-slate-905 dark:text-white">2.4 kun</h3>
            <p className="text-[10px] text-emerald-500 font-bold">O'tgan oyga nisbatan -12% tezroq</p>
          </div>
          <div className="w-12 h-12 bg-emerald-100/70 dark:bg-emerald-900/30 text-emerald-600 rounded-xl flex items-center justify-center">
            <Clock className="w-6 h-6" />
          </div>
        </div>

        <div className="bg-white/50 dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800 p-6 rounded-2xl flex items-center justify-between shadow-sm">
          <div className="space-y-1">
            <span className="text-xs text-slate-400 font-extrabold uppercase">Ijobiy hal etilganlar</span>
            <h3 className="text-3xl font-black text-slate-905 dark:text-white">{solveRatio}%</h3>
            <p className="text-[10px] text-blue-500 font-bold">Sifat darajasi eng baland</p>
          </div>
          <div className="w-12 h-12 bg-blue-100/70 dark:bg-blue-900/30 text-blue-600 rounded-xl flex items-center justify-center">
            <CheckCircle className="w-6 h-6" />
          </div>
        </div>

        <div className="bg-white/50 dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800 p-6 rounded-2xl flex items-center justify-between shadow-sm">
          <div className="space-y-1">
            <span className="text-xs text-slate-400 font-extrabold uppercase">Jamoatchilik ishtiroki</span>
            <h3 className="text-3xl font-black text-slate-905 dark:text-white">+1,240</h3>
            <p className="text-[10px] text-amber-500 font-bold">Ko'ngillilar faolligi yuqori</p>
          </div>
          <div className="w-12 h-12 bg-amber-100/70 dark:bg-amber-900/30 text-amber-550 text-amber-600 rounded-xl flex items-center justify-center">
            <HeartHandshake className="w-6 h-6" />
          </div>
        </div>
      </div>

      {/* Main Analysis Chart Section */}
      <div className="bg-white/50 dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800 p-6 rounded-3xl space-y-6">
        <div>
          <h4 className="font-bold text-slate-900 dark:text-white text-base">Oylik hisobotlar dinamikasi</h4>
          <p className="text-xs text-slate-400 mt-1">Yarim yillik hal qilingan chiptalar taqqosiy jadvali</p>
        </div>

        {/* Dynamic bar charts */}
        <div className="h-64 flex items-end justify-between border-b pb-4 px-4 font-mono text-xs text-slate-400 dark:border-slate-800/80">
          {[
            { month: 'Yanvar', value: 45 },
            { month: 'Fevral', value: 62 },
            { month: 'Mart', value: 85 },
            { month: 'Aprel', value: 110 },
            { month: 'May', value: 140 },
            { month: 'Iyun', value: 185 }
          ].map(item => {
            return (
              <div key={item.month} className="flex flex-col items-center gap-3 grow group">
                <div className="w-12 sm:w-16 bg-slate-100 dark:bg-slate-950/60 rounded-t-xl h-44 flex items-end overflow-hidden">
                  <div
                    className="w-full bg-blue-600/30 dark:bg-blue-400/30 group-hover:bg-blue-600 transition-all rounded-t-lg"
                    style={{ height: `${(item.value / 200) * 100}%` }}
                  />
                </div>
                <span className="font-sans font-bold text-[10px] sm:text-xs text-slate-500">{item.month}</span>
                <span className="text-[10px] text-blue-500 font-bold hidden group-hover:block">{item.value} chipta</span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Extra informational context boxes */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-slate-100/50 dark:bg-slate-900/50 border dark:border-slate-800 p-6 rounded-2xl space-y-3">
          <span className="flex items-center gap-2 font-bold text-slate-900 dark:text-slate-100 text-sm">
            <TrendingUp className="w-5 h-5 text-emerald-500" />
            Eng faol sohalar tahlili (Top Category)
          </span>
          <p className="text-xs text-slate-500 leading-relaxed">
            Mahallada yuborilgan chiptalarning eng ko'p qismi <b>Kommunal xizmatlar</b> va <b>Yo'lak infratuzilmasi</b> turlariga to'g'ri kelmoqda. Bu ushbu sohalarga davlat xizmatlarini jalb qilish zaruratidan dalolat beradi.
          </p>
        </div>

        <div className="bg-slate-105 bg-slate-100/50 dark:bg-slate-900/50 border dark:border-slate-800 p-6 rounded-2xl space-y-3">
          <span className="flex items-center gap-2 font-bold text-slate-900 dark:text-slate-100 text-sm">
            <BarChart2 className="w-5 h-5 text-blue-500" />
            Maqsad va Natija
          </span>
          <p className="text-xs text-slate-500 leading-relaxed">
            Raqamli mahalla tizimining asosiy maqsadi — barcha arizalarni hech qanday cheklovlarsiz <b>48 soat</b> ichida ko'rib chiqib, ularga munosib chora ko'rish ko'rsatkichini 95 foizga yetkazishdir.
          </p>
        </div>
      </div>

    </div>
  );
};
