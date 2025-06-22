
import React from 'react';
import AppLayout from '@/components/AppLayout';
import InterviewPracticeHeader from '@/components/interview/InterviewPracticeHeader';
import InterviewModeSelection from '@/components/interview/InterviewModeSelection';
import BreadcrumbNav from '@/components/common/BreadcrumbNav';

const InterviewPractice: React.FC = () => {
  const breadcrumbItems = [
    { label: 'Home', path: '/' },
    { label: 'Career Tools', path: '/career-tools' },
    { label: 'Interview Practice', current: true }
  ];

  return (
    <AppLayout>
      <div className="space-y-6">
        <BreadcrumbNav items={breadcrumbItems} />
        <InterviewPracticeHeader />
        <InterviewModeSelection />
      </div>
    </AppLayout>
  );
};

export default InterviewPractice;
