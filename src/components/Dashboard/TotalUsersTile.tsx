import React from 'react';
import { Users } from 'lucide-react';

interface TotalUsersTileProps {
  count: number;
  loading: boolean;
}

const TotalUsersTile: React.FC<TotalUsersTileProps> = ({ count, loading }) => {
  return (
    <div className="bg-gradient-to-r from-blue-600 to-blue-700 rounded-xl shadow-lg p-6 text-white">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-blue-100 text-sm font-medium">Total Users</p>
          {loading ? (
            <div className="h-12 w-24 bg-blue-500 animate-pulse rounded mt-2"></div>
          ) : (
            <p className="text-4xl font-bold mt-2">{count.toLocaleString()}</p>
          )}
          <p className="text-blue-100 text-sm mt-2">Active registered users</p>
        </div>
        <div className="bg-blue-500 bg-opacity-30 p-3 rounded-full">
          <Users className="h-8 w-8" />
        </div>
      </div>
    </div>
  );
};

export default TotalUsersTile;