
import React, { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import PersonalInfoSection from './PersonalInfoSection';
import EducationSection from './EducationSection';
import SkillsSection from './SkillsSection';
import ExperienceSection from './ExperienceSection';
import PreferencesSection from './PreferencesSection';
import AdditionalInfoSection from './AdditionalInfoSection';
import CertificationsSection from './CertificationsSection';
import AvailabilitySection from './AvailabilitySection';
import FileUploadSection from './FileUploadSection';
import { Sparkles } from 'lucide-react';

const InternshipForm: React.FC = () => {
  const [activeSection, setActiveSection] = useState('personal');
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
    highestEducation: '',
    college: '',
    expectedGraduation: '',
    gpa: '',
    
    // Skills
    selectedSkills: [],
    
    // Experience
    hasWorkExperience: false,
    workExperience: [],
    
    // Preferences
    preferredInternshipTypes: [],
    preferredIndustries: [],
    preferredLocations: [],
    
    // Additional Info
    portfolioUrl: '',
    githubUrl: '',
    additionalInfo: '',
    
    // Certifications
    certifications: [],
    
    // Availability
    availableStartDate: '',
    duration: '',
    hoursPerWeek: '',
    
    // Files
    resume: null,
    coverLetter: null,
    transcript: null,
    portfolio: null,
    
    // Social Media
    socialMediaProfiles: {
      linkedin: '',
      discord: '',
      telegram: '',
      medium: '',
      substack: '',
      notion: ''
    },
    
    // Career Preferences
    careerGoals: '',
    preferredMentorshipStyle: '',
    learningObjectives: [],
    projectsShowcaseUrl: ''
  });

  const handleInputChange = (field: string, value: any) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const sections = [
    { id: 'personal', label: 'Personal Info', completed: false },
    { id: 'education', label: 'Education', completed: false },
    { id: 'skills', label: 'Skills', completed: false },
    { id: 'experience', label: 'Experience', completed: false },
    { id: 'achievements', label: 'Achievements', completed: false },
    { id: 'certifications', label: 'Certifications', completed: false },
    { id: 'preferences', label: 'Preferences', completed: false },
    { id: 'additional', label: 'Additional Info', completed: false },
    { id: 'availability', label: 'Availability', completed: false },
    { id: 'files', label: 'Files', completed: false }
  ];

  const countries = ['United States', 'Canada', 'United Kingdom', 'Germany', 'France', 'Australia', 'Other'];
  const educationLevels = ['High School', 'Associate Degree', 'Bachelor\'s Degree', 'Master\'s Degree', 'PhD', 'Other'];
  const availableSkills = ['JavaScript', 'Python', 'React', 'Node.js', 'Java', 'C++', 'SQL', 'Machine Learning', 'Data Science', 'UI/UX Design'];

  const onSkillToggle = (skill: string) => {
    const currentSkills = formData.selectedSkills;
    const updatedSkills = currentSkills.includes(skill)
      ? currentSkills.filter(s => s !== skill)
      : [...currentSkills, skill];
    handleInputChange('selectedSkills', updatedSkills);
  };

  const renderSection = () => {
    switch (activeSection) {
      case 'personal':
        return (
          <PersonalInfoSection 
            formData={formData} 
            onInputChange={handleInputChange}
            countries={countries}
          />
        );
      case 'education':
        return (
          <EducationSection 
            formData={formData} 
            onInputChange={handleInputChange}
            educationLevels={educationLevels}
          />
        );
      case 'skills':
        return (
          <SkillsSection 
            formData={formData} 
            onInputChange={handleInputChange}
            onSkillToggle={onSkillToggle}
            availableSkills={availableSkills}
          />
        );
      case 'experience':
        return <ExperienceSection formData={formData} onInputChange={handleInputChange} />;
      case 'certifications':
        return <CertificationsSection formData={formData} onInputChange={handleInputChange} />;
      case 'preferences':
        return <PreferencesSection formData={formData} onInputChange={handleInputChange} />;
      case 'additional':
        return <AdditionalInfoSection formData={formData} onInputChange={handleInputChange} />;
      case 'availability':
        return <AvailabilitySection formData={formData} onInputChange={handleInputChange} />;
      case 'files':
        return <FileUploadSection formData={formData} onInputChange={handleInputChange} />;
      default:
        return <div>Select a section</div>;
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Enhanced Sub-navigation */}
      <div className="p-4 bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg border border-blue-200">
        <div className="flex flex-wrap gap-2">
          {sections.map((section) => (
            <Button
              key={section.id}
              variant={activeSection === section.id ? "default" : "outline"}
              size="sm"
              onClick={() => setActiveSection(section.id)}
              className={`relative ${
                activeSection === section.id 
                  ? "bg-blue-600 text-white" 
                  : "border-blue-200 text-blue-700 hover:bg-blue-50"
              }`}
            >
              {section.label}
              {section.completed && (
                <div className="ml-2 bg-green-100 text-green-700 text-xs px-1 rounded">
                  ✓
                </div>
              )}
            </Button>
          ))}
        </div>
      </div>

      {/* AI Feature Highlight */}
      <div className="bg-gradient-to-r from-purple-100 to-blue-100 p-4 rounded-lg border border-purple-200">
        <div className="flex items-center justify-center">
          <Sparkles className="w-5 h-5 text-purple-600 mr-2" />
          <span className="text-purple-700 font-medium">AI-Powered Application Assistance</span>
        </div>
      </div>

      <Card className="p-8">
        {renderSection()}
      </Card>

      {/* Navigation buttons */}
      <div className="flex justify-between">
        <Button 
          variant="outline" 
          onClick={() => {
            const currentIndex = sections.findIndex(s => s.id === activeSection);
            if (currentIndex > 0) {
              setActiveSection(sections[currentIndex - 1].id);
            }
          }}
          disabled={activeSection === 'personal'}
        >
          Previous
        </Button>
        
        <Button 
          onClick={() => {
            const currentIndex = sections.findIndex(s => s.id === activeSection);
            if (currentIndex < sections.length - 1) {
              setActiveSection(sections[currentIndex + 1].id);
            }
          }}
          disabled={activeSection === 'files'}
        >
          Next
        </Button>
      </div>
    </div>
  );
};

export default InternshipForm;
