
import React, { useState } from 'react';
import AssessmentModeSelector from '@/components/assessment/AssessmentModeSelector';
import AssessmentInterface from '@/components/assessment/AssessmentInterface';
import CertificationsSection from '@/components/assessment/CertificationsSection';
import AISkillsSuggestions from '@/components/assessment/AISkillsSuggestions';
import PreviewButton from '@/components/ui/preview-button';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const SkillAssessment = () => {
  const navigate = useNavigate();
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

  const handleAssessmentComplete = (responses: any) => {
    console.log('Assessment completed:', responses);
    // TODO: Handle assessment completion
    setSelectedMode(null);
  };

  if (selectedMode) {
    return (
      <div className="min-h-screen">
        <AssessmentInterface 
          mode={selectedMode} 
          assessmentCriteria={['Technical Skills', 'Leadership', 'Communication']}
          onComplete={handleAssessmentComplete}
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

      {/* Call to Action Section */}
      <div className="text-center pt-8 border-t border-gray-200">
        <Button
          size="lg"
          className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3"
          onClick={() => navigate('/interview')}
        >
          Practice Interview Skills
          <ArrowRight className="ml-2 w-4 h-4" />
        </Button>
        <p className="text-sm text-gray-500 mt-2">Prepare for interviews with AI-powered practice sessions</p>
      </div>

      {/* Secondary Call to Action */}
      <div className="text-center">
        <Button
          size="lg"
          variant="outline"
          className="border-purple-300 text-purple-600 hover:bg-purple-50 px-8 py-3"
          onClick={() => navigate('/resume-builder')}
        >
          Build Your Resume
          <ArrowRight className="ml-2 w-4 h-4" />
        </Button>
        <p className="text-sm text-gray-500 mt-2">Create a professional resume that gets you hired</p>
      </div>
      
      <PreviewButton />
    </div>
  );
};

export default SkillAssessment;
