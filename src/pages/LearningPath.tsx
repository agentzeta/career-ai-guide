
import React from 'react';
import AppLayout from '@/components/AppLayout';
import LearningPathHeader from '@/components/learning-path/LearningPathHeader';
import CurriculumBuilder from '@/components/learning-path/CurriculumBuilder';
import BreadcrumbNav from '@/components/common/BreadcrumbNav';

const LearningPath: React.FC = () => {
  const breadcrumbItems = [
    { label: 'Home', path: '/' },
    { label: 'Learning Path', current: true }
  ];

  return (
    <AppLayout>
      <div className="space-y-6">
        <BreadcrumbNav items={breadcrumbItems} />
        <LearningPathHeader />
        <CurriculumBuilder />
      </div>
    </AppLayout>
  );
};

export default LearningPath;
