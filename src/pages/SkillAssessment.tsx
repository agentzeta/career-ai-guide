
import React from 'react';
import AssessmentInterface from '@/components/assessment/AssessmentInterface';
import PageTagline from '@/components/common/PageTagline';
import SkillsAssessmentHeader from '@/components/skills/SkillsAssessmentHeader';

const SkillAssessment = () => {
  const handleAssessmentComplete = (responses: any) => {
    console.log('Assessment completed:', responses);
    // Handle assessment completion
  };

  return (
    <div className="space-y-6">
      <PageTagline />
      <SkillsAssessmentHeader />
      <AssessmentInterface 
        mode="questionnaire"
        assessmentCriteria={['Technical Skills', 'Communication', 'Leadership', 'Problem Solving']}
        onComplete={handleAssessmentComplete}
      />
    </div>
  );
};

export default SkillAssessment;
