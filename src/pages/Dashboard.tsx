
import React from 'react';
import UserDashboard from '@/components/dashboard/UserDashboard';
import PageTagline from '@/components/common/PageTagline';

const Dashboard = () => {
  return (
    <div className="space-y-6">
      <PageTagline />
      <UserDashboard />
    </div>
  );
};

export default Dashboard;
