import React, { useState } from 'react';
import ResumeBuilderWelcome from '@/components/resume/ResumeBuilderWelcome';
import ResumeBuilderTemplates from '@/components/resume/ResumeBuilderTemplates';
import ResumeEditor from '@/components/resume/ResumeEditor';
import CoverLetterBuilder from '@/components/resume/CoverLetterBuilder';
import AIResumeAnalyzer from '@/components/resume/AIResumeAnalyzer';
import PortfolioShowcase from '@/components/resume/PortfolioShowcase';
import PageTagline from '@/components/common/PageTagline';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { 
  FileText, 
  Mail, 
  Scan, 
  Briefcase, 
  Download,
  Star,
  Zap,
  Target
} from 'lucide-react';

type Step = 'welcome' | 'templates' | 'editor' | 'tools';

const ResumeBuilder = () => {
  const [currentStep, setCurrentStep] = useState<Step>('welcome');
  const [selectedTemplate, setSelectedTemplate] = useState<string | null>(null);
  const [selectedTool, setSelectedTool] = useState<string | null>(null);

  const handleNext = () => {
    if (currentStep === 'welcome') {
      setCurrentStep('templates');
    } else if (currentStep === 'templates' && selectedTemplate) {
      setCurrentStep('editor');
    }
  };

  const handleTemplateSelect = (templateId: string) => {
    setSelectedTemplate(templateId);
  };

  const handleToolSelect = (tool: string) => {
    setSelectedTool(tool);
    setCurrentStep('tools');
  };

  const handleSave = (data: any) => {
    console.log('Saving resume data:', data);
  };

  const handleExport = (format: string) => {
    console.log('Exporting resume as:', format);
  };

  const resumeTools = [
    {
      id: 'resume-builder',
      title: 'Resume Builder',
      description: 'Create professional resumes with AI-powered templates and content suggestions',
      icon: FileText,
      features: ['ATS-Optimized Templates', 'AI Content Suggestions', 'Real-time Preview', 'Multiple Formats'],
      color: 'from-blue-500 to-purple-600',
      badge: 'Most Popular'
    },
    {
      id: 'cover-letter',
      title: 'Cover Letter Builder',
      description: 'Generate compelling cover letters tailored to specific job applications',
      icon: Mail,
      features: ['Job-Specific Content', 'AI Writing Assistant', 'Professional Templates', 'Quick Generation'],
      color: 'from-green-500 to-blue-500',
      badge: 'AI-Powered'
    },
    {
      id: 'resume-analyzer',
      title: 'Resume Analyzer',
      description: 'Get detailed feedback and optimization suggestions for your existing resume',
      icon: Scan,
      features: ['ATS Compatibility Check', 'Content Analysis', 'Improvement Suggestions', 'Score Rating'],
      color: 'from-orange-500 to-red-500',
      badge: 'Free Analysis'
    },
    {
      id: 'portfolio',
      title: 'Portfolio Showcase',
      description: 'Create a digital portfolio to complement your resume with project highlights',
      icon: Briefcase,
      features: ['Project Gallery', 'Skills Showcase', 'Achievement Timeline', 'Social Integration'],
      color: 'from-purple-500 to-pink-500',
      badge: 'Coming Soon'
    }
  ];

  if (currentStep === 'editor' && selectedTemplate) {
    return (
      <ResumeEditor
        templateId={selectedTemplate}
        onSave={handleSave}
        onExport={handleExport}
      />
    );
  }

  if (currentStep === 'templates') {
    return (
      <div className="space-y-6">
        <PageTagline />
        <ResumeBuilderTemplates
          selectedTemplate={selectedTemplate}
          onTemplateSelect={handleTemplateSelect}
          onBack={() => setCurrentStep('welcome')}
          onContinue={handleNext}
        />
      </div>
    );
  }

  if (currentStep === 'tools' && selectedTool) {
    return (
      <div className="space-y-6">
        <PageTagline />
        <div className="flex items-center justify-between mb-6">
          <Button 
            variant="outline" 
            onClick={() => {
              setCurrentStep('welcome');
              setSelectedTool(null);
            }}
          >
            ← Back to Tools
          </Button>
        </div>
        
        {selectedTool === 'cover-letter' && <CoverLetterBuilder />}
        {selectedTool === 'resume-analyzer' && <AIResumeAnalyzer resumeData={{}} />}
        {selectedTool === 'portfolio' && <PortfolioShowcase />}
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <PageTagline />
      
      {/* Header Section */}
      <div className="text-center space-y-4">
        <h1 className="text-4xl font-light text-gray-900">Resume & Career Tools</h1>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
          Build, analyze, and optimize your professional documents with AI-powered tools designed to get you hired.
        </p>
      </div>

      {/* Main Tools Grid */}
      <div className="grid md:grid-cols-2 gap-8">
        {resumeTools.map((tool) => {
          const Icon = tool.icon;
          return (
            <Card key={tool.id} className="p-8 border-2 border-gray-200 hover:border-blue-300 transition-all cursor-pointer group relative overflow-hidden">
              {tool.badge && (
                <div className="absolute top-4 right-4">
                  <Badge className="bg-gradient-to-r from-blue-500 to-purple-500 text-white">
                    {tool.badge === 'Most Popular' && <Star className="w-3 h-3 mr-1" />}
                    {tool.badge === 'AI-Powered' && <Zap className="w-3 h-3 mr-1" />}
                    {tool.badge === 'Free Analysis' && <Target className="w-3 h-3 mr-1" />}
                    {tool.badge}
                  </Badge>
                </div>
              )}
              
              <div className="space-y-6">
                <div className="flex items-center space-x-4">
                  <div className={`w-16 h-16 rounded-2xl bg-gradient-to-r ${tool.color} flex items-center justify-center group-hover:scale-110 transition-transform`}>
                    <Icon className="w-8 h-8 text-white" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-2xl font-semibold text-gray-900">{tool.title}</h3>
                    <p className="text-gray-600">{tool.description}</p>
                  </div>
                </div>
                
                <div className="grid grid-cols-2 gap-3">
                  {tool.features.map((feature, index) => (
                    <div key={index} className="flex items-center space-x-2">
                      <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                      <span className="text-sm text-gray-600">{feature}</span>
                    </div>
                  ))}
                </div>
                
                <Button 
                  onClick={() => {
                    if (tool.id === 'resume-builder') {
                      handleNext();
                    } else {
                      handleToolSelect(tool.id);
                    }
                  }}
                  disabled={tool.badge === 'Coming Soon'}
                  className="w-full bg-gray-900 hover:bg-gray-800 text-white py-3 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {tool.badge === 'Coming Soon' ? (
                    'Coming Soon'
                  ) : (
                    <>
                      {tool.id === 'resume-builder' && <FileText className="w-4 h-4 mr-2" />}
                      {tool.id === 'cover-letter' && <Mail className="w-4 h-4 mr-2" />}
                      {tool.id === 'resume-analyzer' && <Scan className="w-4 h-4 mr-2" />}
                      {tool.id === 'portfolio' && <Briefcase className="w-4 h-4 mr-2" />}
                      Start {tool.title}
                    </>
                  )}
                </Button>
              </div>
            </Card>
          );
        })}
      </div>

      {/* Quick Stats */}
      <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-2xl p-8 border border-blue-200">
        <div className="text-center mb-8">
          <h2 className="text-2xl font-semibold text-gray-900 mb-2">Why Choose Our Tools?</h2>
          <p className="text-gray-600">Trusted by thousands of job seekers worldwide</p>
        </div>
        
        <div className="grid md:grid-cols-4 gap-6">
          {[
            { label: 'Resumes Created', value: '50,000+', icon: FileText },
            { label: 'ATS Pass Rate', value: '95%', icon: Target },
            { label: 'Interview Rate', value: '85%', icon: Star },
            { label: 'Templates Available', value: '12+', icon: Download }
          ].map((stat, index) => {
            const Icon = stat.icon;
            return (
              <div key={index} className="text-center">
                <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-3">
                  <Icon className="w-6 h-6 text-blue-600" />
                </div>
                <div className="text-2xl font-bold text-gray-900 mb-1">{stat.value}</div>
                <div className="text-sm text-gray-600">{stat.label}</div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Getting Started Section */}
      <ResumeBuilderWelcome onNext={handleNext} />
    </div>
  );
};

export default ResumeBuilder;
