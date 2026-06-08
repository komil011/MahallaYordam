import React from 'react';
import { useApp } from '../context/AppContext';
import { AppScreen } from '../types';
import {
  Home,
  FileText,
  Map,
  BarChart3,
  Newspaper,
  Users,
  LogOut,
  PlusCircle,
  ShieldAlert,
  Compass
} from 'lucide-react';

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ isOpen, onClose }) => {
  const { activeScreen, setActiveScreen, currentUser, setCurrentUserRole } = useApp();

  const handleNavigate = (screen: AppScreen) => {
    setActiveScreen(screen);
    onClose();
  };

  const navItems = [
    {
      id: 'bosh_sahifa',
      label: 'Bosh sahifa',
      icon: Home,
      role: 'all'
    },
    {
      id: 'fuqaro_paneli',
      label: 'Mening murojaatlarim',
      icon: FileText,
      role: 'all'
    },
    {
      id: 'mahalla_xaritasi',
      label: 'Mahalla xaritasi',
      icon: Map,
      role: 'all'
    },
    {
      id: 'statistika',
      label: 'Statistika',
      icon: BarChart3,
      role: 'all'
    }
  ];

  const adminItems = [
    {
      id: 'yangiliklar',
      label: 'Yangiliklar',
      icon: Newspaper,
      role: 'all'
    },
    {
      id: 'foydalanuvchilar',
      label: 'Foydalanuvchilar',
      icon: Users,
      role: 'Admin'
    }
  ];

  return (
    <>
      {/* Mobile overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-40 md:hidden"
          onClick={onClose}
        />
      )}

      <aside
        id="app-sidebar"
        className={`fixed left-0 top-0 h-full w-[280px] bg-slate-50/80 dark:bg-slate-950/85 backdrop-blur-xl border-r border-slate-200/50 dark:border-slate-800/50 p-6 flex flex-col z-50 transition-transform duration-300 md:translate-x-0 ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        {/* Brand Header */}
        <div className="flex flex-col gap-1 mb-8">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-blue-600 flex items-center justify-center text-white shadow-lg shadow-blue-500/25">
              <Compass className="w-6 h-6 animate-pulse" />
            </div>
            <div>
              <span className="font-title-md text-title-md font-bold text-slate-900 dark:text-slate-50">
                Mahalla Portali
              </span>
              <p className="font-label-sm text-label-sm text-slate-500 dark:text-slate-400 font-medium tracking-wide">
                Raqamli ko'makchi
              </p>
            </div>
          </div>
        </div>

        {/* Navigation list */}
        <nav className="flex flex-col gap-2 grow overflow-y-auto pr-1">
          {navItems.map(item => {
            const Icon = item.icon;
            const isActive = activeScreen === item.id;
            return (
              <button
                key={item.id}
                id={`sidebar-nav-${item.id}`}
                onClick={() => handleNavigate(item.id as AppScreen)}
                className={`flex items-center gap-4 rounded-xl p-3 text-left font-label-md text-label-md transition-all duration-200 active:translate-x-1 ${
                  isActive
                    ? 'bg-blue-600/10 dark:bg-blue-500/15 text-blue-600 dark:text-blue-400 font-semibold border-l-4 border-blue-600 dark:border-blue-500'
                    : 'text-slate-600 dark:text-slate-400 hover:bg-slate-200/50 dark:hover:bg-slate-800/40'
                }`}
              >
                <Icon className={`w-5 h-5 ${isActive ? 'text-blue-600 dark:text-blue-400' : ''}`} />
                <span>{item.label}</span>
              </button>
            );
          })}

          <div className="my-4 border-t border-slate-200/40 dark:border-slate-800/40" />

          <p className="px-3 mb-2 font-label-sm text-label-sm text-slate-400 dark:text-slate-500 uppercase font-bold tracking-wider">
            Admin bo'limi
          </p>

          {adminItems.map(item => {
            const Icon = item.icon;
            const isActive = activeScreen === item.id;

            // Highlight if admin feature requires simulation
            const isAdminFeature = item.role === 'Admin';

            return (
              <button
                key={item.id}
                id={`sidebar-nav-${item.id}`}
                onClick={() => handleNavigate(item.id as AppScreen)}
                className={`flex items-center gap-4 rounded-xl p-3 text-left font-label-md text-label-md transition-all duration-200 active:translate-x-1 ${
                  isActive
                    ? 'bg-blue-600/10 dark:bg-blue-500/15 text-blue-600 dark:text-blue-400 font-semibold border-l-4 border-blue-600 dark:border-blue-500'
                    : 'text-slate-600 dark:text-slate-400 hover:bg-slate-200/50 dark:hover:bg-slate-800/40'
                }`}
              >
                <Icon className={`w-5 h-5 ${isActive ? 'text-blue-600 dark:text-blue-400' : ''}`} />
                <span className="flex-grow">{item.label}</span>
                {isAdminFeature && currentUser.role !== 'Admin' && (
                  <span className="text-[10px] bg-slate-200/80 dark:bg-slate-800 px-1.5 py-0.5 rounded text-slate-400 font-bold uppercase">
                    Admin
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        {/* Action Button & Sign Out block */}
        <div className="mt-auto pt-4 border-t border-slate-200/40 dark:border-slate-800/40 flex flex-col gap-3">
          <button
            id="sidebar-new-request-btn"
            onClick={() => handleNavigate('yangi_murojaat')}
            className="w-full bg-blue-600 dark:bg-blue-600 hover:bg-blue-700 dark:hover:bg-blue-500 hover:scale-[1.02] active:scale-[0.98] text-white py-3.5 px-4 rounded-xl font-semibold text-label-md transition-all shadow-md shadow-blue-500/10 flex items-center justify-center gap-2"
          >
            <PlusCircle className="w-5 h-5" />
            <span>Yangi murojaat</span>
          </button>

          {/* Switch Perspectives easily with informative alert banner */}
          <div className="p-3 rounded-xl bg-orange-550/10 bg-amber-500/5 dark:bg-amber-500/10 border border-amber-500/15 flex flex-col gap-1.5 text-xs text-amber-700 dark:text-amber-400">
            <span className="font-semibold flex items-center gap-1">
              <ShieldAlert className="w-3.5 h-3.5 shrink-0" />
              Rolni simulyatsiya qilish
            </span>
            <div className="grid grid-cols-2 gap-1 mt-1">
              <button
                onClick={() => setCurrentUserRole('Foydalanuvchi')}
                className={`py-1 rounded font-medium text-[10px] transition-colors ${
                  currentUser.role === 'Foydalanuvchi'
                    ? 'bg-amber-600 text-white dark:bg-amber-500'
                    : 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-400'
                }`}
              >
                Fuqaro
              </button>
              <button
                onClick={() => setCurrentUserRole('Admin')}
                className={`py-1 rounded font-medium text-[10px] transition-colors ${
                  currentUser.role === 'Admin'
                    ? 'bg-amber-600 text-white dark:bg-amber-500'
                    : 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-400'
                }`}
              >
                Admin
              </button>
            </div>
          </div>

          <button
            id="sidebar-logout-btn"
            onClick={() => handleNavigate('bosh_sahifa')}
            className="flex items-center gap-4 text-slate-500 hover:text-red-500 hover:bg-red-500/5 dark:hover:bg-red-500/10 rounded-xl p-3 transition-all duration-200 font-label-md text-label-md"
          >
            <LogOut className="w-5 h-5" />
            <span>Chiqish</span>
          </button>
        </div>
      </aside>
    </>
  );
};
