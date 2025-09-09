import { useState, useEffect } from 'react';
import { User, DashboardStats } from '../types/user';
import { format, subDays, getHours, isAfter, isValid } from 'date-fns';

const API_URL = 'https://6874ce63dd06792b9c954fc7.mockapi.io/api/v1/users';

export const useUsers = () => {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [stats, setStats] = useState<DashboardStats | null>(null);

  const fetchUsers = async () => {
    try {
      setLoading(true);
      const response = await fetch(API_URL);
      if (!response.ok) {
        throw new Error('Failed to fetch users');
      }
      const data: User[] = await response.json();
      setUsers(data);
      calculateStats(data);
      setError(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
    } finally {
      setLoading(false);
    }
  };

  const calculateStats = (userData: User[]) => {
    const totalUsers = userData.length;
    const usersWithAvatars = userData.filter(user => user.avatar && user.avatar.trim() !== '').length;
    const usersWithoutAvatars = totalUsers - usersWithAvatars;

    // Filter users with valid creation dates
    const usersWithValidDates = userData.filter(user => {
      if (!user.createdAt) return false;
      const date = new Date(user.createdAt);
      return isValid(date);
    });

    // Calculate daily signups for last 30 days
    const thirtyDaysAgo = subDays(new Date(), 30);
    const dailySignups: { [key: string]: number } = {};
    
    for (let i = 0; i < 30; i++) {
      const date = subDays(new Date(), i);
      dailySignups[format(date, 'yyyy-MM-dd')] = 0;
    }

    usersWithValidDates.forEach(user => {
      const userDate = new Date(user.createdAt!);
      if (isAfter(userDate, thirtyDaysAgo)) {
        const dateKey = format(userDate, 'yyyy-MM-dd');
        if (dailySignups[dateKey] !== undefined) {
          dailySignups[dateKey]++;
        }
      }
    });

    const dailySignupsArray = Object.entries(dailySignups)
      .map(([date, count]) => ({ date, count }))
      .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());

    // Calculate hourly signups
    const hourlySignups: { [key: number]: number } = {};
    for (let i = 0; i < 24; i++) {
      hourlySignups[i] = 0;
    }

    usersWithValidDates.forEach(user => {
      const hour = getHours(new Date(user.createdAt!));
      hourlySignups[hour]++;
    });

    const hourlySignupsArray = Object.entries(hourlySignups)
      .map(([hour, count]) => ({ hour: parseInt(hour), count }))
      .sort((a, b) => a.hour - b.hour);

    // Get recent users (last 5 with valid dates)
    const recentUsers = usersWithValidDates
      .sort((a, b) => new Date(b.createdAt!).getTime() - new Date(a.createdAt!).getTime())
      .slice(0, 5);

    // Calculate gender distribution
    const genderDistribution = {
      male: userData.filter(user => user.gender?.toLowerCase() === 'male').length,
      female: userData.filter(user => user.gender?.toLowerCase() === 'female').length,
      unknown: userData.filter(user => !user.gender || user.gender === null).length,
    };

    // Calculate location stats (top 10)
    const locationCounts: { [key: string]: number } = {};
    userData.forEach(user => {
      if (user.location) {
        locationCounts[user.location] = (locationCounts[user.location] || 0) + 1;
      }
    });

    const locationStats = Object.entries(locationCounts)
      .map(([location, count]) => ({ location, count }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 10);

    // Calculate age groups
    const ageGroups = {
      '0-18': 0,
      '19-30': 0,
      '31-50': 0,
      '51-70': 0,
      '70+': 0,
      'Unknown': 0,
    };

    userData.forEach(user => {
      const age = typeof user.age === 'string' ? parseInt(user.age) : user.age;
      if (!age || isNaN(age)) {
        ageGroups['Unknown']++;
      } else if (age <= 18) {
        ageGroups['0-18']++;
      } else if (age <= 30) {
        ageGroups['19-30']++;
      } else if (age <= 50) {
        ageGroups['31-50']++;
      } else if (age <= 70) {
        ageGroups['51-70']++;
      } else {
        ageGroups['70+']++;
      }
    });

    const ageGroupsArray = Object.entries(ageGroups)
      .map(([group, count]) => ({ group, count }))
      .filter(item => item.count > 0);

    setStats({
      totalUsers,
      usersWithAvatars,
      usersWithoutAvatars,
      dailySignups: dailySignupsArray,
      hourlySignups: hourlySignupsArray,
      recentUsers,
      genderDistribution,
      locationStats,
      ageGroups: ageGroupsArray,
    });
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  return { users, loading, error, stats, refetch: fetchUsers };
};