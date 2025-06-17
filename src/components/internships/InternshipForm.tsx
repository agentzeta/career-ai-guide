
import React from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ExternalLink } from 'lucide-react';
import PersonalInfoSection from './PersonalInfoSection';
import EducationSection from './EducationSection';
import CareerPreferencesSection from './CareerPreferencesSection';
import SkillsSection from './SkillsSection';
import ExperienceSection from './ExperienceSection';
import PreviousInternshipsSection from './PreviousInternshipsSection';
import AvailabilitySection from './AvailabilitySection';
import PreferencesCheckboxes from './PreferencesCheckboxes';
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

  const canSubmit = formData.termsAccepted && formData.applicationTermsAccepted;

  return (
    <Card className="p-12 bg-gradient-to-br from-white via-slate-50/30 to-blue-50/20 border-0 shadow-2xl rounded-3xl backdrop-blur-sm">
      <form onSubmit={handleSubmit} className="space-y-16">
        <InternshipFormHeader 
          termsAccepted={formData.termsAccepted}
          onTermsChange={(checked) => handleInputChange('termsAccepted', checked)}
          applicationTermsAccepted={formData.applicationTermsAccepted || false}
          onApplicationTermsChange={(checked) => handleInputChange('applicationTermsAccepted', checked)}
        />

        {/* Resume Builder Link */}
        <div className="bg-blue-50/50 border border-blue-200/50 rounded-xl p-6 text-center">
          <p className="text-slate-700 mb-4">
            Need some help building your resume? Visit our resume builder page.
          </p>
          <Button 
            type="button" 
            variant="outline" 
            size="sm"
            className="border-blue-300 text-blue-700 hover:bg-blue-50"
            onClick={() => window.open('/resume-builder', '_blank')}
          >
            <ExternalLink className="w-4 h-4 mr-2" />
            Resume Builder
          </Button>
        </div>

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
          disabled={submitting || !canSubmit}
          className={`w-full font-semibold py-7 text-lg rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:scale-[1.02] border-0 ${
            canSubmit 
              ? 'bg-gradient-to-r from-blue-600 via-indigo-600 to-blue-700 hover:from-blue-700 hover:via-indigo-700 hover:to-blue-800 text-white' 
              : 'bg-gray-300 text-gray-500 cursor-not-allowed'
          }`}
        >
          {submitting ? (
            <div className="flex items-center space-x-3">
              <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
              <span>Submitting Your Application...</span>
            </div>
          ) : (
            <div className="flex items-center space-x-3">
              <span>{canSubmit ? 'Submit Application' : 'Please accept all terms to submit'}</span>
              <span className="text-xl">🚀</span>
            </div>
          )}
        </Button>
      </form>
    </Card>
  );
};

export default InternshipForm;
