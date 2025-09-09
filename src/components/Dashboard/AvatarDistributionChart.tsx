import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts';

interface AvatarDistributionChartProps {
  withAvatars: number;
  withoutAvatars: number;
  loading: boolean;
}

const COLORS = ['#10b981', '#f59e0b'];

const AvatarDistributionChart: React.FC<AvatarDistributionChartProps> = ({ 
  withAvatars, 
  withoutAvatars, 
  loading 
}) => {
  const data = [
    { name: 'With Avatar', value: withAvatars, color: '#10b981' },
    { name: 'Without Avatar', value: withoutAvatars, color: '#f59e0b' },
  ];

  const total = withAvatars + withoutAvatars;

  if (loading) {
    return (
      <div className="bg-white rounded-xl shadow-lg p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Avatar Distribution</h3>
        <div className="h-80 bg-gray-100 animate-pulse rounded"></div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl shadow-lg p-6">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">Avatar Distribution</h3>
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
      <div className="mt-4 grid grid-cols-2 gap-4">
        <div className="text-center">
          <div className="flex items-center justify-center space-x-2">
            <div className="w-3 h-3 bg-green-500 rounded-full"></div>
            <span className="text-sm font-medium text-gray-700">With Avatar</span>
          </div>
          <p className="text-2xl font-bold text-green-600 mt-1">{withAvatars}</p>
        </div>
        <div className="text-center">
          <div className="flex items-center justify-center space-x-2">
            <div className="w-3 h-3 bg-amber-500 rounded-full"></div>
            <span className="text-sm font-medium text-gray-700">Without Avatar</span>
          </div>
          <p className="text-2xl font-bold text-amber-600 mt-1">{withoutAvatars}</p>
        </div>
      </div>
    </div>
  );
};

export default AvatarDistributionChart;