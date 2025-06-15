
import React from 'react';
import { Activity } from 'lucide-react';

export function RecentActivitySection() {
  return (
    <div className="bg-gradient-to-r from-rose-25 to-pink-25 rounded-2xl p-6 border border-rose-50 mb-8">
      <div className="flex items-center mb-6">
        <Activity className="w-6 h-6 text-rose-500 mr-3" />
        <h2 className="text-2xl font-light text-gray-800">Recent Activity</h2>
      </div>
      <div className="text-center py-8">
        <div className="text-gray-500 mb-4">No recent activity</div>
        <p className="text-sm text-gray-400">Start your career journey today!</p>
      </div>
    </div>
  );
}
