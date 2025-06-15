
import React, { useState } from 'react';
import AssessmentModeSelector from '@/components/assessment/AssessmentModeSelector';
import AssessmentInterface from '@/components/assessment/AssessmentInterface';
import CertificationsSection from '@/components/assessment/CertificationsSection';
import AISkillsSuggestions from '@/components/assessment/AISkillsSuggestions';
import PreviewButton from '@/components/ui/preview-button';

const SkillAssessment = () => {
  const [selectedMode, setSelectedMode] = useState<'questionnaire' | 'ai-chat' | 'video-interview' | null>(null);
  const [certifications, setCertifications] = useState<string[]>([]);

  if (selectedMode) {
    return (
      <div className="min-h-screen">
        <AssessmentInterface 
          mode={selectedMode} 
          onBack={() => setSelectedMode(null)} 
        />
        <PreviewButton />
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 space-y-12">
      <div className="text-center">
        <h1 className="text-4xl font-light text-gray-900 mb-4">Skills Assessment</h1>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
          Discover your strengths and identify areas for growth with our comprehensive skills evaluation
        </p>
      </div>

      <AssessmentModeSelector onModeSelect={setSelectedMode} />
      
      <AISkillsSuggestions />
      
      <CertificationsSection
        certifications={certifications}
        onCertificationsChange={setCertifications}
      />
      
      <PreviewButton />
    </div>
  );
};

export default SkillAssessment;
