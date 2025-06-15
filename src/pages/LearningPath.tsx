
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

  const handleTakeAssessment = () => {
    console.log('Taking assessment...');
    // Navigate to assessment page or start assessment
  };

  const handleCreatePath = () => {
    console.log('Creating learning path...');
    setHasCompletedAssessment(true);
  };

  const handleRetakeAssessment = () => {
    console.log('Retaking assessment...');
    setHasCompletedAssessment(false);
  };

  // Mock data for demonstration
  const mockAssessmentResults = {
    overallScore: 78,
    industryPercentile: 85,
    topSkills: ['JavaScript', 'React', 'Problem Solving'],
    improvementAreas: ['System Design', 'Database Management', 'DevOps'],
    recommendedPath: 'Full Stack Development',
    estimatedTimeframe: '6-8 months'
  };

  const mockModule = {
    id: 1,
    title: 'JavaScript Fundamentals',
    description: 'Master the core concepts of JavaScript programming',
    status: 'in-progress' as const,
    duration: '4 weeks',
    lessons: 12
  };

  return (
    <div className="space-y-8">
      <PageTagline />
      
      {!hasCompletedAssessment ? (
        <LearningPathEmptyState onTakeAssessment={handleTakeAssessment} />
      ) : (
        <div className="space-y-8">
          <AssessmentResults 
            assessmentResults={mockAssessmentResults}
            onCreatePath={handleCreatePath}
            onRetakeAssessment={handleRetakeAssessment}
          />
          <ProgressTracker 
            totalLessons={48}
            completedLessons={12}
            currentStreak={7}
            weeklyGoal={10}
            weeklyProgress={6}
          />
          <LearningPathModule module={mockModule} />
          <InspireMeSection />
          <ExploreNewSection />
        </div>
      )}
    </div>
  );
};

export default LearningPath;
