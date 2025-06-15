
import React, { useState } from 'react';
import AppLayout from '@/components/AppLayout';
import ResumeBuilderWelcome from '@/components/resume/ResumeBuilderWelcome';
import ResumeTemplateSelector from '@/components/resume/ResumeTemplateSelector';
import ResumeQuestionnaire from '@/components/resume/ResumeQuestionnaire';
import ResumeEditor from '@/components/resume/ResumeEditor';
import CertificationsSection from '@/components/assessment/CertificationsSection';
import PreviewButton from '@/components/ui/preview-button';
import { Button } from '@/components/ui/button';
import { ArrowRight, Search } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const ResumeBuilder = () => {
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState<'welcome' | 'template' | 'questionnaire' | 'certifications' | 'editor'>('welcome');
  const [selectedTemplate, setSelectedTemplate] = useState<string>('');
  const [resumeData, setResumeData] = useState<any>(null);
  const [certifications, setCertifications] = useState<string[]>([]);

  const handleWelcomeNext = () => {
    setCurrentStep('template');
  };

  const handleTemplateSelect = (templateId: string) => {
    setSelectedTemplate(templateId);
    setCurrentStep('questionnaire');
  };

  const handleQuestionnaireComplete = (data: any) => {
    setResumeData(data);
    setCurrentStep('certifications');
  };

  const handleCertificationsComplete = () => {
    setCurrentStep('editor');
  };

  const handleSave = (data: any) => {
    console.log('Saving resume data:', data);
    // TODO: Implement save functionality
  };

  const handleExport = (format: string) => {
    console.log('Exporting resume in format:', format);
    // TODO: Implement export functionality
  };

  const renderCurrentStep = () => {
    switch (currentStep) {
      case 'welcome':
        return <ResumeBuilderWelcome onNext={handleWelcomeNext} />;
      case 'template':
        return <ResumeTemplateSelector onTemplateSelect={handleTemplateSelect} />;
      case 'questionnaire':
        return <ResumeQuestionnaire onComplete={handleQuestionnaireComplete} />;
      case 'certifications':
        return (
          <div className="max-w-4xl mx-auto px-4 py-8">
            <div className="text-center mb-8">
              <h1 className="text-3xl font-light text-gray-900 mb-4">Add Your Certifications</h1>
              <p className="text-lg text-gray-600">
                Include your professional certifications to strengthen your resume
              </p>
            </div>
            <CertificationsSection
              certifications={certifications}
              onCertificationsChange={setCertifications}
            />
            <div className="flex justify-between mt-8">
              <Button
                variant="outline"
                onClick={() => setCurrentStep('questionnaire')}
              >
                Back
              </Button>
              <Button
                onClick={handleCertificationsComplete}
                className="bg-blue-600 hover:bg-blue-700 text-white"
              >
                Continue to Editor
                <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
            </div>
          </div>
        );
      case 'editor':
        return (
          <ResumeEditor 
            templateId={selectedTemplate} 
            initialData={{...resumeData, certifications}}
            onSave={handleSave}
            onExport={handleExport}
          />
        );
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
          <div className="space-y-6 pt-8 border-t border-gray-200 mt-8">
            {/* Browse Jobs CTA */}
            <div className="text-center">
              <Button
                size="lg"
                className="bg-green-600 hover:bg-green-700 text-white px-8 py-3"
                onClick={() => navigate('/jobs')}
              >
                <Search className="mr-2 w-4 h-4" />
                Browse Roles to Apply
              </Button>
              <p className="text-sm text-gray-500 mt-2">Find and apply to jobs that match your skills</p>
            </div>

            {/* Interview Practice CTA */}
            <div className="text-center">
              <Button
                size="lg"
                variant="outline"
                className="border-purple-300 text-purple-600 hover:bg-purple-50 px-8 py-3"
                onClick={() => navigate('/interview')}
              >
                Practice Interview Skills
                <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
              <p className="text-sm text-gray-500 mt-2">Prepare for interviews with AI-powered practice sessions</p>
            </div>
          </div>
        )}

        {/* Dashboard Call to Action */}
        <div className="text-center pt-4">
          <Button
            variant="outline"
            onClick={() => navigate('/dashboard')}
            className="border-gray-300 hover:bg-gray-50"
          >
            Back to Dashboard
          </Button>
        </div>
      </div>
      <PreviewButton />
    </AppLayout>
  );
};

export default ResumeBuilder;
