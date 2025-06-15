
import React from 'react';
import ResumeBuilderWelcome from '@/components/resume/ResumeBuilderWelcome';
import PageTagline from '@/components/common/PageTagline';

const ResumeBuilder = () => {
  return (
    <div className="space-y-6">
      <PageTagline />
      <ResumeBuilderWelcome />
    </div>
  );
};

export default ResumeBuilder;
