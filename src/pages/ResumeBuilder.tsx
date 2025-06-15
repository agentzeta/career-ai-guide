
import React from 'react';
import ResumeBuilderWelcome from '@/components/resume/ResumeBuilderWelcome';
import PageTagline from '@/components/common/PageTagline';

const ResumeBuilder = () => {
  const handleNext = () => {
    console.log('Starting resume builder...');
    // Navigate to resume builder interface
  };

  return (
    <div className="space-y-6">
      <PageTagline />
      <ResumeBuilderWelcome onNext={handleNext} />
    </div>
  );
};

export default ResumeBuilder;
