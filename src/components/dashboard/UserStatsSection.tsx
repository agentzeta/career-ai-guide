
import React from 'react';

export function UserStatsSection() {
  const userStats = [
    {
      label: "Assessments Completed",
      value: "0",
      color: "text-blue-500"
    },
    {
      label: "Learning Modules",
      value: "0", 
      color: "text-green-500"
    },
    {
      label: "Interview Practice",
      value: "0",
      color: "text-purple-500"
    }
  ];

  return (
    <div className="bg-gradient-to-r from-emerald-25 to-teal-25 rounded-2xl p-6 border border-emerald-50 mb-8">
      <h2 className="text-2xl font-light text-gray-800 mb-6 text-center">Quick Stats</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {userStats.map((stat, index) => (
          <div key={index} className="text-center bg-white rounded-xl p-6 shadow-sm border border-gray-50">
            <div className={`text-3xl font-bold ${stat.color} mb-2`}>{stat.value}</div>
            <div className="text-sm text-gray-600 font-medium">{stat.label}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
