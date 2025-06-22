
import React, { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { FileText, Download, Eye, Wand2, Brain, Sparkles, Target, Upload } from 'lucide-react';
import PersonalInfoSection from '@/components/resume/PersonalInfoSection';
import ExperienceSection from '@/components/resume/ExperienceSection';
import EducationSection from '@/components/resume/EducationSection';
import SkillsSection from '@/components/resume/SkillsSection';
import ProjectsSection from '@/components/resume/ProjectsSection';
import CertificationsSection from '@/components/resume/CertificationsSection';
import CoverLetterBuilder from '@/components/resume/CoverLetterBuilder';
import ResumePreview from '@/components/resume/ResumePreview';
import ResumeTemplates from '@/components/resume/ResumeTemplates';
import AskAIHelp from '@/components/common/AskAIHelp';
import BreadcrumbNav from '@/components/common/BreadcrumbNav';
import CallToAction from '@/components/common/CallToAction';
import MultiAgentResumeSystem from '@/components/resume/MultiAgentResumeSystem';
import ResumeExporter from '@/components/resume/ResumeExporter';
import YourTalentLogo from '@/components/common/YourTalentLogo';

const ResumeBuilder = () => {
  const [activeTab, setActiveTab] = useState('personal');
  const [activeAITool, setActiveAITool] = useState('builder');
  const [resumeData, setResumeData] = useState({
    personalInfo: {
      firstName: '',
      lastName: '',
      email: '',
      phone: '',
      location: '',
      linkedin: '',
      website: '',
      discord: '',
      telegram: '',
      medium: '',
      substack: '',
      notion: ''
    },
    experience: [],
    education: [],
    skills: [],
    projects: [],
    certifications: [],
    summary: '',
    achievements: []
  });

  const breadcrumbItems = [
    { label: 'Home', path: '/dashboard' },
    { label: 'Career Tools', path: '/career-tools' },
    { label: 'Resume Builder', current: true }
  ];

  const updateResumeData = (section: string, data: any) => {
    setResumeData(prev => ({
      ...prev,
      [section]: data
    }));
  };

  const handleSuggestionApply = (suggestion: any) => {
    console.log('Applying suggestion:', suggestion);
  };

  const handleExport = (format: string) => {
    console.log('Exporting resume as:', format);
  };

  const tabs = [
    { id: 'personal', label: 'Personal Info' },
    { id: 'experience', label: 'Experience' },
    { id: 'education', label: 'Education' },
    { id: 'skills', label: 'Skills' },
    { id: 'projects', label: 'Projects' },
    { id: 'achievements', label: 'Achievements' },
    { id: 'certifications', label: 'Certifications' },
    { id: 'preferences', label: 'Preferences' },
    { id: 'additional', label: 'Additional Info' },
    { id: 'preview', label: 'Preview' }
  ];

  const aiTools = [
    {
      id: 'builder',
      title: 'Resume Builder',
      description: 'Build your resume with AI assistance',
      icon: FileText,
      color: 'bg-blue-100 text-blue-600'
    },
    {
      id: 'analyzer',
      title: 'Resume Analyzer',
      description: 'Analyze and score your resume',
      icon: Brain,
      color: 'bg-purple-100 text-purple-600'
    },
    {
      id: 'enhancer',
      title: 'Resume Enhancer',
      description: 'AI-powered resume improvements',
      icon: Sparkles,
      color: 'bg-green-100 text-green-600'
    },
    {
      id: 'templates',
      title: 'Resume Templates',
      description: 'Professional resume templates',
      icon: Eye,
      color: 'bg-orange-100 text-orange-600'
    },
    {
      id: 'reverse',
      title: 'Reverse Engineer Resume',
      description: 'AI-generated resume for target roles',
      icon: Target,
      color: 'bg-red-100 text-red-600'
    }
  ];

  return (
    <div className="space-y-8">
      <BreadcrumbNav items={breadcrumbItems} showBackButton={false} />
      
      {/* Beautiful Header */}
      <div className="relative overflow-hidden bg-gradient-to-br from-slate-50 via-white to-blue-50/40 rounded-2xl p-8 shadow-xl border border-slate-100/50">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-50/20 via-purple-50/20 to-cyan-50/20"></div>
        
        <div className="relative text-center space-y-6">
          <div className="flex justify-center items-center mb-4">
            <div className="relative p-3 bg-gradient-to-r from-blue-600 to-purple-700 rounded-xl shadow-lg">
              <FileText className="text-white text-3xl" />
              <div className="absolute -top-1 -right-1 w-3 h-3 bg-gradient-to-r from-blue-400 to-purple-400 rounded-full animate-pulse"></div>
            </div>
          </div>
          
          <h1 className="text-4xl font-bold bg-gradient-to-r from-slate-800 via-blue-700 to-purple-800 bg-clip-text text-transparent leading-tight tracking-tight">
            Resume Builder
          </h1>
          
          <p className="text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed">
            Create professional resumes that stand out with our <span className="bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent font-semibold">AI-powered builder</span>
          </p>

          <div className="flex justify-center">
            <div className="bg-gradient-to-r from-purple-100 to-blue-100 px-4 py-2 rounded-full border border-purple-200">
              <span className="text-sm font-medium text-purple-700 flex items-center">
                <Sparkles className="w-4 h-4 mr-2" />
                Powered by AI
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* AI Tools Navigation */}
      <Card className="p-6">
        <h2 className="text-xl font-semibold mb-4 flex items-center">
          <Sparkles className="w-5 h-5 mr-2 text-purple-600" />
          AI-Powered Resume Tools
        </h2>
        <div className="flex flex-wrap gap-3 mb-6">
          {aiTools.map((tool) => {
            const Icon = tool.icon;
            return (
              <Button
                key={tool.id}
                variant={activeAITool === tool.id ? 'default' : 'outline'}
                size="sm"
                onClick={() => setActiveAITool(tool.id)}
                className="flex items-center gap-2"
              >
                <Icon className="w-4 h-4" />
                {tool.title}
              </Button>
            );
          })}
        </div>

        {activeAITool === 'reverse' && (
          <Card className="p-6 bg-gradient-to-r from-red-50 to-pink-50 border-red-200">
            <h3 className="text-lg font-semibold mb-4 flex items-center text-red-700">
              <Target className="w-5 h-5 mr-2" />
              Reverse Engineer Resume for Target Role
            </h3>
            <div className="grid md:grid-cols-3 gap-4 mb-4">
              <div>
                <label className="text-sm font-medium text-gray-700">Desired Role</label>
                <input 
                  type="text" 
                  placeholder="e.g., CTO at Anthropic"
                  className="w-full mt-1 px-3 py-2 border border-gray-300 rounded-md"
                />
              </div>
              <div>
                <label className="text-sm font-medium text-gray-700">Company</label>
                <input 
                  type="text" 
                  placeholder="e.g., Anthropic"
                  className="w-full mt-1 px-3 py-2 border border-gray-300 rounded-md"
                />
              </div>
              <div>
                <label className="text-sm font-medium text-gray-700">Industry</label>
                <input 
                  type="text" 
                  placeholder="e.g., AI/Machine Learning"
                  className="w-full mt-1 px-3 py-2 border border-gray-300 rounded-md"
                />
              </div>
            </div>
            <Button className="bg-gradient-to-r from-red-600 to-pink-600 hover:from-red-700 hover:to-pink-700">
              <Target className="w-4 h-4 mr-2" />
              Generate Ideal Resume
            </Button>
          </Card>
        )}

        {activeAITool === 'analyzer' && (
          <Card className="p-6 bg-gradient-to-r from-purple-50 to-blue-50 border-purple-200">
            <h3 className="text-lg font-semibold mb-4 flex items-center text-purple-700">
              <Upload className="w-5 h-5 mr-2" />
              Upload Resume for Analysis
            </h3>
            <div className="border-2 border-dashed border-purple-300 rounded-lg p-8 text-center">
              <Upload className="w-12 h-12 text-purple-400 mx-auto mb-4" />
              <p className="text-gray-600 mb-4">Drop your resume here or click to upload</p>
              <Button variant="outline" className="border-purple-300 text-purple-600">
                Choose File
              </Button>
            </div>
          </Card>
        )}
      </Card>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Resume Builder Form */}
        <div className="lg:col-span-2">
          <Card className="p-6">
            {/* Enhanced Sub-navigation */}
            <div className="mb-6 p-4 bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg border border-blue-200">
              <div className="flex flex-wrap gap-2">
                {tabs.map((tab) => (
                  <Button
                    key={tab.id}
                    variant={activeTab === tab.id ? "default" : "outline"}
                    size="sm"
                    onClick={() => setActiveTab(tab.id)}
                    className={`${
                      activeTab === tab.id 
                        ? "bg-blue-600 text-white" 
                        : "border-blue-200 text-blue-700 hover:bg-blue-50"
                    }`}
                  >
                    {tab.label}
                  </Button>
                ))}
              </div>
            </div>

            <Tabs value={activeTab} onValueChange={setActiveTab}>
              <TabsContent value="personal">
                <PersonalInfoSection 
                  data={resumeData.personalInfo}
                  onUpdate={(data) => updateResumeData('personalInfo', data)}
                />
              </TabsContent>

              <TabsContent value="experience">
                <ExperienceSection 
                  experience={resumeData.experience}
                  onUpdate={(data) => updateResumeData('experience', data)}
                />
              </TabsContent>

              <TabsContent value="education">
                <EducationSection 
                  education={resumeData.education}
                  onUpdate={(data) => updateResumeData('education', data)}
                />
              </TabsContent>

              <TabsContent value="skills">
                <SkillsSection 
                  skills={resumeData.skills}
                  onUpdate={(data) => updateResumeData('skills', data)}
                />
              </TabsContent>

              <TabsContent value="projects">
                <ProjectsSection 
                  projects={resumeData.projects}
                  onUpdate={(data) => updateResumeData('projects', data)}
                />
              </TabsContent>

              <TabsContent value="certifications">
                <CertificationsSection 
                  certifications={resumeData.certifications}
                  onUpdate={(data) => updateResumeData('certifications', data)}
                />
              </TabsContent>

              <TabsContent value="preview">
                <ResumePreview 
                  data={resumeData} 
                  templateId="modern"
                />
              </TabsContent>
            </Tabs>

            <div className="flex justify-between mt-6">
              <Button 
                variant="outline" 
                onClick={() => {
                  const currentIndex = tabs.findIndex(tab => tab.id === activeTab);
                  if (currentIndex > 0) {
                    setActiveTab(tabs[currentIndex - 1].id);
                  }
                }}
                disabled={activeTab === 'personal'}
              >
                Previous
              </Button>
              
              <Button 
                onClick={() => {
                  const currentIndex = tabs.findIndex(tab => tab.id === activeTab);
                  if (currentIndex < tabs.length - 1) {
                    setActiveTab(tabs[currentIndex + 1].id);
                  }
                }}
                disabled={activeTab === 'preview'}
              >
                Next
              </Button>
            </div>
          </Card>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Templates with Visual Display */}
          <Card className="p-6">
            <h3 className="text-lg font-semibold mb-4">Resume Templates</h3>
            <div className="space-y-4">
              {['Modern', 'Classic', 'Creative', 'Minimal'].map((template) => (
                <div key={template} className="border rounded-lg p-3 hover:shadow-md transition-shadow">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div className="w-12 h-16 bg-gradient-to-b from-gray-100 to-gray-200 rounded border-2 border-gray-300 flex items-center justify-center">
                        <FileText className="w-4 h-4 text-gray-500" />
                      </div>
                      <div>
                        <h4 className="font-medium text-sm">{template}</h4>
                        <p className="text-xs text-gray-600">Professional layout</p>
                      </div>
                    </div>
                    <Button size="sm" variant="outline">
                      Use
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </Card>
          
          {/* Export Options */}
          <ResumeExporter 
            resumeData={resumeData}
            onExport={handleExport}
          />
          
          {/* Quick Actions with Career Notebook Integration */}
          <Card className="p-6">
            <h3 className="text-lg font-semibold mb-4">Quick Actions</h3>
            <div className="space-y-3">
              <Button variant="outline" className="w-full">
                <Eye className="w-4 h-4 mr-2" />
                Preview Resume
              </Button>
              <Button variant="outline" className="w-full">
                <Download className="w-4 h-4 mr-2" />
                Save to Career Notebook
              </Button>
              <Button variant="outline" className="w-full">
                <Wand2 className="w-4 h-4 mr-2" />
                AI Optimize
              </Button>
            </div>
          </Card>

          {/* Cover Letter */}
          <CoverLetterBuilder />
        </div>
      </div>

      {/* Multi-Agent Resume System */}
      <MultiAgentResumeSystem 
        resumeData={resumeData} 
        onSuggestionApply={handleSuggestionApply}
      />

      <AskAIHelp />

      <CallToAction
        title="Ready to Land Your Dream Job?"
        description="Your professional resume is ready! Take the next step and start applying to opportunities that match your skills."
        primaryAction={{
          label: "Browse Jobs",
          onClick: () => console.log('Browse jobs')
        }}
        secondaryAction={{
          label: "Practice Interview",
          onClick: () => console.log('Practice interview')
        }}
      />
    </div>
  );
};

export default ResumeBuilder;
