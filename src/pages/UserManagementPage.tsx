import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { UserItem, UserRole, UserStatus } from '../types';
import {
  Users,
  UserCheck,
  UserX,
  Plus,
  Shield,
  Ban,
  Trash2,
  Filter,
  CheckCircle,
  X,
  Mail,
  Calendar
} from 'lucide-react';

export const UserManagementPage: React.FC = () => {
  const { users, addUser, updateUserStatus, deleteUser, searchQuery } = useApp();

  const [activeTab, setActiveTab] = useState<string>('Barchasi');
  const [isAddModalOpen, setIsAddModalOpen] = useState<boolean>(false);

  // Form states for registree
  const [newFullName, setNewFullName] = useState<string>('');
  const [newEmail, setNewEmail] = useState<string>('');
  const [newRole, setNewRole] = useState<UserRole>('Foydalanuvchi');

  // Directory filter computations
  const filteredUsers = users.filter(usr => {
    const matchesSearch =
      usr.fullName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      usr.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
      usr.id.includes(searchQuery);

    const matchesRole =
      activeTab === 'Barchasi' ||
      (activeTab === 'Adminlar' && usr.role === 'Admin') ||
      (activeTab === 'Foydalanuvchilar' && usr.role === 'Foydalanuvchi') ||
      (activeTab === 'Ko\'ngillilar' && usr.role === 'Ko\'ngilli');

    return matchesSearch && matchesRole;
  });

  // Calculate stats live
  const totalUsersCount = users.length;
  const faollarCount = users.filter(u => u.status === 'Faol').length;
  const bloklanganlarCount = users.filter(u => u.status === 'Bloklangan').length;

  const handleRegisterUser = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newFullName.trim() || !newEmail.trim()) {
      alert('Iltimos, barcha maydonlarni to\'ldiring.');
      return;
    }
    addUser(newFullName, newRole, newEmail);
    
    // reset registration states
    setNewFullName('');
    setNewEmail('');
    setNewRole('Foydalanuvchi');
    setIsAddModalOpen(false);
  };

  return (
    <div className="space-y-8 pb-12 animate-in fade-in duration-300">
      
      {/* Dynamic Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* Total directory metric */}
        <div className="bg-white/50 dark:bg-slate-900 p-6 rounded-2xl border border-slate-200/50 dark:border-slate-800 shadow-sm flex items-center justify-between">
          <div className="space-y-1">
            <p className="font-label-sm text-xs font-bold text-slate-400 uppercase tracking-widest">
              Jami foydalanuvchilar
            </p>
            <h3 className="font-display-lg text-3xl font-black text-slate-900 dark:text-white">
              {totalUsersCount} ta
            </h3>
            <span className="text-[10px] text-slate-400 font-medium">Barcha a'zolar ro'yxati</span>
          </div>
          <div className="w-12 h-12 rounded-xl bg-blue-100/70 dark:bg-blue-900/40 text-blue-600 dark:text-blue-400 flex items-center justify-center">
            <Users className="w-6 h-6" />
          </div>
        </div>

        {/* Active directory metric */}
        <div className="bg-white/50 dark:bg-slate-900 p-6 rounded-2xl border border-slate-200/50 dark:border-slate-800 shadow-sm flex items-center justify-between">
          <div className="space-y-1">
            <p className="font-label-sm text-xs font-bold text-slate-400 uppercase tracking-widest">
              Faol foydalanuvchilar
            </p>
            <h3 className="font-display-lg text-3xl font-black text-slate-900 dark:text-white">
              {faollarCount} ta
            </h3>
            <span className="text-[10px] text-emerald-500 font-bold bg-emerald-100/60 dark:bg-emerald-950/40 px-2 py-0.5 rounded-full">
              Haqiqiy vakil a'zolar
            </span>
          </div>
          <div className="w-12 h-12 rounded-xl bg-emerald-100/70 dark:bg-emerald-900/40 text-emerald-600 dark:text-emerald-450 flex items-center justify-center">
            <UserCheck className="w-6 h-6" />
          </div>
        </div>

        {/* Blocked directory metric */}
        <div className="bg-white/50 dark:bg-slate-900 p-6 rounded-2xl border border-slate-200/50 dark:border-slate-800 shadow-sm flex items-center justify-between">
          <div className="space-y-1">
            <p className="font-label-sm text-xs font-bold text-slate-400 uppercase tracking-widest">
              Bloklanganlar
            </p>
            <h3 className="font-display-lg text-3xl font-black text-slate-900 dark:text-white">
              {bloklanganlarCount} ta
            </h3>
            <span className="text-[10px] text-red-500 font-bold bg-red-100/60 dark:bg-red-950/40 px-2 py-0.5 rounded-full">
              Inkor etilgan ruxsatlar
            </span>
          </div>
          <div className="w-12 h-12 rounded-xl bg-red-100/70 dark:bg-red-900/40 text-red-600 dark:text-red-400 flex items-center justify-center">
            <UserX className="w-6 h-6" />
          </div>
        </div>
      </div>

      {/* Control Actions & Toolbar */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        {/* Horizontal filters */}
        <div className="flex flex-wrap p-1 bg-slate-105 bg-slate-100 dark:bg-slate-950 rounded-2xl border dark:border-slate-850 gap-1 select-none">
          {['Barchasi', 'Adminlar', 'Foydalanuvchilar', 'Ko\'ngillilar'].map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                activeTab === tab
                  ? 'bg-white dark:bg-slate-900 text-blue-600 dark:text-blue-400 shadow shadow-slate-900/5'
                  : 'text-slate-500 dark:text-slate-400 hover:text-slate-700'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Register button */}
        <button
          onClick={() => setIsAddModalOpen(true)}
          className="bg-blue-600 hover:bg-blue-700 dark:bg-blue-550 dark:hover:bg-blue-600 text-white font-semibold py-2.5 px-5 rounded-xl text-xs flex items-center gap-2 shadow shadow-blue-500/10 active:scale-[0.98] transition-transform"
        >
          <Plus className="w-4 h-4" />
          <span>Yangi a'zo qo'shish</span>
        </button>
      </div>

      {/* Members Directory list table */}
      <div className="bg-white/50 dark:bg-slate-900 rounded-3xl border border-slate-200/50 dark:border-slate-800/80 overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-slate-100/60 dark:bg-slate-955/40">
              <tr>
                <th className="px-6 py-4.5 font-label-sm text-label-sm text-slate-500 dark:text-slate-400 uppercase tracking-wider">A'zo</th>
                <th className="px-6 py-4.5 font-label-sm text-label-sm text-slate-500 dark:text-slate-400 uppercase tracking-wider">Rol</th>
                <th className="px-6 py-4.5 font-label-sm text-label-sm text-slate-500 dark:text-slate-400 uppercase tracking-wider">Qo'shilgan sana</th>
                <th className="px-6 py-4.5 font-label-sm text-label-sm text-slate-500 dark:text-slate-400 uppercase tracking-wider">Oxirgi faollik</th>
                <th className="px-6 py-4.5 font-label-sm text-label-sm text-slate-500 dark:text-slate-400 uppercase tracking-wider">Holat</th>
                <th className="px-6 py-4.5 font-label-sm text-label-sm text-slate-500 dark:text-slate-400 uppercase tracking-wider text-right">Amallar</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-805 dark:divide-slate-800 text-label-md">
              {filteredUsers.length === 0 ? (
                <tr>
                  <td colSpan={6} className="text-center py-12 text-slate-400 font-medium">
                    Hech qanday a'zo topilmadi. Qidiruv kalitini o'zgartiring.
                  </td>
                </tr>
              ) : (
                filteredUsers.map(usr => {
                  const isBlocked = usr.status === 'Bloklangan';

                  // Role styles block matching mockup screen
                  const roleColors: Record<UserRole, string> = {
                    Admin: 'bg-indigo-100 text-indigo-700 dark:bg-indigo-900/40 dark:text-indigo-300',
                    'Ko\'ngilli': 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-300',
                    Foydalanuvchi: 'bg-slate-100 text-slate-700 dark:bg-slate-800/60 dark:text-slate-300'
                  };

                  return (
                    <tr
                      key={usr.id}
                      className="hover:bg-slate-100/30 dark:hover:bg-slate-800/10 transition-colors"
                    >
                      <td className="px-6 py-4.5">
                        <div className="flex items-center gap-3">
                          <div className="relative">
                            {usr.avatarUrl ? (
                              <img
                                alt={usr.fullName}
                                className="w-10 h-10 rounded-full object-cover"
                                src={usr.avatarUrl}
                              />
                            ) : (
                              <div className="w-10 h-10 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center font-bold font-sans text-sm text-slate-500">
                                {usr.fullName.split(' ').map(n => n[0]).join('')}
                              </div>
                            )}
                            <span className={`absolute bottom-0 right-0 w-3 h-3 rounded-full border-2 border-white dark:border-slate-900 ${
                              isBlocked ? 'bg-red-500' : 'bg-emerald-500'
                            }`} />
                          </div>
                          <div>
                            <p className="font-bold text-slate-850 dark:text-slate-100 text-sm">
                              {usr.fullName}
                            </p>
                            <span className="text-[10px] text-slate-400 font-bold block flex items-center gap-1 mt-0.5 font-mono">
                              <Mail className="w-3 h-3" />
                              {usr.email}
                            </span>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4.5">
                        <span className={`inline-block px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wide ${roleColors[usr.role] || ''}`}>
                          {usr.role}
                        </span>
                      </td>
                      <td className="px-6 py-4.5 font-medium text-slate-500 dark:text-slate-400 text-xs">
                        <span className="flex items-center gap-1">
                          <Calendar className="w-3.5 h-3.5 text-slate-400" />
                          {usr.joinedDate}
                        </span>
                      </td>
                      <td className="px-6 py-4.5 font-medium text-slate-400 dark:text-slate-500 text-xs text-nowrap">
                        {usr.lastActive}
                      </td>
                      <td className="px-6 py-4.5">
                        <span className={`inline-block px-3 py-1 rounded-full text-xs font-bold leading-none select-none tracking-wide ${
                          isBlocked
                            ? 'bg-red-100 text-red-700 dark:bg-red-950/40 dark:text-red-400'
                            : 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-400'
                        }`}>
                          {usr.status}
                        </span>
                      </td>
                      <td className="px-6 py-4.5 text-right">
                        <div className="flex items-center justify-end gap-2">
                          <button
                            onClick={() => updateUserStatus(usr.id, isBlocked ? 'Faol' : 'Bloklangan')}
                            className={`p-2 rounded-xl transition-all ${
                              isBlocked
                                ? 'bg-emerald-100/60 dark:bg-emerald-950/30 text-emerald-600 hover:bg-emerald-100'
                                : 'bg-red-100/60 dark:bg-red-950/30 text-red-600 hover:bg-red-100'
                            }`}
                            title={isBlocked ? "Faollashtirish" : "Bloklash"}
                          >
                            <Ban className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => {
                              if (confirm(`${usr.fullName} ismli a'zoni o'chirib tashlamoqchimisiz?`)) {
                                deleteUser(usr.id);
                              }
                            }}
                            className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-400 hover:text-red-500 hover:bg-red-500/10 transition-all"
                            title="Tizimdan O'chirish"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Directory Addition Popover Form */}
      {isAddModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            className="fixed inset-0 bg-slate-900/65 backdrop-blur-sm animate-in fade-in duration-200"
            onClick={() => setIsAddModalOpen(false)}
          />
          <div className="relative bg-white dark:bg-slate-900 w-full max-w-md rounded-3xl p-6 shadow-2xl z-50 space-y-4 animate-in fade-in zoom-in-95 duration-200">
            <div className="flex justify-between items-center border-b pb-3 dark:border-slate-800">
              <h4 className="font-bold text-slate-900 dark:text-slate-50 text-base flex items-center gap-2">
                <Shield className="w-5 h-5 text-blue-600" />
                Yangi a'zoni ro'yxatga olish
              </h4>
              <button
                onClick={() => setIsAddModalOpen(false)}
                className="p-1 rounded-full text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleRegisterUser} className="space-y-4 text-sm">
              <div className="space-y-1.5">
                <label className="block text-xs font-bold text-slate-400 uppercase">Ism va Familiya</label>
                <input
                  type="text"
                  required
                  value={newFullName}
                  onChange={(e) => setNewFullName(e.target.value)}
                  className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl focus:ring-4 focus:ring-blue-600/10 outline-none p-3 font-medium dark:text-white"
                  placeholder="Masalan: Nilufar Abduvaliyeva"
                />
              </div>

              <div className="space-y-1.5">
                <label className="block text-xs font-bold text-slate-400 uppercase">Elektron pochta manzili</label>
                <input
                  type="email"
                  required
                  value={newEmail}
                  onChange={(e) => setNewEmail(e.target.value)}
                  className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl focus:ring-4 focus:ring-blue-600/10 outline-none p-3 font-medium dark:text-white"
                  placeholder="name@portal.uz"
                />
              </div>

              <div className="space-y-1.5">
                <label className="block text-xs font-bold text-slate-400 uppercase">Ruhsat/Rol toifasi</label>
                <select
                  value={newRole}
                  onChange={(e) => setNewRole(e.target.value as UserRole)}
                  className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl outline-none p-3 font-bold text-slate-705 dark:text-slate-350 focus:ring-0 cursor-pointer"
                >
                  <option value="Foydalanuvchi">Foydalanuvchi (Fuqaro)</option>
                  <option value="Ko'ngilli">Ko'ngilli Hamkor</option>
                  <option value="Admin">Admin (Boshqaruvchi)</option>
                </select>
              </div>

              <div className="pt-4 flex gap-3 border-t dark:border-slate-800">
                <button
                  type="button"
                  onClick={() => setIsAddModalOpen(false)}
                  className="w-1/3 py-3 bg-slate-50 dark:bg-slate-955 border border-slate-250 dark:border-slate-800 text-slate-600 dark:text-slate-350 rounded-xl font-bold text-xs"
                >
                  Bekor qilish
                </button>
                <button
                  type="submit"
                  className="flex-grow py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl text-center text-xs"
                >
                  Hamjamiyatga Qo'shish
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
