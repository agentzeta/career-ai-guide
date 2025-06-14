
import React, { useState } from 'react';
import AppLayout from '@/components/AppLayout';
import ResumeBuilderWelcome from '@/components/resume/ResumeBuilderWelcome';
import ResumeTemplateSelector from '@/components/resume/ResumeTemplateSelector';
import ResumeQuestionnaire from '@/components/resume/ResumeQuestionnaire';
import ResumeEditor from '@/components/resume/ResumeEditor';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const ResumeBuilder = () => {
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState<'welcome' | 'template' | 'questionnaire' | 'editor'>('welcome');
  const [selectedTemplate, setSelectedTemplate] = useState<string>('');
  const [resumeData, setResumeData] = useState<any>(null);

  const handleWelcomeNext = () => {
    setCurrentStep('template');
  };

  const handleTemplateSelect = (templateId: string) => {
    setSelectedTemplate(templateId);
    setCurrentStep('questionnaire');
  };

  const handleQuestionnaireComplete = (data: any) => {
    setResumeData(data);
    setCurrentStep('editor');
  };

  const renderCurrentStep = () => {
    switch (currentStep) {
      case 'welcome':
        return <ResumeBuilderWelcome onNext={handleWelcomeNext} />;
      case 'template':
        return <ResumeTemplateSelector onSelect={handleTemplateSelect} />;
      case 'questionnaire':
        return <ResumeQuestionnaire onComplete={handleQuestionnaireComplete} />;
      case 'editor':
        return <ResumeEditor template={selectedTemplate} initialData={resumeData} />;
      default:
        return <ResumeBuilderWelcome onNext={handleWelcomeNext} />;
    }
  };

  return (
    <AppLayout>
      <div className="min-h-screen">
        {renderCurrentStep()}
        
        {/* Call to Action - Only show when not in editor mode */}
        {currentStep !== 'editor' && (
          <div className="text-center pt-8 border-t border-gray-200 mt-8">
            <Button
              size="lg"
              className="bg-purple-600 hover:bg-purple-700 text-white px-8 py-3"
              onClick={() => navigate('/interview')}
            >
              Practice Interview Skills
              <ArrowRight className="ml-2 w-4 h-4" />
            </Button>
            <p className="text-sm text-gray-500 mt-2">Prepare for interviews with AI-powered practice sessions</p>
          </div>
        )}
      </div>
    </AppLayout>
  );
};

export default ResumeBuilder;
