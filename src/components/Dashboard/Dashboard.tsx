import React from 'react';
import { DashboardStats } from '../../types/user';
import TotalUsersTile from './TotalUsersTile';
import UsersCreatedChart from './UsersCreatedChart';
import AvatarDistributionChart from './AvatarDistributionChart';
import GenderDistributionChart from './GenderDistributionChart';
import LocationChart from './LocationChart';
import AgeGroupChart from './AgeGroupChart';
import SignupTimeChart from './SignupTimeChart';
import RecentUsers from './RecentUsers';

interface DashboardProps {
  stats: DashboardStats | null;
  loading: boolean;
}

const Dashboard: React.FC<DashboardProps> = ({ stats, loading }) => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Total Users - Spans full width on mobile, 1 column on desktop */}
        <div className="lg:col-span-1">
          <TotalUsersTile 
            count={stats?.totalUsers || 0} 
            loading={loading} 
          />
        </div>
        
        {/* Users Created Chart - Spans 3 columns on desktop */}
        <div className="lg:col-span-3">
          <UsersCreatedChart 
            data={stats?.dailySignups || []} 
            loading={loading} 
          />
        </div>
        
        {/* Avatar Distribution */}
        <div className="lg:col-span-1">
          <AvatarDistributionChart
            withAvatars={stats?.usersWithAvatars || 0}
            withoutAvatars={stats?.usersWithoutAvatars || 0}
            loading={loading}
          />
        </div>
        
        {/* Gender Distribution */}
        <div className="lg:col-span-1">
          <GenderDistributionChart
            male={stats?.genderDistribution.male || 0}
            female={stats?.genderDistribution.female || 0}
            unknown={stats?.genderDistribution.unknown || 0}
            loading={loading}
          />
        </div>
        
        {/* Signup Time Distribution */}
        <div className="lg:col-span-1">
          <SignupTimeChart
            data={stats?.hourlySignups || []}
            loading={loading}
          />
        </div>
        
        {/* Recent Users */}
        <div className="lg:col-span-1">
          <RecentUsers
            users={stats?.recentUsers || []}
            loading={loading}
          />
        </div>
        
        {/* Location Chart - Spans 2 columns */}
        <div className="lg:col-span-2">
          <LocationChart
            data={stats?.locationStats || []}
            loading={loading}
          />
        </div>
        
        {/* Age Group Chart - Spans 2 columns */}
        <div className="lg:col-span-2">
          <AgeGroupChart
            data={stats?.ageGroups || []}
            loading={loading}
          />
        </div>
      </div>
    </div>
  );
};

export default Dashboard;