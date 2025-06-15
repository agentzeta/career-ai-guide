
import React from 'react';
import { WelcomeHeader } from '@/components/dashboard/WelcomeHeader';
import { QuickActionsGrid } from '@/components/dashboard/QuickActionsGrid';
import { UserStatsSection } from '@/components/dashboard/UserStatsSection';
import { RecentActivitySection } from '@/components/dashboard/RecentActivitySection';
import { MarketingStatsSection } from '@/components/dashboard/MarketingStatsSection';
import { CallToActionSection } from '@/components/dashboard/CallToActionSection';
import PageTagline from '@/components/common/PageTagline';

const Dashboard = () => {
  return (
    <div className="space-y-8">
      <PageTagline />
      <WelcomeHeader />
      <QuickActionsGrid />
      <UserStatsSection />
      <RecentActivitySection />
      <MarketingStatsSection />
      <CallToActionSection />
    </div>
  );
};

export default Dashboard;
