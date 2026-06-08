export type AppScreen =
  | 'bosh_sahifa' // Public Landing
  | 'fuqaro_paneli' // Citizen Dashboard for Aziz
  | 'yangi_murojaat' // New Request multi-step wizard
  | 'admin_paneli' // Administrator Panel
  | 'foydalanuvchilar' // Member directory
  | 'mahalla_xaritasi' // Interactive issue map
  | 'statistika' // Detailed charts & reports
  | 'yangiliklar'; // News updates list

export type RequestStatus = 'Yangi' | 'Jarayonda' | 'Hal etildi' | 'Rad etildi';

export type CategoryType = 'Kommunal' | 'Xavfsizlik' | 'Ijtimoiy yordam' | 'Obodonlashtirish' | 'Sanitariya' | 'Boshqa';

export interface RequestItem {
  id: string;
  userFullName: string;
  userId: string;
  userAvatarSeed: string; // To generate consistent dynamic avatar initials or letters
  title: string;
  description: string;
  category: CategoryType;
  date: string; // formatting friendly
  timestamp: number; // for sorting
  status: RequestStatus;
  location: {
    lat: number;
    lng: number;
    address: string;
  };
  attachments?: string[]; // mock file names/data urls
}

export type UserRole = 'Admin' | 'Foydalanuvchi' | 'Ko\'ngilli';
export type UserStatus = 'Faol' | 'Bloklangan';

export interface UserItem {
  id: string;
  fullName: string;
  role: UserRole;
  joinedDate: string;
  lastActive: string;
  status: UserStatus;
  avatarUrl?: string;
  email: string;
}

export interface NewsItem {
  id: string;
  title: string;
  content: string;
  category: string;
  imageUrl: string;
  date: string;
  views: number;
}
