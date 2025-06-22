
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

  return (
    <AppLayout>
      <div className="space-y-6">
        <BreadcrumbNav items={breadcrumbItems} />
        <SkillsAssessmentHeader />
        <AssessmentInterface />
      </div>
    </AppLayout>
  );
};

export default SkillAssessment;
