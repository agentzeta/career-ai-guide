
import React from 'react';
import AppLayout from '@/components/AppLayout';
import SkillsAssessmentHeader from '@/components/skills/SkillsAssessmentHeader';
import AssessmentInterface from '@/components/assessment/AssessmentInterface';
import BreadcrumbNav from '@/components/common/BreadcrumbNav';

const SkillAssessment: React.FC = () => {
  const breadcrumbItems = [
    { label: 'Home', path: '/' },
    { label: 'Skill Assessment', current: true }
  ];

  const handleComplete = (responses: any) => {
    console.log('Assessment completed:', responses);
  };

  return (
    <AppLayout>
      <div className="space-y-6">
        <BreadcrumbNav items={breadcrumbItems} />
        <SkillsAssessmentHeader />
        <AssessmentInterface 
          mode="questionnaire"
          assessmentCriteria={['Technical Skills', 'Leadership', 'Communication', 'Problem Solving']}
          onComplete={handleComplete}
        />
      </div>
    </AppLayout>
  );
};

export default SkillAssessment;
