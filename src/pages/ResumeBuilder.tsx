
import React, { useState } from "react";
import Navigation from '@/components/Navigation';
import ResumeBuilderWelcome from '@/components/resume/ResumeBuilderWelcome';
import ResumeBuilderUpload from '@/components/resume/ResumeBuilderUpload';
import ResumeBuilderTemplates from '@/components/resume/ResumeBuilderTemplates';
import ResumeQuestionnaire from '@/components/resume/ResumeQuestionnaire';
import ResumeEditor from '@/components/resume/ResumeEditor';

const ResumeBuilder = () => {
  const [currentStep, setCurrentStep] = useState('welcome'); // welcome, upload, templates, questionnaire, editor, preview
  const [selectedTemplate, setSelectedTemplate] = useState<string | null>(null);
  const [resumeData, setResumeData] = useState(null);
  const [activeTab, setActiveTab] = useState<'resume' | 'cover-letter' | 'portfolio'>('resume');

  const handleTemplateSelect = (templateId: string) => {
    setSelectedTemplate(templateId);
  };

  const handleQuestionnaireComplete = (data: any) => {
    setResumeData(data);
    setCurrentStep('editor');
  };

  const handleResumeExport = (format: string) => {
    console.log('Exporting resume as:', format);
    // TODO: Implement export functionality
  };

  const handleResumeSave = (data: any) => {
    console.log('Saving resume:', data);
    // TODO: Implement save functionality
  };

  const renderCurrentStep = () => {
    switch (currentStep) {
      case 'welcome': 
        return (
          <ResumeBuilderWelcome
            activeTab={activeTab}
            setActiveTab={setActiveTab}
            onUploadClick={() => setCurrentStep('upload')}
            onTemplateClick={() => setCurrentStep('templates')}
            onQuickBuildClick={() => {
              setSelectedTemplate('modern-minimal');
              setCurrentStep('questionnaire');
            }}
          />
        );
      case 'upload': 
        return (
          <ResumeBuilderUpload
            onBack={() => setCurrentStep('welcome')}
            onSkip={() => setCurrentStep('templates')}
          />
        );
      case 'templates': 
        return (
          <ResumeBuilderTemplates
            selectedTemplate={selectedTemplate}
            onTemplateSelect={handleTemplateSelect}
            onBack={() => setCurrentStep('welcome')}
            onContinue={() => setCurrentStep('questionnaire')}
          />
        );
      case 'questionnaire':
        return (
          <div className="min-h-screen bg-white py-12">
            <div className="max-w-7xl mx-auto px-6">
              <ResumeQuestionnaire />
            </div>
          </div>
        );
      case 'editor':
        return (
          <ResumeEditor
            initialData={resumeData}
            templateId={selectedTemplate || 'modern-minimal'}
            onSave={handleResumeSave}
            onExport={handleResumeExport}
          />
        );
      default: 
        return (
          <ResumeBuilderWelcome
            activeTab={activeTab}
            setActiveTab={setActiveTab}
            onUploadClick={() => setCurrentStep('upload')}
            onTemplateClick={() => setCurrentStep('templates')}
            onQuickBuildClick={() => {
              setSelectedTemplate('modern-minimal');
              setCurrentStep('questionnaire');
            }}
          />
        );
    }
  };

  return (
    <div className="min-h-screen bg-white">
      {currentStep !== 'editor' && <Navigation />}
      
      <main className={currentStep !== 'editor' ? "pt-20" : ""}>
        {renderCurrentStep()}
      </main>
    </div>
  );
};

export default ResumeBuilder;
