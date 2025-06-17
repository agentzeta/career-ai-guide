
import React from 'react';
import AppLayout from '@/components/AppLayout';
import ResumeBuilderWelcome from '@/components/resume/ResumeBuilderWelcome';
import PageTagline from '@/components/common/PageTagline';
import CareerToolsHeader from '@/components/resume/CareerToolsHeader';

const ResumeBuilder = () => {
  return (
    <AppLayout>
      <div className="space-y-6">
        <PageTagline />
        <CareerToolsHeader />
        <ResumeBuilderWelcome />
      </div>
    </AppLayout>
  );
};

export default ResumeBuilder;
