import React, { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import PersonalInfoSection from './PersonalInfoSection';
import EducationSection from './EducationSection';
import SkillsSection from './SkillsSection';
import ExperienceSection from './ExperienceSection';
import ProjectsSection from './ProjectsSection';
import FileUploadSection from './FileUploadSection';
import PreferencesSection from './PreferencesSection';
import { ChevronLeft, ChevronRight, Send, Sparkles } from 'lucide-react';

const InternshipForm = () => {
  const [activeTab, setActiveTab] = useState('personal');
  const [uploadingResume, setUploadingResume] = useState(false);
  const [uploadingProjects, setUploadingProjects] = useState(false);
  
  const [formData, setFormData] = useState({
    // Personal Info
    fullName: '',
    email: '',
    phone: '',
    currentLocation: '',
    country: '',
    linkedin: '',
    discord: '',
    telegram: '',
    medium: '',
    substack: '',
    notion: '',
    website: '',
    
    // Education
    university: '',
    degree: '',
    major: '',
    gpa: '',
    graduationYear: '',
    coursework: '',
    highestEducation: '',
    college: '',
    expectedGraduation: '',
    
    // Skills
    technicalSkills: [],
    softSkills: [],
    languages: [],
    selectedSkills: [],
    customSkills: '',
    
    // Experience
    experiences: [],
    
    // Projects
    projects: [],
    
    // Files
    resumeFile: null,
    portfolioFile: null,
    
    // Preferences
    preferredIndustries: [],
    preferredLocations: [],
    startDate: '',
    duration: '',
    workType: '',
    salaryExpectation: '',
    additionalInfo: '',
    motivationLetter: '',
    careerGoals: '',
    whyThisCompany: '',
    availabilitySchedule: '',
    emergencyContact: '',
    references: [],
    portfolioUrl: '',
    githubUrl: '',
    projectsShowcaseUrl: ''
  });

  const countries = [
    'United States', 'Canada', 'United Kingdom', 'Germany', 'France', 'Australia', 
    'Japan', 'Singapore', 'India', 'Netherlands', 'Sweden', 'Switzerland'
  ];

  const educationLevels = [
    'High School',
    'Associate Degree',
    'Bachelor\'s Degree',
    'Master\'s Degree',
    'PhD',
    'Professional Certification',
    'Other'
  ];

  const availableSkills = [
    'JavaScript', 'Python', 'React', 'Node.js', 'HTML/CSS', 'Java', 'C++', 'SQL',
    'Machine Learning', 'Data Analysis', 'UI/UX Design', 'Project Management',
    'Communication', 'Leadership', 'Problem Solving', 'Teamwork'
  ];

  const tabs = [
    { id: 'personal', label: 'Personal Info', icon: '👤' },
    { id: 'education', label: 'Education', icon: '🎓' },
    { id: 'skills', label: 'Skills', icon: '💪' },
    { id: 'experience', label: 'Experience', icon: '💼' },
    { id: 'projects', label: 'Projects', icon: '🚀' },
    { id: 'files', label: 'Files', icon: '📁' },
    { id: 'preferences', label: 'Preferences', icon: '⚙️' }
  ];

  const handleInputChange = (field: string, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSkillToggle = (skill: string) => {
    setFormData(prev => ({
      ...prev,
      selectedSkills: prev.selectedSkills.includes(skill)
        ? prev.selectedSkills.filter(s => s !== skill)
        : [...prev.selectedSkills, skill]
    }));
  };

  const handleFileUpload = async (field: string, file: File) => {
    if (field === 'resumeFile') {
      setUploadingResume(true);
    } else if (field === 'portfolioFile') {
      setUploadingProjects(true);
    }
    
    // Simulate file upload
    setTimeout(() => {
      handleInputChange(field, file);
      setUploadingResume(false);
      setUploadingProjects(false);
    }, 2000);
  };

  const handleSubmit = () => {
    console.log('Submitting internship application:', formData);
    // Here you would typically send the data to your backend
  };

  const currentTabIndex = tabs.findIndex(tab => tab.id === activeTab);
  const isLastTab = currentTabIndex === tabs.length - 1;
  const isFirstTab = currentTabIndex === 0;

  const goToNextTab = () => {
    if (!isLastTab) {
      const nextTab = tabs[currentTabIndex + 1];
      setActiveTab(nextTab.id);
    }
  };

  const goToPreviousTab = () => {
    if (!isFirstTab) {
      const prevTab = tabs[currentTabIndex - 1];
      setActiveTab(prevTab.id);
    }
  };

  return (
    <div className="max-w-6xl mx-auto">
      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="grid w-full grid-cols-7 mb-8">
          {tabs.map((tab) => (
            <TabsTrigger key={tab.id} value={tab.id} className="flex items-center space-x-2">
              <span>{tab.icon}</span>
              <span className="hidden sm:inline">{tab.label}</span>
            </TabsTrigger>
          ))}
        </TabsList>

        <Card className="p-8">
          <TabsContent value="personal">
            <PersonalInfoSection 
              formData={formData}
              onInputChange={handleInputChange}
              countries={countries}
            />
          </TabsContent>

          <TabsContent value="education">
            <EducationSection 
              formData={formData}
              onInputChange={handleInputChange}
              educationLevels={educationLevels}
            />
          </TabsContent>

          <TabsContent value="skills">
            <SkillsSection 
              formData={formData}
              onInputChange={handleInputChange}
              onSkillToggle={handleSkillToggle}
              availableSkills={availableSkills}
            />
          </TabsContent>

          <TabsContent value="experience">
            <ExperienceSection 
              formData={formData}
              onInputChange={handleInputChange}
            />
          </TabsContent>

          <TabsContent value="projects">
            <ProjectsSection 
              formData={formData}
              onInputChange={handleInputChange}
            />
          </TabsContent>

          <TabsContent value="files">
            <FileUploadSection 
              formData={formData}
              onInputChange={handleInputChange}
              onFileUpload={handleFileUpload}
              uploadingResume={uploadingResume}
              uploadingProjects={uploadingProjects}
            />
          </TabsContent>

          <TabsContent value="preferences">
            <PreferencesSection 
              formData={formData}
              onInputChange={handleInputChange}
            />
          </TabsContent>

          {/* Navigation */}
          <div className="flex justify-between items-center mt-8 pt-6 border-t">
            <Button
              variant="outline"
              onClick={goToPreviousTab}
              disabled={isFirstTab}
              className="flex items-center space-x-2"
            >
              <ChevronLeft className="w-4 h-4" />
              <span>Previous</span>
            </Button>

            <div className="flex items-center space-x-2 text-sm text-gray-600">
              <Sparkles className="w-4 h-4 text-purple-600" />
              <span>AI-Enhanced Application</span>
            </div>

            {isLastTab ? (
              <Button
                onClick={handleSubmit}
                className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white flex items-center space-x-2"
              >
                <Send className="w-4 h-4" />
                <span>Submit Application</span>
              </Button>
            ) : (
              <Button
                onClick={goToNextTab}
                className="flex items-center space-x-2"
              >
                <span>Next</span>
                <ChevronRight className="w-4 h-4" />
              </Button>
            )}
          </div>
        </Card>
      </Tabs>
    </div>
  );
};

export default InternshipForm;
