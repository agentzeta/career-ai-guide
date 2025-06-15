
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
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { 
  FileText, 
  Mail, 
  Scan, 
  Briefcase, 
  Download,
  Star,
  Zap,
  Target,
  Save,
  BookOpen,
  Award,
  Trophy,
  Github,
  Globe,
  ExternalLink
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';

type Step = 'welcome' | 'templates' | 'editor' | 'tools';

const ResumeBuilder = () => {
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState<Step>('welcome');
  const [selectedTemplate, setSelectedTemplate] = useState<string | null>(null);
  const [selectedTool, setSelectedTool] = useState<string | null>(null);
  const [miscellaneousData, setMiscellaneousData] = useState({
    certifications: '',
    contestsChallenges: '',
    githubLink: '',
    awardsRecognitions: '',
    mediumLink: '',
    substackLink: '',
    linkedinProfile: '',
    portfolio: ''
  });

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
    // Save to career notebook
  };

  const handleSaveToNotebook = (type: 'resume' | 'cover-letter' | 'portfolio') => {
    console.log(`Saving ${type} to career notebook`);
    // Implementation to save to career notebook
  };

  const handleExport = (format: string) => {
    console.log('Exporting resume as:', format);
  };

  const handleMiscellaneousChange = (field: string, value: string) => {
    setMiscellaneousData(prev => ({ ...prev, [field]: value }));
  };

  const resumeTools = [
    {
      id: 'resume-builder',
      title: 'Resume Builder',
      description: 'Create professional resumes with AI-powered templates and content suggestions',
      icon: FileText,
      features: ['ATS-Optimized Templates', 'AI Content Suggestions', 'Real-time Preview', 'Multiple Formats'],
      color: 'from-cyan-300 to-teal-300',
      badge: 'Most Popular',
      badgeColor: 'bg-cyan-200 text-cyan-700'
    },
    {
      id: 'cover-letter',
      title: 'Cover Letter Builder',
      description: 'Generate compelling cover letters tailored to specific job applications',
      icon: Mail,
      features: ['Job-Specific Content', 'AI Writing Assistant', 'Professional Templates', 'Quick Generation'],
      color: 'from-teal-300 to-cyan-300',
      badge: 'AI-Powered',
      badgeColor: 'bg-teal-200 text-teal-700'
    },
    {
      id: 'resume-analyzer',
      title: 'Resume Analyzer',
      description: 'Get detailed feedback and optimization suggestions for your existing resume',
      icon: Scan,
      features: ['ATS Compatibility Check', 'Content Analysis', 'Improvement Suggestions', 'Score Rating'],
      color: 'from-cyan-200 to-teal-200',
      badge: 'Free Analysis',
      badgeColor: 'bg-cyan-100 text-cyan-700'
    },
    {
      id: 'portfolio',
      title: 'Portfolio Showcase',
      description: 'Create a digital portfolio to complement your resume with project highlights',
      icon: Briefcase,
      features: ['Project Gallery', 'Skills Showcase', 'Achievement Timeline', 'Social Integration'],
      color: 'from-teal-200 to-cyan-200',
      badge: 'Coming Soon',
      badgeColor: 'bg-teal-100 text-teal-700'
    }
  ];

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
    // Save to career notebook
  };

  const handleSaveToNotebook = (type: 'resume' | 'cover-letter' | 'portfolio') => {
    console.log(`Saving ${type} to career notebook`);
    // Implementation to save to career notebook
  };

  const handleExport = (format: string) => {
    console.log('Exporting resume as:', format);
  };

  const handleMiscellaneousChange = (field: string, value: string) => {
    setMiscellaneousData(prev => ({ ...prev, [field]: value }));
  };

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
            className="border-cyan-300 text-cyan-600 hover:bg-gradient-to-r hover:from-cyan-50 hover:to-teal-50 hover:text-teal-700"
          >
            ← Back to Tools
          </Button>
          
          <Button
            onClick={() => handleSaveToNotebook(selectedTool as 'resume' | 'cover-letter' | 'portfolio')}
            className="bg-gradient-to-r from-cyan-500 to-teal-500 hover:from-cyan-600 hover:to-teal-600 text-white"
          >
            <Save className="w-4 h-4 mr-2" />
            Save to Career Notebook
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
            <Card key={tool.id} className="p-8 border-2 border-gray-200 hover:border-cyan-300 transition-all cursor-pointer group relative overflow-hidden">
              {tool.badge && (
                <div className="absolute top-4 right-4">
                  <Badge className={tool.badgeColor}>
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
                      <div className="w-2 h-2 bg-cyan-500 rounded-full"></div>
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
                  className="w-full bg-gradient-to-r from-cyan-500 to-teal-500 hover:from-cyan-600 hover:to-teal-600 text-white py-3 disabled:opacity-50 disabled:cursor-not-allowed"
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

      {/* Miscellaneous Section */}
      <Card className="p-8 border border-gray-200 shadow-sm">
        <div className="space-y-6">
          <div className="text-center">
            <h2 className="text-2xl font-semibold text-gray-900 mb-2">Miscellaneous Information</h2>
            <p className="text-gray-600">Add additional details to enhance your professional profile</p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <div>
                <Label htmlFor="certifications" className="text-sm font-medium text-gray-700">
                  Certifications
                </Label>
                <Textarea
                  id="certifications"
                  placeholder="AWS Solutions Architect, Google Cloud Professional..."
                  value={miscellaneousData.certifications}
                  onChange={(e) => handleMiscellaneousChange('certifications', e.target.value)}
                  className="mt-1"
                />
              </div>
              
              <div>
                <Label htmlFor="contests" className="text-sm font-medium text-gray-700">
                  Contests & Challenges
                </Label>
                <Textarea
                  id="contests"
                  placeholder="Kaggle competitions, hackathons, coding challenges..."
                  value={miscellaneousData.contestsChallenges}
                  onChange={(e) => handleMiscellaneousChange('contestsChallenges', e.target.value)}
                  className="mt-1"
                />
              </div>
              
              <div>
                <Label htmlFor="awards" className="text-sm font-medium text-gray-700">
                  Awards & Recognitions
                </Label>
                <Textarea
                  id="awards"
                  placeholder="Employee of the month, academic honors..."
                  value={miscellaneousData.awardsRecognitions}
                  onChange={(e) => handleMiscellaneousChange('awardsRecognitions', e.target.value)}
                  className="mt-1"
                />
              </div>
            </div>
            
            <div className="space-y-4">
              <div>
                <Label htmlFor="github" className="text-sm font-medium text-gray-700">
                  GitHub Profile
                </Label>
                <Input
                  id="github"
                  placeholder="https://github.com/username"
                  value={miscellaneousData.githubLink}
                  onChange={(e) => handleMiscellaneousChange('githubLink', e.target.value)}
                  className="mt-1"
                />
              </div>
              
              <div>
                <Label htmlFor="medium" className="text-sm font-medium text-gray-700">
                  Medium Profile
                </Label>
                <Input
                  id="medium"
                  placeholder="https://medium.com/@username"
                  value={miscellaneousData.mediumLink}
                  onChange={(e) => handleMiscellaneousChange('mediumLink', e.target.value)}
                  className="mt-1"
                />
              </div>
              
              <div>
                <Label htmlFor="substack" className="text-sm font-medium text-gray-700">
                  Substack Profile
                </Label>
                <Input
                  id="substack"
                  placeholder="https://username.substack.com"
                  value={miscellaneousData.substackLink}
                  onChange={(e) => handleMiscellaneousChange('substackLink', e.target.value)}
                  className="mt-1"
                />
              </div>
              
              <div>
                <Label htmlFor="portfolio" className="text-sm font-medium text-gray-700">
                  Portfolio Website
                </Label>
                <Input
                  id="portfolio"
                  placeholder="https://yourportfolio.com"
                  value={miscellaneousData.portfolio}
                  onChange={(e) => handleMiscellaneousChange('portfolio', e.target.value)}
                  className="mt-1"
                />
              </div>
            </div>
          </div>
          
          <div className="text-center">
            <Button
              onClick={() => handleSaveToNotebook('resume')}
              className="bg-gradient-to-r from-cyan-500 to-teal-500 hover:from-cyan-600 hover:to-teal-600 text-white px-8 py-3"
            >
              <Save className="w-4 h-4 mr-2" />
              Add to Resume Draft
            </Button>
          </div>
        </div>
      </Card>

      {/* Quick Stats */}
      <div className="bg-gradient-to-r from-cyan-50 to-teal-50 rounded-2xl p-8 border border-cyan-200">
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
                <div className="w-12 h-12 bg-cyan-100 rounded-full flex items-center justify-center mx-auto mb-3">
                  <Icon className="w-6 h-6 text-cyan-600" />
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

      {/* Career Notebook Link */}
      <Card className="p-6 bg-gradient-to-r from-cyan-50 to-teal-50 border-cyan-200">
        <div className="text-center space-y-4">
          <BookOpen className="w-12 h-12 text-cyan-600 mx-auto" />
          <h3 className="text-xl font-semibold text-gray-900">My Career Notebook</h3>
          <p className="text-gray-600 max-w-md mx-auto">
            Access all your saved resumes, cover letters, and career documents in one place
          </p>
          <Button
            onClick={() => navigate('/career-notebook')}
            className="bg-gradient-to-r from-cyan-500 to-teal-500 hover:from-cyan-600 hover:to-teal-600 text-white"
          >
            <ExternalLink className="w-4 h-4 mr-2" />
            Open Career Notebook
          </Button>
        </div>
      </Card>
    </div>
  );
};

export default ResumeBuilder;
