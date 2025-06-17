
import React from 'react';
import AppLayout from '@/components/AppLayout';
import AssessmentInterface from '@/components/assessment/AssessmentInterface';
import PageTagline from '@/components/common/PageTagline';
import SkillsAssessmentHeader from '@/components/skills/SkillsAssessmentHeader';

const SkillAssessment = () => {
  return (
    <AppLayout>
      <div className="space-y-6">
        <PageTagline />
        <SkillsAssessmentHeader />
        <AssessmentInterface />
      </div>
    </AppLayout>
  );
};

export default SkillAssessment;
