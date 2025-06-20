import React, { useState } from 'react';
import ResumeBuilderWelcome from '@/components/resume/ResumeBuilderWelcome';
import ResumeBuilderTemplates from '@/components/resume/ResumeBuilderTemplates';
import ResumeQuestionnaire from '@/components/resume/ResumeQuestionnaire';
import ResumeEditor from '@/components/resume/ResumeEditor';
import PortfolioShowcase from '@/components/resume/PortfolioShowcase';
import CoverLetterBuilder from '@/components/resume/CoverLetterBuilder';
import MultiAgentResumeSystem from '@/components/resume/MultiAgentResumeSystem';
import ResumeExporter from '@/components/resume/ResumeExporter';
import PageTagline from '@/components/common/PageTagline';
import CareerToolsHeader from '@/components/resume/CareerToolsHeader';
import BreadcrumbNav from '@/components/common/BreadcrumbNav';
import SubNavigation from '@/components/common/SubNavigation';
import CallToAction from '@/components/common/CallToAction';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { FileText, Search, Briefcase, Palette, Bot } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

type CareerToolsStep = 'overview' | 'resume-builder' | 'cover-letter' | 'analyzer' | 'portfolio';
type ResumeBuilderStep = 'welcome' | 'questionnaire' | 'templates' | 'editor';

const ResumeBuilder = () => {
  const navigate = useNavigate();
  const [currentTool, setCurrentTool] = useState<CareerToolsStep>('overview');
  const [currentStep, setCurrentStep] = useState<ResumeBuilderStep>('welcome');
  const [selectedTemplate, setSelectedTemplate] = useState<string | null>(null);
  const [resumeData, setResumeData] = useState<any>(null);

  const careerToolsItems = [
    { id: 'overview', label: 'Overview', completed: false },
    { id: 'resume-builder', label: 'AI Resume Builder', completed: false },
    { id: 'cover-letter', label: 'Cover Letter Builder', completed: false },
    { id: 'analyzer', label: 'AI Resume Analyzer', completed: false },
    { id: 'portfolio', label: 'Portfolio Showcase', completed: false }
  ];

  const breadcrumbItems = [
    { label: 'Home', path: '/' },
    { label: 'Career Tools', current: true }
  ];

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

  const handleBackToTools = () => {
    setCurrentTool('overview');
    setCurrentStep('welcome');
  };

  const handleSuggestionApply = (suggestion: any) => {
    console.log('Applying suggestion:', suggestion);
    // TODO: Apply AI suggestion to resume data
  };

  // Resume Builder Sub-flows
  if (currentTool === 'resume-builder') {
    if (currentStep === 'questionnaire') {
      return (
        <div className="space-y-6">
          <PageTagline />
          <CareerToolsHeader />
          <BreadcrumbNav 
            items={[...breadcrumbItems, { label: 'AI Resume Builder', current: true }]}
            onStepBack={handleBackToTools}
          />
          <ResumeQuestionnaire onComplete={handleQuestionnaireComplete} />
        </div>
      );
    }

    if (currentStep === 'templates') {
      return (
        <div className="space-y-6">
          <PageTagline />
          <CareerToolsHeader />
          <BreadcrumbNav 
            items={[...breadcrumbItems, { label: 'AI Resume Builder', path: '' }, { label: 'Templates', current: true }]}
            onStepBack={() => setCurrentStep('questionnaire')}
          />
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
        <div className="space-y-6">
          <div className="grid lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2">
              <ResumeEditor
                initialData={resumeData}
                templateId={selectedTemplate || 'modern'}
                onSave={handleSave}
                onExport={handleExport}
              />
            </div>
            <div className="space-y-6">
              <MultiAgentResumeSystem
                resumeData={resumeData}
                onSuggestionApply={handleSuggestionApply}
              />
              <ResumeExporter
                resumeData={resumeData}
                onExport={handleExport}
              />
            </div>
          </div>
        </div>
      );
    }

    // Resume Builder Welcome
    return (
      <div className="space-y-6">
        <PageTagline />
        <CareerToolsHeader />
        <BreadcrumbNav 
          items={[...breadcrumbItems, { label: 'AI Resume Builder', current: true }]}
          onStepBack={handleBackToTools}
        />
        <ResumeBuilderWelcome onNext={handleNext} />
      </div>
    );
  }

  if (currentTool === 'analyzer') {
    return (
      <div className="space-y-6">
        <PageTagline />
        <CareerToolsHeader />
        <BreadcrumbNav 
          items={[...breadcrumbItems, { label: 'AI Resume Analyzer', current: true }]}
          onStepBack={handleBackToTools}
        />
        <MultiAgentResumeSystem
          resumeData={resumeData}
          onSuggestionApply={handleSuggestionApply}
        />
      </div>
    );
  }

  if (currentTool === 'portfolio') {
    return (
      <div className="space-y-6">
        <PageTagline />
        <CareerToolsHeader />
        <BreadcrumbNav 
          items={[...breadcrumbItems, { label: 'Portfolio Showcase', current: true }]}
          onStepBack={handleBackToTools}
        />
        <PortfolioShowcase />
      </div>
    );
  }

  if (currentTool === 'cover-letter') {
    return (
      <div className="space-y-6">
        <PageTagline />
        <CareerToolsHeader />
        <BreadcrumbNav 
          items={[...breadcrumbItems, { label: 'Cover Letter Builder', current: true }]}
          onStepBack={handleBackToTools}
        />
        <CoverLetterBuilder />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <PageTagline />
      <CareerToolsHeader />
      
      <BreadcrumbNav items={breadcrumbItems} showBackButton={false} />
      
      <SubNavigation 
        items={careerToolsItems}
        activeItem={currentTool}
        onItemSelect={(itemId) => setCurrentTool(itemId as CareerToolsStep)}
      />

      {/* Career Tools Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <Card className="p-6 hover:shadow-lg transition-all cursor-pointer group" onClick={() => setCurrentTool('resume-builder')}>
          <div className="text-center space-y-4">
            <div className="w-16 h-16 bg-blue-100 rounded-lg flex items-center justify-center mx-auto group-hover:bg-blue-200 transition-colors">
              <FileText className="w-8 h-8 text-blue-600" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900">AI Resume Builder</h3>
            <p className="text-gray-600">Create professional resumes with multi-agent AI assistance and expert templates</p>
            <Button className="w-full bg-blue-600 hover:bg-blue-700">
              Start Building Now
            </Button>
          </div>
        </Card>

        <Card className="p-6 hover:shadow-lg transition-all cursor-pointer group" onClick={() => setCurrentTool('cover-letter')}>
          <div className="text-center space-y-4">
            <div className="w-16 h-16 bg-green-100 rounded-lg flex items-center justify-center mx-auto group-hover:bg-green-200 transition-colors">
              <Briefcase className="w-8 h-8 text-green-600" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900">Cover Letter Builder</h3>
            <p className="text-gray-600">Craft compelling cover letters with AI assistance and PDF export</p>
            <Button variant="outline" className="w-full border-green-600 text-green-600 hover:bg-green-50">
              Create Cover Letter
            </Button>
          </div>
        </Card>

        <Card className="p-6 hover:shadow-lg transition-all cursor-pointer group" onClick={() => setCurrentTool('analyzer')}>
          <div className="text-center space-y-4">
            <div className="w-16 h-16 bg-purple-100 rounded-lg flex items-center justify-center mx-auto group-hover:bg-purple-200 transition-colors">
              <Bot className="w-8 h-8 text-purple-600" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900">AI Resume Analyzer</h3>
            <p className="text-gray-600">Get multi-agent AI analysis with concrete improvement suggestions</p>
            <Button variant="outline" className="w-full border-purple-600 text-purple-600 hover:bg-purple-50">
              Analyze Resume
            </Button>
          </div>
        </Card>

        <Card className="p-6 hover:shadow-lg transition-all cursor-pointer group" onClick={() => setCurrentTool('portfolio')}>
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

      {/* Call to Action */}
      <CallToAction
        title="Ready to Build Your Perfect Resume?"
        description="Use our AI-powered multi-agent system to create, analyze, and enhance your resume with expert guidance and downloadable formats."
        primaryAction={{
          label: "Start with AI Resume Builder",
          onClick: () => setCurrentTool('resume-builder')
        }}
        secondaryAction={{
          label: "Analyze Existing Resume",
          onClick: () => setCurrentTool('analyzer')
        }}
      />
    </div>
  );
};

export default ResumeBuilder;
