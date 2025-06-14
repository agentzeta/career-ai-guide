import React, { useState, useRef } from "react";
import Navigation from '@/components/Navigation';
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  FileText, 
  Upload, 
  Sparkles, 
  Download, 
  Edit3, 
  Plus,
  Eye,
  Save,
  Trash2,
  Copy,
  Palette,
  Zap,
  Mail,
  Briefcase
} from "lucide-react";
import ResumeTemplateSelector from '@/components/resume/ResumeTemplateSelector';
import ResumeQuestionnaire from '@/components/resume/ResumeQuestionnaire';
import ResumeEditor from '@/components/resume/ResumeEditor';
import CoverLetterBuilder from '@/components/resume/CoverLetterBuilder';
import PortfolioShowcase from '@/components/resume/PortfolioShowcase';

const ResumeBuilder = () => {
  const [currentStep, setCurrentStep] = useState('welcome'); // welcome, upload, templates, questionnaire, editor, preview, cover-letter, portfolio
  const [selectedTemplate, setSelectedTemplate] = useState<string | null>(null);
  const [resumeData, setResumeData] = useState(null);
  const [activeTab, setActiveTab] = useState<'resume' | 'cover-letter' | 'portfolio'>('resume');
  
  const [savedResumes, setSavedResumes] = useState([
    {
      id: 1,
      name: "Software Engineer Resume",
      template: "modern-minimal",
      lastModified: "2025-01-15",
      status: "published"
    },
    {
      id: 2,
      name: "Product Manager Resume", 
      template: "executive-classic",
      lastModified: "2025-01-10",
      status: "draft"
    }
  ]);
  const fileInputRef = useRef<HTMLInputElement>(null);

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

  const WelcomeStep = () => (
    <div className="min-h-screen bg-white flex items-center justify-center">
      <div className="text-center max-w-6xl mx-auto px-6">
        <div className="flex items-center justify-center mb-8">
          <div className="relative">
            <Sparkles className="w-16 h-16 text-blue-600 mr-4" />
            <div className="absolute -top-2 -right-2 w-6 h-6 bg-yellow-400 rounded-full flex items-center justify-center">
              <span className="text-xs font-bold text-gray-900">AI</span>
            </div>
          </div>
          <h1 className="text-6xl font-light text-gray-900">Career Documents</h1>
        </div>
        
        <p className="text-2xl text-gray-600 mb-16 leading-relaxed max-w-4xl mx-auto">
          Create professional resumes, compelling cover letters, and showcase your portfolio. 
          All powered by AI to help you stand out in your job search.
        </p>

        {/* Tab Navigation */}
        <div className="flex justify-center mb-12">
          <div className="flex bg-gray-100 rounded-lg p-1">
            <Button
              variant={activeTab === 'resume' ? 'default' : 'ghost'}
              onClick={() => setActiveTab('resume')}
              className="flex items-center gap-2"
            >
              <FileText className="w-4 h-4" />
              Resume Builder
            </Button>
            <Button
              variant={activeTab === 'cover-letter' ? 'default' : 'ghost'}
              onClick={() => setActiveTab('cover-letter')}
              className="flex items-center gap-2"
            >
              <Mail className="w-4 h-4" />
              Cover Letters
            </Button>
            <Button
              variant={activeTab === 'portfolio' ? 'default' : 'ghost'}
              onClick={() => setActiveTab('portfolio')}
              className="flex items-center gap-2"
            >
              <Briefcase className="w-4 h-4" />
              Portfolio
            </Button>
          </div>
        </div>

        {/* Content based on active tab */}
        {activeTab === 'resume' && (
          <>
            {/* Main Actions */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
              <Card className="group p-8 border-0 shadow-sm hover:shadow-lg transition-all duration-300 cursor-pointer hover:scale-105" 
                    onClick={() => setCurrentStep('upload')}>
                <Upload className="w-16 h-16 text-blue-600 mx-auto mb-6 group-hover:scale-110 transition-transform" />
                <h3 className="text-2xl font-light text-gray-900 mb-4">Upload & Enhance</h3>
                <p className="text-gray-600 leading-relaxed">
                  Have an existing resume? Upload it and let our AI enhance and optimize it for better results.
                </p>
                <div className="mt-4">
                  <Badge variant="secondary" className="bg-blue-50 text-blue-700">Instant Analysis</Badge>
                </div>
              </Card>

              <Card className="group p-8 border-0 shadow-sm hover:shadow-lg transition-all duration-300 cursor-pointer hover:scale-105"
                    onClick={() => setCurrentStep('templates')}>
                <Palette className="w-16 h-16 text-purple-600 mx-auto mb-6 group-hover:scale-110 transition-transform" />
                <h3 className="text-2xl font-light text-gray-900 mb-4">Choose Template</h3>
                <p className="text-gray-600 leading-relaxed">
                  Start with professionally designed templates. Pick a style that matches your industry and personality.
                </p>
                <div className="mt-4">
                  <Badge variant="secondary" className="bg-purple-50 text-purple-700">20+ Templates</Badge>
                </div>
              </Card>

              <Card className="group p-8 border-0 shadow-sm hover:shadow-lg transition-all duration-300 cursor-pointer hover:scale-105"
                    onClick={() => {
                      setSelectedTemplate('modern-minimal');
                      setCurrentStep('questionnaire');
                    }}>
                <Zap className="w-16 h-16 text-emerald-600 mx-auto mb-6 group-hover:scale-110 transition-transform" />
                <h3 className="text-2xl font-light text-gray-900 mb-4">AI Quick Build</h3>
                <p className="text-gray-600 leading-relaxed">
                  Answer a few questions and let our AI create a complete, tailored resume in minutes.
                </p>
                <div className="mt-4">
                  <Badge variant="secondary" className="bg-emerald-50 text-emerald-700">5 min setup</Badge>
                </div>
              </Card>
            </div>
          </>
        )}

        {activeTab === 'cover-letter' && (
          <div className="max-w-4xl mx-auto">
            <CoverLetterBuilder />
          </div>
        )}

        {activeTab === 'portfolio' && (
          <div className="max-w-6xl mx-auto">
            <PortfolioShowcase />
          </div>
        )}

        {/* Features Section for Resume tab */}
        {activeTab === 'resume' && (
          <div className="bg-gray-50 rounded-3xl p-12 border max-w-5xl mx-auto mt-16">
            <h3 className="text-2xl font-light text-gray-900 mb-8">Why Choose Our AI Resume Builder?</h3>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-left">
              <div className="text-center">
                <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center mx-auto mb-4">
                  <Sparkles className="w-6 h-6 text-blue-600" />
                </div>
                <h4 className="font-medium text-gray-900 mb-2">AI-Powered Content</h4>
                <p className="text-gray-600 text-sm">Smart suggestions for compelling content and industry-specific keywords</p>
              </div>
              <div className="text-center">
                <div className="w-12 h-12 bg-emerald-100 rounded-xl flex items-center justify-center mx-auto mb-4">
                  <Eye className="w-6 h-6 text-emerald-600" />
                </div>
                <h4 className="font-medium text-gray-900 mb-2">ATS-Optimized</h4>
                <p className="text-gray-600 text-sm">Ensures your resume passes through applicant tracking systems</p>
              </div>
              <div className="text-center">
                <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center mx-auto mb-4">
                  <Download className="w-6 h-6 text-purple-600" />
                </div>
                <h4 className="font-medium text-gray-900 mb-2">Multiple Formats</h4>
                <p className="text-gray-600 text-sm">Export in PDF, Word, or share directly with employers</p>
              </div>
              <div className="text-center">
                <div className="w-12 h-12 bg-yellow-100 rounded-xl flex items-center justify-center mx-auto mb-4">
                  <Zap className="w-6 h-6 text-yellow-600" />
                </div>
                <h4 className="font-medium text-gray-900 mb-2">Real-time Preview</h4>
                <p className="text-gray-600 text-sm">See changes instantly with our live preview editor</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );

  const UploadStep = () => (
    <div className="min-h-screen bg-white flex items-center justify-center">
      <div className="max-w-2xl mx-auto text-center px-6">
        <h2 className="text-4xl font-light text-gray-900 mb-8">Upload Your Resume</h2>
        <p className="text-xl text-gray-600 mb-12">We'll analyze and enhance your existing resume with AI-powered improvements</p>
        
        <Card className="p-16 border-2 border-dashed border-gray-300 hover:border-blue-400 transition-colors mb-8">
          <FileText className="w-20 h-20 text-gray-400 mx-auto mb-8" />
          <h3 className="text-2xl font-light text-gray-900 mb-4">Drop your resume here</h3>
          <p className="text-gray-600 mb-8">Supports PDF, DOC, DOCX files up to 10MB</p>
          
          <input
            ref={fileInputRef}
            type="file"
            accept=".pdf,.doc,.docx"
            className="hidden"
          />
          
          <Button 
            onClick={() => fileInputRef.current?.click()}
            className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 text-lg"
          >
            <Upload className="w-5 h-5 mr-2" />
            Choose File
          </Button>
        </Card>

        <div className="flex justify-center gap-4">
          <Button variant="outline" onClick={() => setCurrentStep('welcome')}>
            Back
          </Button>
          <Button onClick={() => setCurrentStep('templates')}>
            Skip Upload
          </Button>
        </div>
      </div>
    </div>
  );

  const renderCurrentStep = () => {
    switch (currentStep) {
      case 'welcome': 
        return <WelcomeStep />;
      case 'upload': 
        return <UploadStep />;
      case 'templates': 
        return (
          <div className="min-h-screen bg-white py-12">
            <div className="max-w-7xl mx-auto px-6">
              <ResumeTemplateSelector 
                onTemplateSelect={handleTemplateSelect}
                selectedTemplate={selectedTemplate}
              />
              <div className="text-center mt-8">
                <Button variant="outline" onClick={() => setCurrentStep('welcome')} className="mr-4">
                  Back
                </Button>
                <Button 
                  onClick={() => setCurrentStep('questionnaire')}
                  disabled={!selectedTemplate}
                  className="bg-blue-600 hover:bg-blue-700 text-white"
                >
                  Continue with Template
                </Button>
              </div>
            </div>
          </div>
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
        return <WelcomeStep />;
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
