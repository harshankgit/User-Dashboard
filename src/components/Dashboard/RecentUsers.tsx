import React from 'react';
import { User } from '../../types/user';
import { format } from 'date-fns';
import { Calendar, Mail, User as UserIcon } from 'lucide-react';

interface RecentUsersProps {
  users: User[];
  loading: boolean;
}

const RecentUsers: React.FC<RecentUsersProps> = ({ users, loading }) => {
  if (loading) {
    return (
      <div className="bg-white rounded-xl shadow-lg p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Recently Joined Users</h3>
        <div className="space-y-4">
          {[...Array(5)].map((_, i) => (
            <div key={i} className="flex items-center space-x-4 p-3">
              <div className="w-12 h-12 bg-gray-200 animate-pulse rounded-full"></div>
              <div className="flex-1">
                <div className="h-4 bg-gray-200 animate-pulse rounded mb-2"></div>
                <div className="h-3 bg-gray-200 animate-pulse rounded w-2/3"></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl shadow-lg p-6">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">Recently Joined Users</h3>
      <div className="space-y-4">
        {users.map((user) => (
          <div key={user.id} className="flex items-center space-x-4 p-3 hover:bg-gray-50 rounded-lg transition-colors duration-200">
            <div className="flex-shrink-0">
              {user.avatar ? (
                <img
                  src={user.avatar}
                  alt={user.name}
                  className="w-12 h-12 rounded-full object-cover"
                  onError={(e) => {
                    const target = e.target as HTMLImageElement;
                    target.style.display = 'none';
                    target.nextElementSibling?.classList.remove('hidden');
                  }}
                />
              ) : null}
              <div className={`w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center ${user.avatar ? 'hidden' : ''}`}>
                <UserIcon className="w-6 h-6 text-blue-600" />
              </div>
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-gray-900 truncate">{user.name}</p>
              <div className="flex items-center space-x-3 mt-1">
                <div className="flex items-center space-x-1 text-xs text-gray-500">
                  <Mail className="w-3 h-3" />
                  <span className="truncate">{user.email || 'No email'}</span>
                </div>
              </div>
              {user.createdAt && (
              <div className="flex items-center space-x-1 text-xs text-gray-400 mt-1">
                <Calendar className="w-3 h-3" />
                <span>{format(new Date(user.createdAt), 'MMM dd, yyyy')}</span>
              </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default RecentUsers;