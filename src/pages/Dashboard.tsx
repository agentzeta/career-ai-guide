
import React from 'react';
import UserDashboard from '@/components/dashboard/UserDashboard';
import PreviewButton from '@/components/ui/preview-button';

const Dashboard = () => {
  return (
    <div className="space-y-8">
      <UserDashboard />
      <PreviewButton />
    </div>
  );
};

export default Dashboard;
