
import React from 'react';
import AppLayout from '@/components/AppLayout';
import LearningResourcesHeader from '@/components/learning-resources/LearningResourcesHeader';
import LearningResourcesContent from '@/components/learning-resources/LearningResourcesContent';
import BreadcrumbNav from '@/components/common/BreadcrumbNav';

const LearningResources: React.FC = () => {
  const breadcrumbItems = [
    { label: 'Home', path: '/' },
    { label: 'Learning Resources', current: true }
  ];

  return (
    <AppLayout>
      <div className="space-y-6">
        <BreadcrumbNav items={breadcrumbItems} />
        <LearningResourcesHeader />
        <LearningResourcesContent />
      </div>
    </AppLayout>
  );
};

export default LearningResources;
