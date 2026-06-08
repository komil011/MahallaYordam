import React, { useState } from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { Sidebar } from './components/Sidebar';
import { Header } from './components/Header';

// Pages
import { LandingPage } from './pages/LandingPage';
import { CitizenDashboard } from './pages/CitizenDashboard';
import { NewRequestPage } from './pages/NewRequestPage';
import { AdminDashboard } from './pages/AdminDashboard';
import { UserManagementPage } from './pages/UserManagementPage';
import { InteractiveMapPage } from './pages/InteractiveMapPage';
import { NewsPage } from './pages/NewsPage';
import { ReportsPage } from './pages/ReportsPage';

const AppContent: React.FC = () => {
  const { activeScreen, theme } = useApp();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  // Core Router Switcher
  const renderActivePage = () => {
    switch (activeScreen) {
      case 'bosh_sahifa':
        return <LandingPage />;
      case 'fuqaro_paneli':
        return <CitizenDashboard />;
      case 'yangi_murojaat':
        return <NewRequestPage />;
      case 'admin_paneli':
        return <AdminDashboard />;
      case 'foydalanuvchilar':
        return <UserManagementPage />;
      case 'mahalla_xaritasi':
        return <InteractiveMapPage />;
      case 'yangiliklar':
        return <NewsPage />;
      case 'statistika':
        return <ReportsPage />;
      default:
        return <LandingPage />;
    }
  };

  return (
    <div className={`min-h-screen transition-colors duration-350 ${
      theme === 'dark' ? 'dark bg-slate-950 text-slate-100' : 'bg-slate-50 text-slate-800'
    }`}>
      {/* Side collapsible drawer */}
      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      {/* Primary header and view canvas */}
      <div className="md:pl-[280px]">
        <Header onMenuToggle={() => setSidebarOpen(true)} />
        
        {/* Main display padding */}
        <main className="pt-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
          {renderActivePage()}
        </main>
      </div>
    </div>
  );
};

export default function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}
