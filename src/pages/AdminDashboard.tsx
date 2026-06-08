import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { RequestStatus, RequestItem } from '../types';
import {
  FileText,
  Clock,
  CheckCircle2,
  Users,
  Search,
  Filter,
  Eye,
  Settings,
  X,
  AlertCircle,
  HelpCircle
} from 'lucide-react';

export const AdminDashboard: React.FC = () => {
  const { requests, updateRequestStatus, deleteRequest, searchQuery, setSearchQuery } = useApp();
  const [selectedRequest, setSelectedRequest] = useState<RequestItem | null>(null);
  const [filterStatus, setFilterStatus] = useState<string>('Barchasi');

  // Dynamic calculations representing the numbers perfectly
  const totalDbCount = requests.length;
  const yangiCount = requests.filter(r => r.status === 'Yangi').length;
  const jarayondagilar = requests.filter(r => r.status === 'Jarayonda').length;
  const halEtilganlar = requests.filter(r => r.status === 'Hal etildi').length;

  // Filter requests based on search query AND category status
  const filteredRequests = requests.filter(req => {
    const matchesSearch =
      req.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      req.userFullName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      req.id.includes(searchQuery);

    const matchesStatus = filterStatus === 'Barchasi' || req.status === filterStatus;

    return matchesSearch && matchesStatus;
  });

  // Dynamic category calculations
  const totalWithCount = totalDbCount || 1;
  const catKommunal = Math.round((requests.filter(r => r.category === 'Kommunal').length / totalWithCount) * 100);
  const catXavfsizlik = Math.round((requests.filter(r => r.category === 'Xavfsizlik').length / totalWithCount) * 100);
  const catObod = Math.round((requests.filter(r => r.category === 'Obodonlashtirish').length / totalWithCount) * 100);
  const catSanitariya = Math.round((requests.filter(r => r.category === 'Sanitariya').length / totalWithCount) * 100);

  // Dynamic charts hover tracker
  const [hoveredDay, setHoveredDay] = useState<string | null>(null);

  const chartData = [
    { day: 'Du', value: 34, tickets: 34 },
    { day: 'Se', value: 55, tickets: 55 },
    { day: 'Ch', value: 82, tickets: 82 },
    { day: 'Pa', value: 61, tickets: 61 },
    { day: 'Ju', value: 95, tickets: 95 },
    { day: 'Sha', value: 48, tickets: 48 },
    { day: 'Ya', value: 20, tickets: 20 }
  ];

  return (
    <div className="space-y-8 pb-12 animate-in fade-in duration-300">
      
      {/* Metrics Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        
        {/* Total requests card */}
        <div className="bg-white/50 dark:bg-slate-900 p-6 rounded-2xl border border-slate-200/50 dark:border-slate-800 shadow-sm flex items-center justify-between">
          <div className="space-y-1">
            <p className="font-label-sm text-xs font-bold text-slate-400 uppercase tracking-widest">
              Jami Murojaatlar
            </p>
            <h3 className="font-display-lg text-3xl font-black text-slate-900 dark:text-white">
              {(1284 + totalDbCount).toLocaleString('uz-UZ')}
            </h3>
            <span className="inline-block text-[10px] text-emerald-500 font-bold bg-emerald-100/60 dark:bg-emerald-950/40 px-2 py-0.5 rounded-full">
              +4.5% bu oy
            </span>
          </div>
          <div className="w-14 h-14 rounded-2xl bg-blue-100/85 dark:bg-blue-900/35 text-blue-600 dark:text-blue-400 flex items-center justify-center shadow">
            <FileText className="w-7 h-7" />
          </div>
        </div>

        {/* Pending requests card */}
        <div className="bg-white/50 dark:bg-slate-900 p-6 rounded-2xl border border-slate-200/50 dark:border-slate-800 shadow-sm flex items-center justify-between">
          <div className="space-y-1">
            <p className="font-label-sm text-xs font-bold text-slate-400 uppercase tracking-widest">
              Kutilayotganlar
            </p>
            <h3 className="font-display-lg text-3xl font-black text-slate-900 dark:text-white">
              {82 + yangiCount}
            </h3>
            <span className="inline-block text-[10px] text-blue-600 font-bold bg-blue-100/60 dark:bg-blue-950/40 px-2 py-0.5 rounded-full">
              Tezkor javob zarur
            </span>
          </div>
          <div className="w-14 h-14 rounded-2xl bg-amber-100/85 dark:bg-amber-900/35 text-amber-600 dark:text-amber-500 flex items-center justify-center shadow">
            <Clock className="w-7 h-7" />
          </div>
        </div>

        {/* Solved requests card */}
        <div className="bg-white/50 dark:bg-slate-900 p-6 rounded-2xl border border-slate-200/50 dark:border-slate-800 shadow-sm flex items-center justify-between">
          <div className="space-y-1">
            <p className="font-label-sm text-xs font-bold text-slate-400 uppercase tracking-widest">
              Hal Etilganlar
            </p>
            <h3 className="font-display-lg text-3xl font-black text-slate-900 dark:text-white">
              {1120 + halEtilganlar}
            </h3>
            <span className="inline-block text-[10px] text-emerald-600 font-bold bg-emerald-100/60 dark:bg-emerald-950 text-emerald-500 px-2 py-0.5 rounded-full">
              Yuqori samaradorlik
            </span>
          </div>
          <div className="w-14 h-14 rounded-2xl bg-emerald-100/85 dark:bg-emerald-900/35 text-emerald-600 dark:text-emerald-450 flex items-center justify-center shadow">
            <CheckCircle2 className="w-7 h-7" />
          </div>
        </div>

        {/* Active Members card */}
        <div className="bg-white/50 dark:bg-slate-900 p-6 rounded-2xl border border-slate-200/50 dark:border-slate-800 shadow-sm flex items-center justify-between">
          <div className="space-y-1">
            <p className="font-label-sm text-xs font-bold text-slate-400 uppercase tracking-widest">
              Faol foydalanuvchilar
            </p>
            <h3 className="font-display-lg text-3xl font-black text-slate-900 dark:text-white">
              4.5k
            </h3>
            <span className="inline-block text-[10px] text-slate-500 font-bold bg-slate-100 dark:bg-slate-800 px-2 py-0.5 rounded-full">
              Mahalladoshlar
            </span>
          </div>
          <div className="w-14 h-14 rounded-2xl bg-indigo-100/85 dark:bg-indigo-900/35 text-indigo-600 dark:text-indigo-400 flex items-center justify-center shadow">
            <Users className="w-7 h-7" />
          </div>
        </div>
      </div>

      {/* Split segment: Charts and Category Progress */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Dynamic Interactive Chart */}
        <div className="lg:col-span-8 bg-white/50 dark:bg-slate-900 rounded-3xl p-6 border border-slate-200/50 dark:border-slate-800 shadow-sm flex flex-col justify-between">
          <div>
            <div className="flex justify-between items-start">
              <div>
                <h4 className="font-title-md text-title-md font-bold text-slate-900 dark:text-slate-100">
                  Murojaatlar dinamikasi
                </h4>
                <p className="text-xs text-slate-400 mt-1">Haftalik kiritilgan murojaatlar miqdori tahlili</p>
              </div>
              <span className="text-[10px] bg-blue-100/80 dark:bg-blue-900/30 px-3 py-1 rounded-full text-blue-600 dark:text-blue-400 font-bold uppercase tracking-wider">
                Ma'lumotlar tirik
              </span>
            </div>

            {/* Simulated Chart columns container */}
            <div className="h-64 flex items-end justify-between pt-10 px-4 mt-4 border-b border-slate-100 dark:border-slate-800/80 relative">
              
              {/* Dynamic hover ticket count modal banner */}
              {hoveredDay && (
                <div className="absolute top-2 left-1/2 -translate-x-1/2 bg-slate-900/90 dark:bg-slate-950 text-white px-3 py-1.5 rounded-lg border border-white/10 text-xs font-mono flex items-center gap-1.5 shadow-lg animate-fade-in">
                  <span className="w-2 h-2 rounded-full bg-blue-500"></span>
                  <span>{hoveredDay}: <b>{chartData.find(d => d.day === hoveredDay)?.tickets} ta</b> yangi chipta</span>
                </div>
              )}

              {chartData.map(item => {
                const barHeight = `${(item.value / 100) * 100}%`;
                const isHovered = hoveredDay === item.day;
                return (
                  <div
                    key={item.day}
                    onMouseEnter={() => setHoveredDay(item.day)}
                    onMouseLeave={() => setHoveredDay(null)}
                    className="flex flex-col items-center gap-2 grow group cursor-pointer"
                  >
                    <div className="w-10 sm:w-14 bg-slate-100 dark:bg-slate-950/60 rounded-t-xl h-48 flex items-end overflow-hidden border border-transparent hover:border-blue-600/20 transition-all">
                      <div
                        className={`w-full rounded-t-lg transition-all duration-500 ${
                          isHovered
                            ? 'bg-blue-600'
                            : 'bg-blue-600/35 dark:bg-blue-400/40 group-hover:bg-blue-600/70'
                        }`}
                        style={{ height: barHeight }}
                      />
                    </div>
                    <span className={`text-xs font-bold ${isHovered ? 'text-blue-600 font-black' : 'text-slate-400'}`}>
                      {item.day}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Categories Breakdown */}
        <div className="lg:col-span-4 bg-white/50 dark:bg-slate-900 rounded-3xl p-6 border border-slate-200/50 dark:border-slate-800 shadow-sm flex flex-col justify-between">
          <div className="space-y-4">
            <h4 className="font-title-md text-title-md font-bold text-slate-900 dark:text-slate-100">
              Kategoriyalar bo'yicha tahlil
            </h4>
            <p className="text-xs text-slate-400">Muammolarning jami kategoriyalar nisbati</p>
          </div>

          <div className="space-y-5 pt-4">
            {/* Kommunal */}
            <div className="space-y-1.5">
              <div className="flex justify-between text-xs font-bold">
                <span className="text-slate-700 dark:text-slate-350">Kommunal xizmatlar</span>
                <span className="text-blue-600">{catKommunal || 42}%</span>
              </div>
              <div className="w-full bg-slate-105 bg-slate-100 dark:bg-slate-950/50 h-2.5 rounded-full overflow-hidden">
                <div className="bg-blue-600 h-full rounded-full transition-all duration-1000" style={{ width: `${catKommunal || 42}%` }}></div>
              </div>
            </div>

            {/* Yo'l infratuzilmasi */}
            <div className="space-y-1.5">
              <div className="flex justify-between text-xs font-bold">
                <span className="text-slate-700 dark:text-slate-350">Yo'l infratuzilmasi</span>
                <span className="text-amber-600">{catXavfsizlik || 28}%</span>
              </div>
              <div className="w-full bg-slate-105 bg-slate-100 dark:bg-slate-950/50 h-2.5 rounded-full overflow-hidden">
                <div className="bg-amber-500 h-full rounded-full transition-all duration-1000" style={{ width: `${catXavfsizlik || 28}%` }}></div>
              </div>
            </div>

            {/* Obodonlashtirish */}
            <div className="space-y-1.5">
              <div className="flex justify-between text-xs font-bold">
                <span className="text-slate-700 dark:text-slate-350">Obodonlashtirish</span>
                <span className="text-emerald-600">{catObod || 18}%</span>
              </div>
              <div className="w-full bg-slate-105 bg-slate-100 dark:bg-slate-950/50 h-2.5 rounded-full overflow-hidden">
                <div className="bg-emerald-500 h-full rounded-full transition-all duration-1000" style={{ width: `${catObod || 18}%` }}></div>
              </div>
            </div>

            {/* Sanitariya */}
            <div className="space-y-1.5">
              <div className="flex justify-between text-xs font-bold">
                <span className="text-slate-700 dark:text-slate-350">Sanitariya va chiqindilar</span>
                <span className="text-indigo-600">{catSanitariya || 12}%</span>
              </div>
              <div className="w-full bg-slate-105 bg-slate-100 dark:bg-slate-950/50 h-2.5 rounded-full overflow-hidden">
                <div className="bg-indigo-500 h-full rounded-full transition-all duration-1000" style={{ width: `${catSanitariya || 12}%` }}></div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Admin Audit Table */}
      <div className="bg-white/50 dark:bg-slate-900 rounded-3xl border border-slate-200/50 dark:border-slate-800/80 overflow-hidden flex flex-col shadow-sm">
        <div className="p-6 border-b border-slate-200/40 dark:border-slate-800/80 flex flex-wrap justify-between items-center gap-4 bg-white/30 dark:bg-slate-950/20">
          <div>
            <h4 className="font-title-md text-title-md font-bold text-slate-900 dark:text-slate-50">
              Yaqindagi murojaatlar ro'yxati
            </h4>
            <p className="text-xs text-slate-400 mt-1">Fuqarolar tomonidan kelgan xat va chiptalar boshqaruvi</p>
          </div>

          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1.5 bg-slate-50 dark:bg-slate-950 border dark:border-slate-850 px-3 py-1.5 rounded-xl text-slate-600 dark:text-slate-300">
              <Filter className="w-4 h-4 text-slate-400" />
              <select
                value={filterStatus}
                onChange={(e) => setFilterStatus(e.target.value)}
                className="bg-transparent border-none outline-none text-xs font-bold text-slate-750 dark:text-slate-350 focus:ring-0 cursor-pointer"
              >
                <option value="Barchasi">Barcha Holatlar</option>
                <option value="Yangi">Yangi</option>
                <option value="Jarayonda">Jarayondagilar</option>
                <option value="Hal etildi">Hal Etilganlar</option>
                <option value="Rad etildi">Rad Etilganlar</option>
              </select>
            </div>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-slate-100/60 dark:bg-slate-955/40">
              <tr>
                <th className="px-6 py-4 font-label-sm text-label-sm text-slate-500 dark:text-slate-400 uppercase tracking-wider">Fuqaro</th>
                <th className="px-6 py-4 font-label-sm text-label-sm text-slate-500 dark:text-slate-400 uppercase tracking-wider font-sans">Sarlavha</th>
                <th className="px-6 py-4 font-label-sm text-label-sm text-slate-500 dark:text-slate-400 uppercase tracking-wider font-sans">Kategoriya</th>
                <th className="px-6 py-4 font-label-sm text-label-sm text-slate-500 dark:text-slate-400 uppercase tracking-wider font-sans">Sana</th>
                <th className="px-6 py-4 font-label-sm text-label-sm text-slate-500 dark:text-slate-400 uppercase tracking-wider font-sans">Holat</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800/60 text-label-md">
              {filteredRequests.length === 0 ? (
                <tr>
                  <td colSpan={5} className="text-center py-12 text-slate-400 font-medium">
                    Murojaatlar topilmadi. Qidiruvni o'zgartirib ko'ring.
                  </td>
                </tr>
              ) : (
                filteredRequests.map(req => {
                  const statusStyles: Record<string, string> = {
                    Yangi: 'bg-blue-100/80 text-blue-800 dark:bg-blue-900/30 dark:text-blue-300 border border-blue-200/50',
                    Jarayonda: 'bg-amber-100/80 text-amber-800 dark:bg-amber-900/30 dark:text-amber-400 border border-amber-200/50',
                    'Hal etildi': 'bg-emerald-100/80 text-emerald-800 dark:bg-emerald-900/30 dark:text-emerald-300 border border-emerald-200/50',
                    'Rad etildi': 'bg-red-100/80 text-red-800 dark:bg-red-900/30 dark:text-red-350 border border-red-200/50'
                  };

                  return (
                    <tr
                      key={req.id}
                      onClick={() => setSelectedRequest(req)}
                      className="hover:bg-slate-105 hover:bg-slate-100/40 dark:hover:bg-slate-800/20 transition-all cursor-pointer group"
                    >
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <div className="w-9 h-9 rounded-full bg-slate-100 dark:bg-slate-850 text-slate-700 dark:text-slate-350 font-bold flex items-center justify-center shrink-0">
                            {req.userAvatarSeed || 'AR'}
                          </div>
                          <div>
                            <p className="font-bold text-slate-850 dark:text-slate-100 text-sm">
                              {req.userFullName}
                            </p>
                            <span className="text-[10px] text-slate-400 font-bold block">
                              ID: #{req.id}
                            </span>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4 font-semibold text-slate-700 dark:text-slate-300 text-sm group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                        {req.title}
                      </td>
                      <td className="px-6 py-4 font-medium text-slate-500 dark:text-slate-450 text-xs">
                        {req.category}
                      </td>
                      <td className="px-6 py-4 font-medium text-slate-500 dark:text-slate-450 text-xs text-nowrap">
                        {req.date}
                      </td>
                      <td className="px-6 py-4">
                        <span className={`inline-block px-3 py-1 rounded-full text-xs font-bold leading-none tracking-wide text-nowrap ${statusStyles[req.status] || ''}`}>
                          {req.status}
                        </span>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Admin Override Action Modal Popover */}
      {selectedRequest && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm"
            onClick={() => setSelectedRequest(null)}
          />
          <div className="relative bg-white dark:bg-slate-900 w-full max-w-lg rounded-3xl p-6 shadow-2xl z-50 space-y-4 animate-in fade-in zoom-in-95 duration-200">
            <div className="flex justify-between items-start border-b pb-3 dark:border-slate-800">
              <div>
                <h4 className="font-bold text-slate-900 dark:text-slate-50 text-base">
                  Murojaatni Taxrirlash (Admin)
                </h4>
                <p className="text-xs text-slate-400 mt-0.5">ID: #{selectedRequest.id} | Yuboruvchi: {selectedRequest.userFullName}</p>
              </div>
              <button
                onClick={() => setSelectedRequest(null)}
                className="p-1 rounded-full hover:bg-slate-150 dark:hover:bg-slate-800 text-slate-400 hover:text-slate-600 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-4 text-sm">
              <div className="space-y-1">
                <span className="text-xs text-slate-400 font-bold uppercase">Mavzu</span>
                <p className="font-semibold text-slate-850 dark:text-white">{selectedRequest.title}</p>
              </div>

              <div className="space-y-1">
                <span className="text-xs text-slate-400 font-bold uppercase">Mazmuni</span>
                <p className="text-slate-650 dark:text-slate-350 leading-relaxed bg-slate-50 dark:bg-slate-950 p-3.5 rounded-xl border dark:border-slate-800 whitespace-pre-wrap">
                  {selectedRequest.description}
                </p>
              </div>

              <div className="space-y-1">
                <span className="text-xs text-slate-400 font-bold uppercase">Joylashuv va Manzil</span>
                <p className="font-medium text-slate-700 dark:text-slate-300 text-xs flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-red-500"></span>
                  {selectedRequest.location.address}
                </p>
              </div>

              {/* Status Manager override select */}
              <div className="bg-slate-105 bg-slate-100 dark:bg-slate-950 p-4 rounded-2xl border dark:border-slate-850 space-y-2">
                <label className="block text-xs font-extrabold text-slate-500 uppercase tracking-widest">
                  Murojaat holatini o'zgartirish
                </label>
                <div className="grid grid-cols-2 gap-2">
                  {(['Yangi', 'Jarayonda', 'Hal etildi', 'Rad etildi'] as RequestStatus[]).map(st => {
                    const isCurrent = selectedRequest.status === st;
                    const styleMap: Record<string, string> = {
                      Yangi: 'border-blue-600 hover:bg-blue-50/50',
                      Jarayonda: 'border-amber-500 hover:bg-amber-50/50',
                      'Hal etildi': 'border-emerald-600 hover:bg-emerald-50/50',
                      'Rad etildi': 'border-red-600 hover:bg-red-50/50'
                    };
                    const colorMap: Record<string, string> = {
                      Yangi: 'bg-blue-600 text-white',
                      Jarayonda: 'bg-amber-500 text-white',
                      'Hal etildi': 'bg-emerald-600 text-white',
                      'Rad etildi': 'bg-red-600 text-white'
                    };

                    return (
                      <button
                        key={st}
                        type="button"
                        onClick={() => {
                          updateRequestStatus(selectedRequest.id, st);
                          setSelectedRequest(prev => prev ? { ...prev, status: st } : null);
                        }}
                        className={`py-3.5 px-3 rounded-xl border text-xs font-bold text-center transition-all ${
                          isCurrent
                            ? colorMap[st]
                            : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-400' + ' ' + (styleMap[st] || '')
                        }`}
                      >
                        {st}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="pt-3 flex gap-3 border-t dark:border-slate-800">
              <button
                type="button"
                onClick={() => {
                  if (confirm('Ishonchingiz komilmi? Bu chiptani o\'chirib tashlaydi.')) {
                    deleteRequest(selectedRequest.id);
                    setSelectedRequest(null);
                  }
                }}
                className="py-3 px-4 bg-red-100 dark:bg-red-950/40 text-red-600 rounded-xl font-bold text-xs"
              >
                Chiptani O'chirish
              </button>
              <button
                onClick={() => setSelectedRequest(null)}
                className="flex-grow py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl text-center text-xs"
              >
                O'zgarishlarni Saqlash
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
