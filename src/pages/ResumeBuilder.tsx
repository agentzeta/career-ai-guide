
import React from 'react';
import AppLayout from '@/components/AppLayout';
import ResumeBuilderWelcome from '@/components/resume/ResumeBuilderWelcome';
import BreadcrumbNav from '@/components/common/BreadcrumbNav';

const ResumeBuilder: React.FC = () => {
  const breadcrumbItems = [
    { label: 'Home', path: '/' },
    { label: 'Career Tools', path: '/career-tools' },
    { label: 'Resume Builder', current: true }
  ];

  const handleNext = () => {
    console.log('Proceeding to next step');
  };

  return (
    <AppLayout>
      <div className="space-y-6">
        <BreadcrumbNav items={breadcrumbItems} />
        <ResumeBuilderWelcome onNext={handleNext} />
      </div>
    </AppLayout>
  );
};

export default ResumeBuilder;
