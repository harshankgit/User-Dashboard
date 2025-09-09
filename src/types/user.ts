export interface User {
  id: string;
  name: string;
  email?: string;
  avatar?: string;
  gender?: string | null;
  location?: string;
  age?: number | string;
  phone?: string;
  website?: string;
  isAdmin?: boolean | null;
  createdAt: string | null;
  updatedAt?: string;
}

export interface DashboardStats {
  totalUsers: number;
  usersWithAvatars: number;
  usersWithoutAvatars: number;
  dailySignups: { date: string; count: number }[];
  hourlySignups: { hour: number; count: number }[];
  recentUsers: User[];
  genderDistribution: { male: number; female: number; unknown: number };
  locationStats: { location: string; count: number }[];
  ageGroups: { group: string; count: number }[];
}