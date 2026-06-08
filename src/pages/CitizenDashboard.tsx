import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import {
  FileText,
  BadgeAlert,
  BadgeCheck,
  ChevronRight,
  MoreVertical,
  MapPin,
  Calendar,
  Lightbulb,
  Trash2,
  Trash,
  Sparkles,
  Award,
  Clock
} from 'lucide-react';
import { motion } from 'motion/react';

export const CitizenDashboard: React.FC = () => {
  const { requests, currentUser, setActiveScreen, deleteRequest } = useApp();
  const [selectedUserRequest, setSelectedUserRequest] = useState<any | null>(null);

  // Filter requests that belong to current simulated user "Aziz Rahimov" (ID: 88421)
  const myRequests = requests.filter(r => r.userId === currentUser.id);

  // Dynamic calculations representing bento card counts perfectly
  const totalMyRequests = myRequests.length;
  const jarayondagilar = myRequests.filter(r => r.status === 'Jarayonda').length;
  const halEtilganlar = myRequests.filter(r => r.status === 'Hal etildi').length;
  const yangiCount = myRequests.filter(r => r.status === 'Yangi').length;

  return (
    <div className="space-y-8 pb-12 animate-in fade-in slide-in-from-bottom-4 duration-300">
      {/* Header Greeting Segment */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
        <div>
          <h2 className="font-headline-lg text-3xl font-black text-slate-900 dark:text-white tracking-tight leading-none">
            Xush kelibsiz, {currentUser.fullName}!
          </h2>
          <p className="font-body-md text-body-md text-slate-500 dark:text-slate-400 mt-2 font-medium">
            Mahallangiz obodonchiligi uchun bugun nima qila olamiz?
          </p>
        </div>
        <div className="bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-500/25 px-4 py-2 rounded-2xl flex items-center gap-2 text-emerald-600 dark:text-emerald-400">
          <Award className="w-5 h-5 shrink-0 animate-spin" style={{ animationDuration: '6s' }} />
          <span className="font-label-md text-label-md font-semibold font-sans">Faol mahalla a'zosi</span>
        </div>
      </div>

      {/* Bento Grid summary cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Total requests card */}
        <div
          onClick={() => setActiveScreen('yangi_murojaat')}
          className="bg-white/50 dark:bg-slate-900 p-6 rounded-2xl border border-slate-200/50 dark:border-slate-800 shadow-sm hover:shadow-md transition-shadow cursor-pointer group relative"
        >
          <div className="flex justify-between items-start mb-4">
            <div className="w-12 h-12 rounded-xl bg-blue-100/70 dark:bg-blue-900/40 text-blue-600 dark:text-blue-400 flex items-center justify-center">
              <FileText className="w-6 h-6" />
            </div>
            {yangiCount > 0 && (
              <span className="text-[10px] bg-blue-100 dark:bg-blue-900 text-blue-600 dark:text-blue-300 px-2.5 py-1 rounded-full font-bold uppercase tracking-wide">
                +{yangiCount} yangi
              </span>
            )}
          </div>
          <p className="font-label-md text-label-md text-slate-500 dark:text-slate-450 font-bold">
            Mening murojaatlarim
          </p>
          <h3 className="text-display-lg font-extrabold text-slate-900 dark:text-slate-50 mt-1 lines-none tracking-tighter">
            {totalMyRequests}
          </h3>
        </div>

        {/* Processing card */}
        <div className="bg-white/50 dark:bg-slate-900 p-6 rounded-2xl border border-slate-200/50 dark:border-slate-800 shadow-sm hover:shadow-md transition-shadow relative">
          <div className="flex justify-between items-start mb-4">
            <div className="w-12 h-12 rounded-xl bg-amber-100/70 dark:bg-amber-900/40 text-amber-600 dark:text-amber-500 flex items-center justify-center">
              <BadgeAlert className="w-6 h-6" />
            </div>
            {/* Volunteers avatars overlapping as in screenshot 2 */}
            <div className="flex -space-x-2 select-none">
              <img
                alt="vol"
                className="w-7 h-7 rounded-full border-2 border-white dark:border-slate-900 object-cover"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDn02pSMk7DQ3e9FSfg4JVL2VTSTb3EbRN4QDNWrTXVd9iOyACm26HWo12dfENR4CmCoNlcZhE8A94DYjDmfxJ-Edp7tZQZGq8YaGZUJ-N4uYWW-PEPCWdGFr6G3mYWcLRts2BGZ3pAqkBj5FZGTr0zbTYzfKoCMcEZeEJEavs7gEVF2FAFL1GOYSMsV7zI-aidkuuequIlc-8CdrbQQOibELA7Pniw_Q5MC0xMr42rb_jjUGh9gNYVv11nCocFwAm3P_57ip2OKaA"
              />
              <img
                alt="vol"
                className="w-7 h-7 rounded-full border-2 border-white dark:border-slate-900 object-cover"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDE5GpgaGgBVaGbKwkGfjJt3IW4eZSNtC3GSBjXWdYzWSBCQpnlkY5riVO0e_tA8uRGK3LFC1hvdU5LX8o32AwJFhuY5hh-cxMYXpN0UGc-G6wHZnKjupOanHGESeYUKLyZNqAGPRDbibGTX9ZZZr5Ce51sjMujSpxhR_-IoUp0q-v-1BZJWpmJgF2swuF8BgFviSP2W59Wf7_PcmcZsxQuQT1nynFLIrld3fQ8yHCdNyzAri3IFwkGGi_jaeAm9v_xMAKfyb1kFgo"
              />
            </div>
          </div>
          <p className="font-label-md text-label-md text-slate-500 dark:text-slate-450 font-bold">
            Jarayonda
          </p>
          <h3 className="text-display-lg font-extrabold text-slate-900 dark:text-slate-50 mt-1 tracking-tighter leading-none">
            {jarayondagilar.toString().padStart(2, '0')}
          </h3>
        </div>

        {/* Resolved check card */}
        <div className="bg-white/50 dark:bg-slate-900 p-6 rounded-2xl border-b-4 border-emerald-500 border border-slate-200/50 dark:border-slate-800 shadow-sm hover:shadow-md transition-shadow">
          <div className="flex justify-between items-start mb-4">
            <div className="w-12 h-12 rounded-xl bg-emerald-100/70 dark:bg-emerald-900/40 text-emerald-600 dark:text-emerald-400 flex items-center justify-center">
              <BadgeCheck className="w-6 h-6" />
            </div>
            {totalMyRequests > 0 ? (
              <span className="text-[10px] text-emerald-600 dark:text-emerald-400 font-extrabold bg-emerald-100 dark:bg-emerald-900/30 px-2.5 py-1 rounded-full uppercase tracking-wide">
                {Math.round((halEtilganlar / totalMyRequests) * 100)}% muvaffaqiyat
              </span>
            ) : (
              <span className="text-[10px] text-slate-400 font-bold bg-slate-100 dark:bg-slate-800 px-2.5 py-1 rounded-full uppercase">
                G'ayratli
              </span>
            )}
          </div>
          <p className="font-label-md text-label-md text-slate-500 dark:text-slate-450 font-bold">
            Hal etildi
          </p>
          <h3 className="text-display-lg font-extrabold text-slate-900 dark:text-slate-50 mt-1 tracking-tighter leading-none">
            {halEtilganlar.toString().padStart(2, '0')}
          </h3>
        </div>
      </div>

      {/* Split section */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left: User requests list table */}
        <div className="lg:col-span-8 bg-white/50 dark:bg-slate-900 rounded-2xl border border-slate-200/50 dark:border-slate-800/80 overflow-hidden flex flex-col shadow-sm">
          <div className="p-6 border-b border-slate-200/40 dark:border-slate-800/80 flex justify-between items-center bg-white/30 dark:bg-slate-950/20">
            <div>
              <h3 className="font-title-md text-title-md font-bold text-slate-900 dark:text-slate-50">
                Mening murojaatlarim ro'yxati
              </h3>
              <p className="text-xs text-slate-400 mt-1">Yozilgan barcha muammolar tahlili</p>
            </div>
            <button
              onClick={() => setActiveScreen('yangi_murojaat')}
              className="text-blue-600 dark:text-blue-400 font-semibold text-label-md flex items-center gap-1 hover:underline"
            >
              <span>Yangi qoldirish</span>
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead className="bg-slate-100/60 dark:bg-slate-950/40">
                <tr>
                  <th className="px-6 py-4 font-label-sm text-label-sm text-slate-500 dark:text-slate-400 uppercase tracking-wider">Mavzu</th>
                  <th className="px-6 py-4 font-label-sm text-label-sm text-slate-500 dark:text-slate-400 uppercase tracking-wider">Sana</th>
                  <th className="px-6 py-4 font-label-sm text-label-sm text-slate-500 dark:text-slate-400 uppercase tracking-wider">Holat</th>
                  <th className="px-6 py-4 font-label-sm text-label-sm text-slate-500 dark:text-slate-400 uppercase tracking-wider text-right">Harakat</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800/60 text-label-md">
                {myRequests.length === 0 ? (
                  <tr>
                    <td colSpan={4} className="text-center py-12 text-slate-400 font-medium">
                      Hali hech qanday murojaat qoldirmagansiz.
                    </td>
                  </tr>
                ) : (
                  myRequests.map(req => {
                    // Status styling helpers
                    const statusStyles: Record<string, string> = {
                      Yangi: 'bg-blue-100/80 text-blue-800 dark:bg-blue-900/30 dark:text-blue-300',
                      Jarayonda: 'bg-amber-100/90 text-amber-800 dark:bg-amber-900/30 dark:text-amber-400',
                      'Hal etildi': 'bg-emerald-100/90 text-emerald-800 dark:bg-emerald-900/30 dark:text-emerald-300',
                      'Rad etildi': 'bg-red-100/80 text-red-800 dark:bg-red-900/30 dark:text-red-350'
                    };

                    return (
                      <tr
                        key={req.id}
                        onClick={() => setSelectedUserRequest(req)}
                        className="hover:bg-slate-100/40 dark:hover:bg-slate-800/20 transition-colors cursor-pointer group"
                      >
                        <td className="px-6 py-4.5">
                          <div className="flex items-center gap-3">
                            <div className="w-9 h-9 rounded-full bg-blue-50 dark:bg-blue-950/40 text-blue-600 dark:text-blue-400 flex items-center justify-center shrink-0">
                              <Lightbulb className="w-5 h-5 group-hover:animate-pulse" />
                            </div>
                            <div>
                              <p className="font-semibold text-slate-850 dark:text-slate-100 text-sm group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                                {req.title}
                              </p>
                              <span className="text-[10px] text-slate-400 font-bold block mt-0.5">
                                {req.category}
                              </span>
                            </div>
                          </div>
                        </td>
                        <td className="px-6 py-4.5 text-slate-500 dark:text-slate-400 text-sm font-medium">
                          {req.date}
                        </td>
                        <td className="px-6 py-4.5">
                          <span className={`inline-block px-3 py-1 rounded-full text-xs font-bold leading-none select-none tracking-wide ${statusStyles[req.status] || ''}`}>
                            {req.status}
                          </span>
                        </td>
                        <td className="px-6 py-4.5 text-right" onClick={(e) => e.stopPropagation()}>
                          <button
                            onClick={() => deleteRequest(req.id)}
                            className="p-2 rounded-lg text-slate-400 hover:text-red-500 hover:bg-red-500/10 transition-colors"
                            title="O'chirish"
                          >
                            <Trash className="w-4 h-4" />
                          </button>
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Right side widgets */}
        <div className="lg:col-span-4 flex flex-col gap-6">
          
          {/* Profile Summary Widget */}
          <div className="bg-white/50 dark:bg-slate-900 rounded-2xl border border-slate-200/50 dark:border-slate-800 p-6 flex flex-col items-center text-center shadow-sm relative overflow-hidden">
            <div className="absolute top-3 right-3">
              <span className="inline-flex items-center gap-1 bg-blue-100/60 dark:bg-blue-950 text-blue-600 dark:text-blue-400 px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wide">
                <Sparkles className="w-3 h-3" />
                Reytingli hamjamiyat
              </span>
            </div>

            <div className="relative mb-4 mt-2">
              <img
                alt="Profile Large"
                className="w-24 h-24 rounded-full border-4 border-white dark:border-slate-800 shadow-lg object-cover"
                src={currentUser.avatarUrl}
              />
              <span className="absolute bottom-0 right-1 w-6 h-6 bg-emerald-500 border-4 border-white dark:border-slate-800 rounded-full"></span>
            </div>

            <h4 className="font-title-md text-title-md font-bold text-slate-900 dark:text-slate-50">
              {currentUser.fullName}
            </h4>
            <p className="font-label-md text-label-md text-slate-500 dark:text-slate-400 mt-1">
              {currentUser.mahalla}
            </p>

            <div className="w-full grid grid-cols-2 gap-4 pt-6 mt-6 border-t border-slate-200/40 dark:border-slate-800/40">
              <div className="text-center">
                <p className="font-display-lg text-[22px] font-extrabold text-blue-600 dark:text-blue-400">
                  {currentUser.rating}
                </p>
                <p className="font-label-sm text-label-sm text-slate-400">FPS Reyting</p>
              </div>
              <div className="text-center">
                <p className="font-display-lg text-[22px] font-extrabold text-emerald-500 dark:text-emerald-400">
                  {currentUser.helps}
                </p>
                <p className="font-label-sm text-label-sm text-slate-400">Yildirim Yordamlar</p>
              </div>
            </div>
          </div>

          {/* Miniature Map preview container */}
          <div
            onClick={() => setActiveScreen('mahalla_xaritasi')}
            className="bg-white/50 dark:bg-slate-900 rounded-2xl border border-slate-200/50 dark:border-slate-800 shadow-sm overflow-hidden group cursor-pointer relative h-[190px] flex flex-col justify-end p-5"
          >
            {/* Map image background element */}
            <div
              className="absolute inset-0 bg-cover bg-center grayscale dark:opacity-40 group-hover:scale-105 transition-transform duration-500"
              style={{
                backgroundImage: `url('https://lh3.googleusercontent.com/aida-public/AB6AXuCopTs6WaDhhwK8i4TI7n-0wNOVHUmV6NjsujbwQmSYoGGXYLD9J9CV66UnI0ovu37KJocdoIs9EvqcInnp2b9Ojkf7jvWtXgQJsiLYzPIfygConKhg_em2i_kmb0RcDLyfSqzO595ag4kNboAHZAOcZN94_UOokds7e1rRch1v3Y_ejXbCeHr3Bag36SL5HhAQELzmZ-FSbzhzvTzi-dC7oxCnZLZxtzFXCESbwtNf6RSRouYmk_D6IGkeqDEgeZu-APbD2-pNXdc')`
              }}
            />
            {/* Gradient Overlay overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/40 to-transparent flex flex-col justify-end p-5">
              <span className="flex items-center gap-1.5 text-white font-bold text-label-md mb-1">
                <MapPin className="w-4 h-4 text-emerald-450" />
                Mahalla xaritasi
              </span>
              <p className="text-white/85 text-xs">Hududingizdagi barcha kiritilgan muammolar va yangilanishlarni xaritadan tekshiring.</p>
            </div>
          </div>

        </div>
      </div>

      {/* User Request Detail Modal Popover */}
      {selectedUserRequest && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm"
            onClick={() => setSelectedUserRequest(null)}
          />
          <div className="relative bg-white dark:bg-slate-900 w-full max-w-md rounded-2xl p-6 shadow-2xl z-50 animate-in fade-in zoom-in-95 duration-200 space-y-4">
            <div className="flex justify-between items-start border-b pb-3 dark:border-slate-800">
              <div>
                <h4 className="font-bold text-slate-900 dark:text-slate-50 text-base">
                  Murojaat Tafsiloti
                </h4>
                <p className="text-xs text-slate-400 mt-0.5 font-medium">ID: #{selectedUserRequest.id}</p>
              </div>
              <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-extrabold uppercase tracking-wide bg-blue-100 text-blue-700 dark:bg-blue-900/40`}>
                {selectedUserRequest.status}
              </span>
            </div>

            <div className="space-y-3 text-sm">
              <div>
                <p className="text-xs text-slate-400 font-bold">Mavzu/Sarlavha</p>
                <p className="font-semibold text-slate-800 dark:text-white mt-0.5">{selectedUserRequest.title}</p>
              </div>

              <div>
                <p className="text-xs text-slate-400 font-bold">Kategoriya</p>
                <p className="font-semibold text-slate-800 dark:text-white mt-0.5">{selectedUserRequest.category}</p>
              </div>

              <div>
                <p className="text-xs text-slate-400 font-bold">Batafsil Tavsif</p>
                <p className="text-slate-650 dark:text-slate-350 mt-1 leading-relaxed bg-slate-50 dark:bg-slate-950 p-3 rounded-xl border dark:border-slate-800">
                  {selectedUserRequest.description}
                </p>
              </div>

              <div>
                <p className="text-xs text-slate-400 font-bold">Kiritilgan joylashuv manzili</p>
                <p className="text-slate-700 dark:text-slate-350 mt-1 flex items-center gap-1.5 font-medium text-xs">
                  <MapPin className="w-4 h-4 text-red-500 shrink-0" />
                  {selectedUserRequest.location.address}
                </p>
              </div>

              {/* Coordinates block */}
              <div className="flex gap-4 text-xs font-mono text-slate-400 dark:text-slate-500 bg-slate-50 dark:bg-slate-950 p-2.5 rounded-lg border dark:border-slate-800">
                <span className="flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5" />
                  Kenglik: {selectedUserRequest.location.lat.toFixed(4)}
                </span>
                <span>Uzuklik: {selectedUserRequest.location.lng.toFixed(4)}</span>
              </div>
            </div>

            <button
              onClick={() => setSelectedUserRequest(null)}
              className="w-full py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-xl mt-4 transition-colors"
            >
              Tushunarli
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
