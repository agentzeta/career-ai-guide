
import React, { useState } from 'react';
import AssessmentModeSelector from '@/components/assessment/AssessmentModeSelector';
import AssessmentInterface from '@/components/assessment/AssessmentInterface';
import CertificationsSection from '@/components/assessment/CertificationsSection';
import AISkillsSuggestions from '@/components/assessment/AISkillsSuggestions';
import PreviewButton from '@/components/ui/preview-button';

const SkillAssessment = () => {
  const [selectedMode, setSelectedMode] = useState<'questionnaire' | 'chat' | 'video' | null>(null);
  const [certifications, setCertifications] = useState<string[]>([]);
  const [selectedGoals, setSelectedGoals] = useState<string[]>([]);
  const [selectedSkills, setSelectedSkills] = useState<string[]>([]);
  const [suggestedSkills, setSuggestedSkills] = useState<string[]>([]);
  const [isGeneratingSkills, setIsGeneratingSkills] = useState(false);
  const [showAISkills, setShowAISkills] = useState(false);

  const handleSkillToggle = (skill: string) => {
    setSelectedSkills(prev => 
      prev.includes(skill) 
        ? prev.filter(s => s !== skill)
        : [...prev, skill]
    );
  };

  const handleRefreshSuggestions = () => {
    setIsGeneratingSkills(true);
    setShowAISkills(true);
    
    // Simulate AI skill generation
    setTimeout(() => {
      const mockSkills = [
        'React Development',
        'TypeScript',
        'Node.js',
        'Database Design',
        'API Integration',
        'UI/UX Design',
        'Project Management',
        'Team Leadership'
      ];
      setSuggestedSkills(mockSkills);
      setIsGeneratingSkills(false);
    }, 2000);
  };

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

      <AssessmentModeSelector mode={selectedMode || 'questionnaire'} setMode={setSelectedMode} />
      
      <AISkillsSuggestions 
        selectedGoals={selectedGoals}
        selectedSkills={selectedSkills}
        suggestedSkills={suggestedSkills}
        isGeneratingSkills={isGeneratingSkills}
        showAISkills={showAISkills}
        onSkillToggle={handleSkillToggle}
        onRefreshSuggestions={handleRefreshSuggestions}
      />
      
      <CertificationsSection
        certifications={certifications}
        onCertificationsChange={setCertifications}
      />
      
      <PreviewButton />
    </div>
  );
};

export default SkillAssessment;
