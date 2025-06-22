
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

  const resourceLinks = [
    { name: 'Coursera', url: 'https://coursera.org', category: 'Online Courses' },
    { name: 'Udemy', url: 'https://udemy.com', category: 'Online Courses' },
    { name: 'edX', url: 'https://edx.org', category: 'Online Courses' },
    { name: 'Pluralsight', url: 'https://pluralsight.com', category: 'Tech Skills' }
  ];

  const handlePlatformClick = (platform: string) => {
    console.log('Platform clicked:', platform);
  };

  return (
    <AppLayout>
      <div className="space-y-6">
        <BreadcrumbNav items={breadcrumbItems} />
        <LearningResourcesHeader />
        <LearningResourcesContent 
          resourceLinks={resourceLinks}
          onPlatformClick={handlePlatformClick}
        />
      </div>
    </AppLayout>
  );
};

export default LearningResources;
