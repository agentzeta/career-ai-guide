import React, { useState } from 'react';
import LearningPathEmptyState from '@/components/learning-path/LearningPathEmptyState';
import ProgressTracker from '@/components/learning-path/ProgressTracker';
import LearningPathModule from '@/components/learning-path/LearningPathModule';
import AssessmentResults from '@/components/learning-path/AssessmentResults';
import InspireMeSection from '@/components/learning-path/InspireMeSection';
import ExploreNewSection from '@/components/learning-path/ExploreNewSection';
import PageTagline from '@/components/common/PageTagline';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';

const LearningPath = () => {
  const [hasCompletedAssessment, setHasCompletedAssessment] = useState(false);

  return (
    <div className="space-y-8">
      <PageTagline />
      
      {!hasCompletedAssessment ? (
        <LearningPathEmptyState />
      ) : (
        <div className="space-y-8">
          <AssessmentResults />
          <ProgressTracker />
          <LearningPathModule />
          <InspireMeSection />
          <ExploreNewSection />
        </div>
      )}
    </div>
  );
};

export default LearningPath;
