import React, { createContext, useContext, useState, useEffect, useMemo } from 'react';
import { RequestItem, UserItem, NewsItem, AppScreen, CategoryType, RequestStatus } from '../types';

interface AppContextProps {
  requests: RequestItem[];
  users: UserItem[];
  news: NewsItem[];
  activeScreen: AppScreen;
  setActiveScreen: (screen: AppScreen) => void;
  currentUser: {
    fullName: string;
    id: string;
    role: 'Admin' | 'Foydalanuvchi';
    avatarUrl: string;
    mahalla: string;
    rating: number;
    helps: number;
  };
  setCurrentUserRole: (role: 'Admin' | 'Foydalanuvchi') => void;
  theme: 'light' | 'dark';
  toggleTheme: () => void;
  addRequest: (title: string, description: string, category: CategoryType, lat: number, lng: number, address: string, files: string[]) => void;
  updateRequestStatus: (id: string, status: RequestStatus) => void;
  deleteRequest: (id: string) => void;
  addUser: (fullName: string, role: 'Admin' | 'Foydalanuvchi' | 'Ko\'ngilli', email: string) => void;
  updateUserStatus: (id: string, status: 'Faol' | 'Bloklangan') => void;
  deleteUser: (id: string) => void;
  addNews: (title: string, content: string, category: string, imageUrl: string) => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
}

const AppContext = createContext<AppContextProps | undefined>(undefined);

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [activeScreen, setActiveScreen] = useState<AppScreen>('bosh_sahifa');
  const [theme, setTheme] = useState<'light' | 'dark'>('light');
  const [searchQuery, setSearchQuery] = useState<string>('');

  // Active Simulated User State (Aziz Rahimov)
  const [simulatedUserRole, setSimulatedUserRole] = useState<'Admin' | 'Foydalanuvchi'>('Foydalanuvchi');

  const currentUser = useMemo(() => {
    return {
      fullName: simulatedUserRole === 'Admin' ? 'Azizbek Rahimov (Admin)' : 'Aziz Rahimov',
      id: '88421',
      role: simulatedUserRole,
      avatarUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuABmCppzbyqLJlDfF-AFLC38UH85PbBnSIh1DfuuXohYOy_2UYYkH8oX6jwaL9tFtaAVCTAQ3KTr7KNJT3PmuioGPJHROeFORvu2K3TqhGNXso4d3srbkOCZgcrSSaLHv_G8MrCN0mEgrpzXSvKBQ4En3eUq7e5sKj2Wso_Vd4ySPf-SaoevX694777TIs_MvfwlpVwosOeFZYxsiJ0Sb6aZTIr_EQnFhip8VaDJVFmA3U9tLK7K7eWE9Q8BsC-uY1GOgu4K7du9UI',
      mahalla: 'Yunusobod tumani, 4-mahalla',
      rating: 240,
      helps: 15
    };
  }, [simulatedUserRole]);

  // Sync simulated role with active view when swapped
  const setCurrentUserRole = (role: 'Admin' | 'Foydalanuvchi') => {
    setSimulatedUserRole(role);
    if (role === 'Admin') {
      setActiveScreen('admin_paneli');
    } else {
      setActiveScreen('fuqaro_paneli');
    }
  };

  // 1. Initial Murojaatlar State (with correct static lists from screenshots!)
  const [requests, setRequests] = useState<RequestItem[]>(() => {
    const local = localStorage.getItem('my_requests');
    if (local) return JSON.parse(local);

    return [
      {
        id: '4321',
        userFullName: 'Azizbek Usmonov',
        userId: '4321',
        userAvatarSeed: 'AU',
        title: 'Ko\'cha chiroqlari ishlamayapti',
        description: 'Ko\'chamizdagi asosiy elektr ustunlarida chiroqlar butunlay o\'chib qolgan. Kechasi piyodalar uchun juda xavfli bo\'lyapti.',
        category: 'Kommunal',
        date: 'Bugun, 14:20',
        timestamp: Date.now() - 3600000, // 1 hour ago
        status: 'Yangi',
        location: {
          lat: 41.350,
          lng: 69.290,
          address: 'Uchtepa tumani, Lutfiy ko\'chasi, 12-uy'
        }
      },
      {
        id: '4319',
        userFullName: 'Shahlo Karimova',
        userId: '4319',
        userAvatarSeed: 'SK',
        title: 'Bolalar maydonchasi ta\'miri',
        description: 'Maydonchadagi arg\'imchoqlar va qum maydoni eski holatga kelib qolgan. Ba\'zi temir qismlari sinib, bolalar uchun jarohat xavfini tug\'dirmoqda.',
        category: 'Obodonlashtirish',
        date: 'Kecha, 10:15',
        timestamp: Date.now() - 86400000, // 1 day ago
        status: 'Jarayonda',
        location: {
          lat: 41.362,
          lng: 69.282,
          address: 'Yunusobod tumani, 4-daha, bolalar maydonchasi'
        }
      },
      {
        id: '4318',
        userFullName: 'Jasur Ismoilov',
        userId: '4318',
        userAvatarSeed: 'JI',
        title: 'Chiqindi tashish grafigi',
        description: 'Mahallamizda chiqindi mashinalari rejadan kechikib kelmoqda. Natijada yig\'ilib qolgan chiqindilar yoqimsiz hid tarqatmoqda.',
        category: 'Sanitariya',
        date: '22-avgust',
        timestamp: Date.now() - 4 * 86400000,
        status: 'Hal etildi',
        location: {
          lat: 41.341,
          lng: 69.295,
          address: 'Andijon ko\'chasi, 4-berk'
        }
      },
      // Requests submitted by current user (Aziz Rahimov ID: 88421) so they show up on his "Mening murojaatlarim" dashboard (Total: 12, Jarayonda: 4, Hal etilgan: 8)
      {
        id: '88401',
        userFullName: 'Aziz Rahimov',
        userId: '88421',
        userAvatarSeed: 'AR',
        title: 'Ko\'cha chiroqlarini o\'rnatish',
        description: 'Yunusobod 4-mahalla ichki ko\'chalariga qo\'shimcha tungi yoritgichlar o\'rnatish talab qilinadi.',
        category: 'Yo\'l infratuzilmasi' as any, // fallback for custom
        date: '14 May, 2024',
        timestamp: Date.now() - 5 * 86400000,
        status: 'Yangi',
        location: { lat: 41.353, lng: 69.288, address: 'Yunusobod tumani, 4-mahalla, 18-uy oldi' }
      },
      {
        id: '88402',
        userFullName: 'Aziz Rahimov',
        userId: '88421',
        userAvatarSeed: 'AR',
        title: 'Chiqindilarni olib chiqish dush/reja',
        description: 'Grafik bo\'yicha chiqindilar kechikib olib ketilmoqda.',
        category: 'Sanitariya',
        date: '10 May, 2024',
        timestamp: Date.now() - 9 * 86400000,
        status: 'Jarayonda',
        location: { lat: 41.355, lng: 69.281, address: 'Yunusobod, Shiroq ko\'chasi' }
      },
      {
        id: '88403',
        userFullName: 'Aziz Rahimov',
        userId: '88421',
        userAvatarSeed: 'AR',
        title: 'Daraxtlarni butash',
        description: 'Chirigan shoxlari xavf solayotgan ko\'p yillik eski terak daraxtlarini butash hamda tartibga keltirish kerak.',
        category: 'Obodonlashtirish',
        date: '02 May, 2024',
        timestamp: Date.now() - 15 * 86400000,
        status: 'Hal etildi',
        location: { lat: 41.358, lng: 69.286, address: 'Bog\'ishamol ko\'chasi' }
      },
      // Generate extra mock requests to reach 12 total for current user to fulfill dashboard screen status metrics perfectly
      ...Array.from({ length: 9 }).map((_, index) => {
        const statuses: RequestStatus = index < 3 ? 'Jarayonda' : 'Hal etildi';
        const titles = [
          'Yo\'lak chetlarini asfaltlash',
          'Suv quvurini o\'zgartirish',
          'Skameykalar o\'rnatish',
          'Svetofor tugmasini sozlash',
          'Devorlarni bo\'yash',
          'Kanalizatsiya lyukini yopish',
          'Tezlikni cheklovchi belgi',
          'Archa ko\'chatlari ekish',
          'Mahalla kutubxonasiga yordam'
        ];
        const categories: CategoryType[] = ['Kommunal', 'Xavfsizlik', 'Obodonlashtirish', 'Boshqa', 'Kommunal', 'Xavfsizlik', 'Boshqa', 'Obodonlashtirish', 'Ijtimoiy yordam'];

        return {
          id: `8841${index}`,
          userFullName: 'Aziz Rahimov',
          userId: '88421',
          userAvatarSeed: 'AR',
          title: titles[index] || 'Murojaat hujjati',
          description: 'Obodonlashtirish va muhandislik tarmoqlarini yaxshilash maqsadidagi faol fuqarolik murojaati.',
          category: categories[index] || 'Boshqa',
          date: `${5 + index}-aprel, 2024`,
          timestamp: Date.now() - (20 + index) * 86400000,
          status: statuses,
          location: {
            lat: 41.35 + (index * 0.002),
            lng: 69.28 + (index * 0.003),
            address: 'Yunusobod tumani, 4-daha'
          }
        };
      })
    ];
  });

  // 2. Initial Users State from Screenshot 5
  const [users, setUsers] = useState<UserItem[]>(() => {
    const local = localStorage.getItem('my_users');
    if (local) return JSON.parse(local);

    return [
      {
        id: '#48291',
        fullName: 'Azizbek Rahimov',
        role: 'Admin',
        joinedDate: '12 May, 2023',
        lastActive: 'Bugun, 09:45',
        status: 'Faol',
        avatarUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCydLKd0kZIyRZAAKbzzTB-C74CeAtwJKdbK2a4xP0qkF1LJYlbrH6YxI2dowCQ3l6nib0tUWiWl1KCijCbw15zCjNVuK6lrCHfq_FxP3vNWGiiSKg5Z2pXAZds0nYpT13vlBng7QYFsR0WWQwzeTnzMxVldBdIz6J2uNoXxhNmwCUh9bi1ywbdV0uS1ErsQxoQMxG5Z8sgg2rXEtjGwPP0GCD68KBqWzNDOky9mysC4doHTp46NQv_3FvEW-79YtwvS8O4MfMsTDc',
        email: 'azizbek.rahimov@mahalla.uz'
      },
      {
        id: '#48295',
        fullName: 'Nilufar Abduvaliyeva',
        role: 'Ko\'ngilli',
        joinedDate: '15 Iyun, 2023',
        lastActive: 'Kecha, 18:20',
        status: 'Faol',
        avatarUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDn02pSMk7DQ3e9FSfg4JVL2VTSTb3EbRN4QDNWrTXVd9iOyACm26HWo12dfENR4CmCoNlcZhE8A94DYjDmfxJ-Edp7tZQZGq8YaGZUJ-N4uYWW-PEPCWdGFr6G3mYWcLRts2BGZ3pAqkBj5FZGTr0zbTYzfKoCMcEZeEJEavs7gEVF2FAFL1GOYSMsV7zI-aidkuuequIlc-8CdrbQQOibELA7Pniw_Q5MC0xMr42rb_jjUGh9gNYVv11nCocFwAm3P_57ip2OKaA',
        email: 'nilufar.abdu@volunteers.uz'
      },
      {
        id: '#48302',
        fullName: 'Sardor Mirzo',
        role: 'Foydalanuvchi',
        joinedDate: '02 Avg, 2023',
        lastActive: '24 Dek, 2023',
        status: 'Bloklangan',
        email: 'sardor.mirzo99@gmail.com'
      },
      {
        id: '#48310',
        fullName: 'Jahongir To\'rayev',
        role: 'Ko\'ngilli',
        joinedDate: '10 Sen, 2023',
        lastActive: 'Bugun, 11:30',
        status: 'Faol',
        avatarUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDE5GpgaGgBVaGbKwkGfjJt3IW4eZSNtC3GSBjXWdYzWSBCQpnlkY5riVO0e_tA8uRGK3LFC1hvdU5LX8o32AwJFhuY5hh-cxMYXpN0UGc-G6wHZnKjupOanHGESeYUKLyZNqAGPRDbibGTX9ZZZr5Ce51sjMujSpxhR_-IoUp0q-v-1BZJWpmJgF2swuF8BgFviSP2W59Wf7_PcmcZsxQuQT1nynFLIrld3fQ8yHCdNyzAri3IFwkGGi_jaeAm9v_xMAKfyb1kFgo',
        email: 'jahongir.torayev@outlook.com'
      }
    ];
  });

  // 3. Initial News State from Screenshots
  const [news, setNews] = useState<NewsItem[]>(() => {
    const local = localStorage.getItem('my_news');
    if (local) return JSON.parse(local);

    return [
      {
        id: '1',
        title: '"Obod Mahalla" dasturi doirasida bog\' yangilandi',
        content: 'Uchtepa tumanidagi 4-sonli mahalla hududida yangi dam olish maskani foydalanishga topshirildi. Bolalar uchun o\'yingoh va zamonaviy Workout sport maydonchasi barpo etildi. Ko\'chatlar o\'tqazilib, ko\'kalamzorlashtirish ishlari yakuniga yetdi.',
        category: 'Obodonlashtirish',
        imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCzmfBwjWCjpc9nSiBVIZx6a4b-IEJpIbyeall-Iq1SatWyBYQ-1p0lv9P_DBAbyf40vOjQKxbrnbZ3qqLjF5ut0M7snOI48QDf7JxMc72kkk7flUZdQtIGosOCFI3QYX9Nch2zJAAA2PF6Xw2iATcR5ARLTR215H_Na-lPML6jcl6s-jbbM3VJL26tzRKU8qJTHpnYKEtIDU9-bbW0FXF490ie1MW1EeQh-v0Jdv2dweY3XdD_YOVZ9uaABxBSUnSI97s4Gwclmdc',
        date: '12 Iyul, 2024',
        views: 1240
      },
      {
        id: '2',
        title: 'Navbatdagi mahalla yig\'ilishi kun tartibi belgilandi',
        content: 'Mahallada xavfsizlik choralarini kuchaytirish va bolalar maydonchalarini saqlash masalasi muhokama qilinadigan yig\'ilish o\'tkaziladi. Barcha faollar, ota-onalar va jamoatchilik vakillari taklif etiladi.',
        category: 'Yig\'ilish',
        imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCfJ3gDxiigcgvTMUUkeiAAEw3dewvlyBtWOrBGgb1n1CWAm_NcRBwZRSjSOYel55TAbNhdW22t0IFy4wNiCgwvcDgfcgw8pRe5GT-pFfVCdf7F4JttlD5CrINJJBOhrfucSHaSLJ8CUXrHfee8EVkdcgrgzAdXE1o6dwYhYeRavRSurlu3_npJVHF3L6ZYj3PTX09G92N9XTgnxrPA8kbAjndG13DGco3kdHv5z8vdVjAZIX3AtDe5DktFFGbWxH-fu6z8tdK0fgk',
        date: '10 Iyul, 2024',
        views: 890
      },
      {
        id: '3',
        title: 'Ko\'ngillilar tomonidan xayriya aksiyasi tashkil etildi',
        content: 'Ijtimoiy yordam bo\'limi faollari va mahalla ko\'ngillilari tashabbusi bilan ehtiyojmand va keksalar xonadonlariga oziq-ovqat mahsulotlari hamda dori-darmonlar yetkazib berish tadbiri tashkil etildi.',
        category: 'Ijtimoiy yordam',
        imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAaHnGZ8RStZoU9ivLbi9YyJi33fGBHdRGSrTbE9CCWarDanJNX96XEB-rORoASCcAk3kLOJ0yU5-cZlSmqPxkINcbf7zLhRUvjd8vFGMsEOz7LLauEjOXq-Q14NxhG6QldPANCMGAr-eLIiH5RSQnGOTxpf8tGsWRJo2MAw4P5-x66Cb2PqlHmvaTlC-V9AtITc_cLkw-0y-YvHxbm8eULRzpLp5s0_8OeePamePxqpECzyEONbTdz29NbB7hYaCwnm2X9kc6o32w',
        date: '08 Iyul, 2024',
        views: 1420
      }
    ];
  });

  // Local storage synchronizers
  useEffect(() => {
    localStorage.setItem('my_requests', JSON.stringify(requests));
  }, [requests]);

  useEffect(() => {
    localStorage.setItem('my_users', JSON.stringify(users));
  }, [users]);

  useEffect(() => {
    localStorage.setItem('my_news', JSON.stringify(news));
  }, [news]);

  // Sync theme with document class
  useEffect(() => {
    const root = window.document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
      root.classList.remove('light');
    } else {
      root.classList.add('light');
      root.classList.remove('dark');
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => prev === 'light' ? 'dark' : 'light');
  };

  // Add new request from 3-step wizard
  const addRequest = (
    title: string,
    description: string,
    category: CategoryType,
    lat: number,
    lng: number,
    address: string,
    files: string[]
  ) => {
    const newReq: RequestItem = {
      id: Math.floor(1000 + Math.random() * 9000).toString(),
      userFullName: currentUser.fullName,
      userId: currentUser.id,
      userAvatarSeed: currentUser.fullName.split(' ').map(n => n[0]).join(''),
      title,
      description,
      category,
      date: 'Bugun, ' + new Date().toLocaleTimeString('uz-UZ', { hour: '2-digit', minute: '2-digit' }),
      timestamp: Date.now(),
      status: 'Yangi',
      location: { lat, lng, address },
      attachments: files.length > 0 ? files : []
    };

    setRequests(prev => [newReq, ...prev]);
  };

  const updateRequestStatus = (id: string, status: RequestStatus) => {
    setRequests(prev => prev.map(req => req.id === id ? { ...req, status } : req));
  };

  const deleteRequest = (id: string) => {
    setRequests(prev => prev.filter(req => req.id !== id));
  };

  // User additions & modifications
  const addUser = (fullName: string, role: 'Admin' | 'Foydalanuvchi' | 'Ko\'ngilli', email: string) => {
    const newUser: UserItem = {
      id: '#' + Math.floor(10000 + Math.random() * 90000).toString(),
      fullName,
      role,
      joinedDate: new Date().toLocaleDateString('uz-UZ', { day: 'numeric', month: 'short', year: 'numeric' }),
      lastActive: 'Xozirgina',
      status: 'Faol',
      email
    };
    setUsers(prev => [newUser, ...prev]);
  };

  const updateUserStatus = (id: string, status: 'Faol' | 'Bloklangan') => {
    setUsers(prev => prev.map(u => u.id === id ? { ...u, status } : u));
  };

  const deleteUser = (id: string) => {
    setUsers(prev => prev.filter(u => u.id !== id));
  };

  // News bulletins additions
  const addNews = (title: string, content: string, category: string, imageUrl: string) => {
    const newItem: NewsItem = {
      id: (news.length + 1).toString(),
      title,
      content,
      category,
      imageUrl: imageUrl || 'https://images.unsplash.com/photo-1541807084-5c52b6b3adef?auto=format&fit=crop&w=600&q=80',
      date: new Date().toLocaleDateString('uz-UZ', { day: 'numeric', month: 'short', year: 'numeric' }),
      views: 0
    };
    setNews(prev => [newItem, ...prev]);
  };

  return (
    <AppContext.Provider
      value={{
        requests,
        users,
        news,
        activeScreen,
        setActiveScreen,
        currentUser,
        setCurrentUserRole,
        theme,
        toggleTheme,
        addRequest,
        updateRequestStatus,
        deleteRequest,
        addUser,
        updateUserStatus,
        deleteUser,
        addNews,
        searchQuery,
        setSearchQuery
      }}
    >
      {children}
    </AppContext.Provider>
  );
};
