import React, { useState } from 'react';
import { useUsers } from './hooks/useUsers';
import Header from './components/Layout/Header';
import Navigation from './components/Layout/Navigation';
import Dashboard from './components/Dashboard/Dashboard';
import UserList from './components/UserList/UserList';

function App() {
  const { users, loading, error, stats, refetch } = useUsers();
  const [activeTab, setActiveTab] = useState<'dashboard' | 'users'>('dashboard');

  if (error) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="bg-red-50 border border-red-200 rounded-lg p-6">
            <h2 className="text-lg font-semibold text-red-800 mb-2">Error Loading Data</h2>
            <p className="text-red-600 mb-4">{error}</p>
            <button
              onClick={refetch}
              className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors duration-200"
            >
              Try Again
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header onRefresh={refetch} loading={loading} />
      <Navigation activeTab={activeTab} onTabChange={setActiveTab} />
      
      <main>
        {activeTab === 'dashboard' ? (
          <Dashboard stats={stats} loading={loading} />
        ) : (
          <UserList users={users} loading={loading} />
        )}
      </main>
    </div>
  );
}

export default App;