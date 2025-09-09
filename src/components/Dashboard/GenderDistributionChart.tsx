import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts';

interface GenderDistributionChartProps {
  male: number;
  female: number;
  unknown: number;
  loading: boolean;
}

const COLORS = ['#3b82f6', '#ec4899', '#6b7280'];

const GenderDistributionChart: React.FC<GenderDistributionChartProps> = ({ 
  male, 
  female, 
  unknown, 
  loading 
}) => {
  const data = [
    { name: 'Male', value: male, color: '#3b82f6' },
    { name: 'Female', value: female, color: '#ec4899' },
    { name: 'Unknown', value: unknown, color: '#6b7280' },
  ].filter(item => item.value > 0);

  const total = male + female + unknown;

  if (loading) {
    return (
      <div className="bg-white rounded-xl shadow-lg p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Gender Distribution</h3>
        <div className="h-80 bg-gray-100 animate-pulse rounded"></div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl shadow-lg p-6">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">Gender Distribution</h3>
      <div className="h-80">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              outerRadius={80}
              innerRadius={40}
              paddingAngle={5}
              dataKey="value"
            >
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
              ))}
            </Pie>
            <Tooltip
              contentStyle={{
                backgroundColor: 'white',
                border: '1px solid #e5e7eb',
                borderRadius: '8px',
                boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
              }}
              formatter={(value: number) => [
                `${value} users (${((value / total) * 100).toFixed(1)}%)`,
                ''
              ]}
            />
            <Legend 
              verticalAlign="bottom" 
              height={36}
              formatter={(value, entry) => (
                <span style={{ color: entry.color, fontWeight: 'medium' }}>
                  {value}
                </span>
              )}
            />
          </PieChart>
        </ResponsiveContainer>
      </div>
      <div className="mt-4 grid grid-cols-3 gap-4">
        <div className="text-center">
          <div className="flex items-center justify-center space-x-2">
            <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
            <span className="text-sm font-medium text-gray-700">Male</span>
          </div>
          <p className="text-2xl font-bold text-blue-600 mt-1">{male}</p>
        </div>
        <div className="text-center">
          <div className="flex items-center justify-center space-x-2">
            <div className="w-3 h-3 bg-pink-500 rounded-full"></div>
            <span className="text-sm font-medium text-gray-700">Female</span>
          </div>
          <p className="text-2xl font-bold text-pink-600 mt-1">{female}</p>
        </div>
        <div className="text-center">
          <div className="flex items-center justify-center space-x-2">
            <div className="w-3 h-3 bg-gray-500 rounded-full"></div>
            <span className="text-sm font-medium text-gray-700">Unknown</span>
          </div>
          <p className="text-2xl font-bold text-gray-600 mt-1">{unknown}</p>
        </div>
      </div>
    </div>
  );
};

export default GenderDistributionChart;