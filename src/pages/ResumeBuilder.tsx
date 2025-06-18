
import React from 'react';
import AppLayout from '@/components/AppLayout';
import ResumeBuilderWelcome from '@/components/resume/ResumeBuilderWelcome';
import PageTagline from '@/components/common/PageTagline';
import CareerToolsHeader from '@/components/resume/CareerToolsHeader';

const ResumeBuilder = () => {
  const handleNext = () => {
    console.log('Proceeding to next step');
    // Handle navigation to next step
  };

  return (
    <AppLayout>
      <div className="space-y-6">
        <PageTagline />
        <CareerToolsHeader />
        <ResumeBuilderWelcome onNext={handleNext} />
      </div>
    </AppLayout>
  );
};

export default ResumeBuilder;
