
import React from 'react';
import LearningResourcesContent from '@/components/learning-resources/LearningResourcesContent';
import PageTagline from '@/components/common/PageTagline';

const LearningResources = () => {
  return (
    <div className="space-y-6">
      <PageTagline />
      <LearningResourcesContent />
    </div>
  );
};

export default LearningResources;
