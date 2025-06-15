
import React, { useState } from 'react';
import AppLayout from '@/components/AppLayout';
import BlankSlateSection from '@/components/assessment/BlankSlateSection';
import AssessmentModeSelection from '@/components/assessment/AssessmentModeSelection';
import AssessmentInterface from '@/components/assessment/AssessmentInterface';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const SkillAssessment = () => {
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState<'setup' | 'mode-selection' | 'assessment'>('setup');
  const [assessmentCriteria, setAssessmentCriteria] = useState<string[]>([]);
  const [selectedMode, setSelectedMode] = useState<'questionnaire' | 'chat' | 'video'>('questionnaire');

  const handleSetupComplete = (criteria: string[]) => {
    setAssessmentCriteria(criteria);
    setCurrentStep('mode-selection');
  };

  const handleModeSelectionBack = () => {
    setCurrentStep('setup');
  };

  const handleStartAssessment = () => {
    setCurrentStep('assessment');
  };

  const handleAssessmentComplete = (responses: any) => {
    console.log('Assessment completed:', responses);
    // TODO: Handle assessment completion
    setCurrentStep('setup');
  };

  if (currentStep === 'assessment') {
    return (
      <AssessmentInterface 
        mode={selectedMode} 
        assessmentCriteria={assessmentCriteria}
        onComplete={handleAssessmentComplete}
      />
    );
  }

  if (currentStep === 'mode-selection') {
    return (
      <AssessmentModeSelection
        assessmentCriteria={assessmentCriteria}
        mode={selectedMode}
        setMode={setSelectedMode}
        onBack={handleModeSelectionBack}
        onStartAssessment={handleStartAssessment}
      />
    );
  }

  return (
    <AppLayout>
      <div className="min-h-screen">
        <BlankSlateSection onSetupComplete={handleSetupComplete} />
        
        {/* Call to Action Section */}
        <div className="max-w-4xl mx-auto px-4 pb-16">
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
          <div className="text-center mt-6">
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
        </div>
      </div>
    </AppLayout>
  );
};

export default SkillAssessment;
