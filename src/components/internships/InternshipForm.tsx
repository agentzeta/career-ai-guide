
import React from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import PersonalInfoSection from './PersonalInfoSection';
import EducationSection from './EducationSection';
import CareerPreferencesSection from './CareerPreferencesSection';
import SkillsSection from './SkillsSection';
import ExperienceSection from './ExperienceSection';
import PreviousInternshipsSection from './PreviousInternshipsSection';
import AvailabilitySection from './AvailabilitySection';
import PreferencesCheckboxes from './Pre(ferenceesCheckboxes';
import FileUploadSection from './FileUploadSection';
import InternshipFormHeader from './InternshipFormHeader';
import { useInternshipForm } from './useInternshipForm';
import { industries, jobAreas, countries, educationLevels, availableSkills } from './constants';

const InternshipForm: React.FC = () => {
  const {
    formData,
    uploading,
    submitting,
    handleInputChange,
    handleSkillToggle,
    handleFileUpload,
    handleSubmit
  } = useInternshipForm();

  return (
    <Card className="p-10 bg-gradient-to-br from-white via-gray-50/30 to-indigo-50/20 border-0 shadow-2xl rounded-3xl">
      <form onSubmit={handleSubmit} className="space-y-12">
        <InternshipFormHeader 
          termsAccepted={formData.termsAccepted}
          onTermsChange={(checked) => handleInputChange('termsAccepted', checked)}
        />

        <PersonalInfoSection 
          formData={formData} 
          onInputChange={handleInputChange} 
          countries={countries} 
        />

        <EducationSection 
          formData={formData} 
          onInputChange={handleInputChange} 
          educationLevels={educationLevels} 
        />

        <CareerPreferencesSection 
          formData={formData} 
          onInputChange={handleInputChange} 
          industries={industries}
          jobAreas={jobAreas}
        />

        <SkillsSection 
          formData={formData} 
          onInputChange={handleInputChange} 
          onSkillToggle={handleSkillToggle}
          availableSkills={availableSkills}
        />

        <ExperienceSection 
          formData={formData} 
          onInputChange={handleInputChange} 
        />

        <PreviousInternshipsSection 
          formData={formData} 
          onInputChange={handleInputChange} 
        />

        <AvailabilitySection 
          formData={formData} 
          onInputChange={handleInputChange} 
        />

        <PreferencesCheckboxes 
          formData={formData} 
          onInputChange={handleInputChange} 
        />

        <FileUploadSection 
          formData={formData} 
          onInputChange={handleInputChange} 
          onFileUpload={handleFileUpload}
          uploadingResume={uploading.resume}
          uploadingProjects={uploading.projects}
        />

        <Button 
          type="submit" 
          size="lg" 
          disabled={submitting}
          className="w-full bg-gradient-to-r from-indigo-600 via-purple-600 to-cyan-600 hover:from-indigo-700 hover:via-purple-700 hover:to-cyan-700 text-white font-bold py-6 text-xl rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:scale-105"
        >
          {submitting ? (
            <div className="flex items-center space-x-3">
              <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
              <span>Submitting Your Application...</span>
            </div>
          ) : (
            <div className="flex items-center space-x-3">
              <span>Submit Application</span>
              <span className="text-2xl">🚀</span>
            </div>
          )}
        </Button>
      </form>
    </Card>
  );
};

export default InternshipForm;
