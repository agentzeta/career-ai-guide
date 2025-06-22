
import React from 'react';
import AppLayout from '@/components/AppLayout';
import CommunityHeader from '@/components/community/CommunityHeader';
import CommunityChat from '@/components/community/CommunityChat';
import BreadcrumbNav from '@/components/common/BreadcrumbNav';

const Community: React.FC = () => {
  const breadcrumbItems = [
    { label: 'Home', path: '/' },
    { label: 'Community', current: true }
  ];

  return (
    <AppLayout>
      <div className="space-y-6">
        <BreadcrumbNav items={breadcrumbItems} />
        <CommunityHeader />
        <CommunityChat />
      </div>
    </AppLayout>
  );
};

export default Community;
