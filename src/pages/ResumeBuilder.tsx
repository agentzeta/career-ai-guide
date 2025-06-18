
import React, { useState } from 'react';
import ResumeBuilderWelcome from '@/components/resume/ResumeBuilderWelcome';
import ResumeBuilderTemplates from '@/components/resume/ResumeBuilderTemplates';
import ResumeQuestionnaire from '@/components/resume/ResumeQuestionnaire';
import ResumeEditor from '@/components/resume/ResumeEditor';
import PortfolioShowcase from '@/components/resume/PortfolioShowcase';
import AIResumeAnalyzer from '@/components/resume/AIResumeAnalyzer';
import CoverLetterBuilder from '@/components/resume/CoverLetterBuilder';
import PageTagline from '@/components/common/PageTagline';
import CareerToolsHeader from '@/components/resume/CareerToolsHeader';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { FileText, Search, Briefcase, Palette } from 'lucide-react';

type ResumeBuilderStep = 'welcome' | 'questionnaire' | 'templates' | 'editor' | 'analyzer' | 'portfolio' | 'coverLetter';

const ResumeBuilder = () => {
  const [currentStep, setCurrentStep] = useState<ResumeBuilderStep>('welcome');
  const [selectedTemplate, setSelectedTemplate] = useState<string | null>(null);
  const [resumeData, setResumeData] = useState<any>(null);

  const handleNext = () => {
    if (currentStep === 'welcome') {
      setCurrentStep('questionnaire');
    } else if (currentStep === 'questionnaire') {
      setCurrentStep('templates');
    } else if (currentStep === 'templates') {
      setCurrentStep('editor');
    }
  };

  const handleQuestionnaireComplete = (data: any) => {
    setResumeData(data);
    setCurrentStep('templates');
  };

  const handleTemplateSelect = (templateId: string) => {
    setSelectedTemplate(templateId);
  };

  const handleSave = (data: any) => {
    console.log('Saving resume:', data);
  };

  const handleExport = (format: string) => {
    console.log('Exporting resume as:', format);
  };

  if (currentStep === 'questionnaire') {
    return (
      <div className="space-y-6">
        <PageTagline />
        <CareerToolsHeader />
        <ResumeQuestionnaire onComplete={handleQuestionnaireComplete} />
      </div>
    );
  }

  if (currentStep === 'templates') {
    return (
      <div className="space-y-6">
        <PageTagline />
        <CareerToolsHeader />
        <ResumeBuilderTemplates
          selectedTemplate={selectedTemplate}
          onTemplateSelect={handleTemplateSelect}
          onBack={() => setCurrentStep('questionnaire')}
          onContinue={handleNext}
        />
      </div>
    );
  }

  if (currentStep === 'editor') {
    return (
      <ResumeEditor
        initialData={resumeData}
        templateId={selectedTemplate || 'modern'}
        onSave={handleSave}
        onExport={handleExport}
      />
    );
  }

  if (currentStep === 'analyzer') {
    return (
      <div className="space-y-6">
        <PageTagline />
        <CareerToolsHeader />
        <AIResumeAnalyzer />
      </div>
    );
  }

  if (currentStep === 'portfolio') {
    return (
      <div className="space-y-6">
        <PageTagline />
        <CareerToolsHeader />
        <PortfolioShowcase />
      </div>
    );
  }

  if (currentStep === 'coverLetter') {
    return (
      <div className="space-y-6">
        <PageTagline />
        <CareerToolsHeader />
        <CoverLetterBuilder />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <PageTagline />
      <CareerToolsHeader />
      
      {/* Career Tools Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <Card className="p-6 hover:shadow-lg transition-all cursor-pointer group" onClick={() => setCurrentStep('questionnaire')}>
          <div className="text-center space-y-4">
            <div className="w-16 h-16 bg-blue-100 rounded-lg flex items-center justify-center mx-auto group-hover:bg-blue-200 transition-colors">
              <FileText className="w-8 h-8 text-blue-600" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900">Resume Builder</h3>
            <p className="text-gray-600">Create professional resumes with AI assistance and expert templates</p>
            <Button className="w-full bg-blue-600 hover:bg-blue-700">
              Start Building Now
            </Button>
          </div>
        </Card>

        <Card className="p-6 hover:shadow-lg transition-all cursor-pointer group" onClick={() => setCurrentStep('coverLetter')}>
          <div className="text-center space-y-4">
            <div className="w-16 h-16 bg-green-100 rounded-lg flex items-center justify-center mx-auto group-hover:bg-green-200 transition-colors">
              <Briefcase className="w-8 h-8 text-green-600" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900">Cover Letter Builder</h3>
            <p className="text-gray-600">Craft compelling cover letters tailored to specific positions</p>
            <Button variant="outline" className="w-full border-green-600 text-green-600 hover:bg-green-50">
              Create Cover Letter
            </Button>
          </div>
        </Card>

        <Card className="p-6 hover:shadow-lg transition-all cursor-pointer group" onClick={() => setCurrentStep('analyzer')}>
          <div className="text-center space-y-4">
            <div className="w-16 h-16 bg-purple-100 rounded-lg flex items-center justify-center mx-auto group-hover:bg-purple-200 transition-colors">
              <Search className="w-8 h-8 text-purple-600" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900">Resume Analyzer</h3>
            <p className="text-gray-600">Get AI-powered feedback and optimization suggestions</p>
            <Button variant="outline" className="w-full border-purple-600 text-purple-600 hover:bg-purple-50">
              Analyze Resume
            </Button>
          </div>
        </Card>

        <Card className="p-6 hover:shadow-lg transition-all cursor-pointer group" onClick={() => setCurrentStep('portfolio')}>
          <div className="text-center space-y-4">
            <div className="w-16 h-16 bg-orange-100 rounded-lg flex items-center justify-center mx-auto group-hover:bg-orange-200 transition-colors">
              <Palette className="w-8 h-8 text-orange-600" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900">Portfolio Showcase</h3>
            <p className="text-gray-600">Build and showcase your best work and projects</p>
            <Button variant="outline" className="w-full border-orange-600 text-orange-600 hover:bg-orange-50">
              View Templates
            </Button>
          </div>
        </Card>
      </div>

      <ResumeBuilderWelcome onNext={handleNext} />
    </div>
  );
};

export default ResumeBuilder;
