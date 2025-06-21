
import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { CheckCircle, ArrowRight, ArrowLeft, Save } from 'lucide-react';
import PersonalInfoSection from './PersonalInfoSection';
import EducationSection from './EducationSection';
import SkillsSection from './SkillsSection';
import ExperienceSection from './ExperienceSection';
import CertificationsSection from './CertificationsSection';
import PreferencesSection from './PreferencesSection';
import AdditionalInfoSection from './AdditionalInfoSection';
import SubNavigation from '@/components/common/SubNavigation';

const InternshipForm: React.FC = () => {
  const [currentStep, setCurrentStep] = useState(0);
  const [formData, setFormData] = useState({
    // Personal Info
    fullName: '',
    email: '',
    phone: '',
    currentLocation: '',
    country: '',
    
    // Education
    highestEducation: '',
    college: '',
    expectedGraduation: '',
    
    // Skills
    selectedSkills: [],
    customSkills: '',
    
    // Experience
    projectsList: [''],
    achievementsList: [''],
    hackathonsList: [''],
    extracurricularsList: [''],
    github: '',
    leetcode: '',
    kaggle: '',
    
    // Certifications
    certifications: [],
    
    // Previous Experience
    previousInternships: '',
    
    // Preferences
    preferredIndustry: '',
    preferredJobArea: '',
    preferredLocation: '',
    workPreference: '',
    
    // Additional Info
    openToAI: false,
    openToWeb3: false,
    openToRelocation: false,
    openToShortProjects: false,
    openToOtherOpportunities: false,
    willWorkProBono: '',
    hoursPerDay: '',
    specialCircumstances: '',
    coverLetter: '',
    resumeUrl: '',
    projectsShowcaseUrl: ''
  });

  // Static data arrays
  const countries = [
    'United States', 'Canada', 'United Kingdom', 'Germany', 'France', 'Australia', 
    'India', 'Singapore', 'Japan', 'South Korea', 'Netherlands', 'Sweden', 'Other'
  ];

  const educationLevels = [
    'High School', 'Associate Degree', 'Bachelor\'s Degree', 'Master\'s Degree', 'PhD', 'Other'
  ];

  const availableSkills = [
    'JavaScript', 'Python', 'React', 'Node.js', 'Java', 'C++', 'SQL', 'MongoDB',
    'AWS', 'Docker', 'Git', 'HTML/CSS', 'TypeScript', 'Vue.js', 'Angular',
    'Django', 'Flask', 'Spring Boot', 'Machine Learning', 'Data Science',
    'UI/UX Design', 'Figma', 'Photoshop', 'Project Management', 'Agile'
  ];

  const steps = [
    { id: 'personal', label: 'Personal Info', completed: false },
    { id: 'education', label: 'Education', completed: false },
    { id: 'skills', label: 'Skills', completed: false },
    { id: 'experience', label: 'Experience & Achievements', completed: false },
    { id: 'certifications', label: 'Certifications', completed: false },
    { id: 'preferences', label: 'Preferences', completed: false },
    { id: 'additional', label: 'Additional Info', completed: false }
  ];

  const handleInputChange = (field: string, value: any) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleSkillToggle = (skill: string) => {
    setFormData(prev => ({
      ...prev,
      selectedSkills: prev.selectedSkills.includes(skill)
        ? prev.selectedSkills.filter(s => s !== skill)
        : [...prev.selectedSkills, skill]
    }));
  };

  const handleNext = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handlePrevious = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleSubmit = () => {
    console.log('Submitting internship application:', formData);
    // Here you would submit to your backend
  };

  const renderCurrentSection = () => {
    switch (currentStep) {
      case 0:
        return (
          <PersonalInfoSection 
            formData={formData} 
            onInputChange={handleInputChange}
            countries={countries}
          />
        );
      case 1:
        return (
          <EducationSection 
            formData={formData} 
            onInputChange={handleInputChange}
            educationLevels={educationLevels}
          />
        );
      case 2:
        return (
          <SkillsSection 
            formData={formData} 
            onInputChange={handleInputChange}
            onSkillToggle={handleSkillToggle}
            availableSkills={availableSkills}
          />
        );
      case 3:
        return <ExperienceSection formData={formData} onInputChange={handleInputChange} />;
      case 4:
        return <CertificationsSection formData={formData} onInputChange={handleInputChange} />;
      case 5:
        return <PreferencesSection formData={formData} onInputChange={handleInputChange} />;
      case 6:
        return <AdditionalInfoSection formData={formData} onInputChange={handleInputChange} />;
      default:
        return null;
    }
  };

  return (
    <div className="space-y-8">
      <SubNavigation 
        items={steps}
        activeItem={steps[currentStep].id}
        onItemSelect={(itemId) => {
          const stepIndex = steps.findIndex(step => step.id === itemId);
          if (stepIndex !== -1) {
            setCurrentStep(stepIndex);
          }
        }}
      />

      <Card className="p-8">
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-2xl font-semibold text-gray-900">
              {steps[currentStep].label}
            </h2>
            <span className="text-sm text-gray-500">
              Step {currentStep + 1} of {steps.length}
            </span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div 
              className="bg-blue-600 h-2 rounded-full transition-all duration-300"
              style={{ width: `${((currentStep + 1) / steps.length) * 100}%` }}
            />
          </div>
        </div>

        {renderCurrentSection()}

        <div className="flex justify-between mt-8">
          <Button
            variant="outline"
            onClick={handlePrevious}
            disabled={currentStep === 0}
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Previous
          </Button>

          <div className="flex gap-4">
            <Button variant="outline">
              <Save className="w-4 h-4 mr-2" />
              Save Draft
            </Button>
            
            {currentStep === steps.length - 1 ? (
              <Button onClick={handleSubmit} className="bg-green-600 hover:bg-green-700">
                <CheckCircle className="w-4 h-4 mr-2" />
                Submit Application
              </Button>
            ) : (
              <Button onClick={handleNext}>
                Next
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            )}
          </div>
        </div>
      </Card>
    </div>
  );
};

export default InternshipForm;
