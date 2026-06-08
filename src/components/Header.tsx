import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Search, Sun, Moon, Bell, Menu, Shield, User, Settings } from 'lucide-react';

interface HeaderProps {
  onMenuToggle: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onMenuToggle }) => {
  const {
    theme,
    toggleTheme,
    currentUser,
    searchQuery,
    setSearchQuery,
    activeScreen,
    setActiveScreen
  } = useApp();

  const [showNotifications, setShowNotifications] = useState(false);

  const screenTitles: Record<string, string> = {
    bosh_sahifa: 'Mahallaga Yordam',
    fuqaro_paneli: 'Fuqaro Kabineti',
    yangi_murojaat: 'Yangi Murojaat',
    admin_paneli: 'Admin Boshkaruv Paneli',
    foydalanuvchilar: 'Foydalanuvchilarni Boshqarish',
    mahalla_xaritasi: 'Mahalla Raqamli Xaritasi',
    statistika: 'Tahlil va Statistika',
    yangiliklar: 'Yangiliklar va E\'lonlar'
  };

  const currentTitle = screenTitles[activeScreen] || 'Dashboard';

  const notificationsMock = [
    { id: 1, text: "Sizning 'Chiqindilar' haqidagi murojaatingiz jarayonga olindi.", time: "Bugun, 10:15", unread: true },
    { id: 2, text: "Yangi 'Obod Mahalla' dasturi tasdiqlandi. Tafsilotlar bilan tanishing.", time: "Kecha, 14:00", unread: false },
    { id: 3, text: "Nilufar Abduvaliyeva yangi ko'ngilli sifatida qo'shildi.", time: "05-Iyun", unread: false }
  ];

  return (
    <header className="fixed top-0 right-0 left-0 md:left-[280px] z-30 h-16 bg-white/80 dark:bg-slate-900/80 backdrop-blur-lg border-b border-slate-200/50 dark:border-slate-800/55 shadow-sm px-6 flex items-center justify-between transition-colors">
      
      {/* Left side: Hamburger + Title */}
      <div className="flex items-center gap-4">
        <button
          onClick={onMenuToggle}
          className="p-2 rounded-xl text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 md:hidden transition-colors"
          aria-label="Toggle menu"
        >
          <Menu className="w-6 h-6" />
        </button>

        <h1 className="font-headline-lg text-[22px] md:text-headline-lg font-black text-blue-600 dark:text-blue-400">
          {currentTitle}
        </h1>

        {/* Global search entry */}
        {['admin_paneli', 'foydalanuvchilar', 'yangiliklar', 'fuqaro_paneli'].includes(activeScreen) && (
          <div className="relative group hidden sm:block ml-4">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="bg-slate-100 dark:bg-slate-800 focus:bg-white dark:focus:bg-slate-950 border-none rounded-full pl-10 pr-4 py-1.5 text-slate-800 dark:text-slate-100 text-label-md focus:ring-2 focus:ring-blue-600/30 w-48 focus:w-64 transition-all outline-none font-medium placeholder:text-slate-400"
              placeholder="Qidiruv..."
            />
          </div>
        )}
      </div>

      {/* Right side: Actions, Theme, Notif, User */}
      <div className="flex items-center gap-4">
        {/* Toggle Theme */}
        <button
          onClick={toggleTheme}
          className="p-2 rounded-xl text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
          title="Mavzuni o'zgartirish"
        >
          {theme === 'light' ? (
            <Moon className="w-5 h-5" />
          ) : (
            <Sun className="w-5 h-5 text-amber-500" />
          )}
        </button>

        {/* Notifications toggle */}
        <div className="relative">
          <button
            onClick={() => setShowNotifications(!showNotifications)}
            className="p-2 rounded-xl text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors relative"
            title="Xabarnomalar"
          >
            <Bell className="w-5 h-5" />
            <span className="absolute top-2 right-2 w-2.5 h-2.5 bg-red-500 border border-white dark:border-slate-900 rounded-full animate-ping"></span>
            <span className="absolute top-2 right-2 w-2.5 h-2.5 bg-red-500 border border-white dark:border-slate-900 rounded-full"></span>
          </button>

          {/* Quick Dropdown popover */}
          {showNotifications && (
            <>
              <div
                className="fixed inset-0 z-40"
                onClick={() => setShowNotifications(false)}
              />
              <div className="absolute right-0 mt-2 w-80 bg-white dark:bg-slate-950 border border-slate-200/50 dark:border-slate-800 rounded-2xl shadow-xl p-4 z-50 animate-in fade-in slide-in-from-top-3 duration-200">
                <div className="flex items-center justify-between mb-3 pb-2 border-b border-slate-100 dark:border-slate-900">
                  <span className="font-semibold text-slate-800 dark:text-slate-200 text-sm">Xabarlar</span>
                  <span className="text-[10px] bg-blue-100 dark:bg-blue-900/40 px-2 py-0.5 rounded-full text-blue-600 dark:text-blue-400 font-bold">3 Yangi</span>
                </div>
                <div className="flex flex-col gap-2 max-h-60 overflow-y-auto">
                  {notificationsMock.map(notif => (
                    <div
                      key={notif.id}
                      className={`p-2 rounded-xl text-xs flex flex-col gap-1 transition-colors ${
                        notif.unread
                          ? 'bg-blue-50/50 dark:bg-blue-950/20 border-l-4 border-blue-600'
                          : 'bg-slate-50/50 dark:bg-slate-900/30'
                      }`}
                    >
                      <p className="text-slate-700 dark:text-slate-350">{notif.text}</p>
                      <span className="text-[9px] text-slate-400 font-medium">{notif.time}</span>
                    </div>
                  ))}
                </div>
              </div>
            </>
          )}
        </div>

        <div className="h-6 w-[1px] bg-slate-200 dark:bg-slate-800 hidden sm:block" />

        {/* User Card */}
        <div
          onClick={() => setActiveScreen(currentUser.role === 'Admin' ? 'admin_paneli' : 'fuqaro_paneli')}
          className="flex items-center gap-3 cursor-pointer p-1 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800/60 transition-all"
        >
          <div className="text-right hidden sm:block">
            <p className="font-label-md text-label-md font-bold text-slate-900 dark:text-slate-100 flex items-center justify-end gap-1">
              {currentUser.fullName}
              {currentUser.role === 'Admin' && <Shield className="w-3.5 h-3.5 text-blue-600 shrink-0" />}
            </p>
            <p className="font-label-sm text-label-sm text-slate-500 dark:text-slate-400">
              ID: {currentUser.id}
            </p>
          </div>
          <div className="relative">
            <img
              alt="User profile"
              className="w-10 h-10 rounded-full border-2 border-blue-100 dark:border-blue-950 object-cover shadow"
              src={currentUser.avatarUrl}
            />
            <span className="absolute bottom-0 right-0 w-3 h-3 bg-emerald-500 border-2 border-white dark:border-slate-900 rounded-full"></span>
          </div>
        </div>
      </div>
    </header>
  );
};
