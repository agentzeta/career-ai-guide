
import React, { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { FileText, Download, Eye, Wand2 } from 'lucide-react';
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

const ResumeBuilder = () => {
  const [activeTab, setActiveTab] = useState('personal');
  const [resumeData, setResumeData] = useState({
    personalInfo: {
      firstName: '',
      lastName: '',
      email: '',
      phone: '',
      location: '',
      linkedin: '',
      website: ''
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
    // Implement suggestion application logic here
  };

  const handleExport = (format: string) => {
    console.log('Exporting resume as:', format);
    // Implement export logic here
  };

  const tabs = [
    { id: 'personal', label: 'Personal Info' },
    { id: 'experience', label: 'Experience' },
    { id: 'education', label: 'Education' },
    { id: 'skills', label: 'Skills' },
    { id: 'projects', label: 'Projects' },
    { id: 'certifications', label: 'Certifications' },
    { id: 'preview', label: 'Preview' }
  ];

  return (
    <div className="space-y-8">
      <BreadcrumbNav items={breadcrumbItems} showBackButton={false} />
      
      <div className="text-center space-y-4">
        <h1 className="text-4xl font-bold text-gray-900">Resume Builder</h1>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
          Create a professional resume that stands out with our AI-powered builder
        </p>
      </div>

      {/* Multi-Agent Resume System */}
      <MultiAgentResumeSystem 
        resumeData={resumeData} 
        onSuggestionApply={handleSuggestionApply}
      />

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Resume Builder Form */}
        <div className="lg:col-span-2">
          <Card className="p-6">
            <Tabs value={activeTab} onValueChange={setActiveTab}>
              <TabsList className="grid grid-cols-4 lg:grid-cols-7 mb-6">
                {tabs.map((tab) => (
                  <TabsTrigger 
                    key={tab.id} 
                    value={tab.id}
                    className="text-xs lg:text-sm"
                  >
                    {tab.label}
                  </TabsTrigger>
                ))}
              </TabsList>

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
          {/* Templates */}
          <ResumeTemplates />
          
          {/* Export Options */}
          <ResumeExporter 
            resumeData={resumeData}
            onExport={handleExport}
          />
          
          {/* Quick Actions */}
          <Card className="p-6">
            <h3 className="text-lg font-semibold mb-4">Quick Actions</h3>
            <div className="space-y-3">
              <Button variant="outline" className="w-full">
                <Eye className="w-4 h-4 mr-2" />
                Preview Resume
              </Button>
              <Button variant="outline" className="w-full">
                <Download className="w-4 h-4 mr-2" />
                Download PDF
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
