import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { ChevronLeft, ChevronRight, Sparkles } from 'lucide-react';
import AIResumeAnalyzer from './AIResumeAnalyzer';
import CareerCoachChat from './CareerCoachChat';

const ResumeQuestionnaire = () => {
  const [currentStep, setCurrentStep] = useState(1);
  const [resumeData, setResumeData] = useState({});
  const [showAIFeatures, setShowAIFeatures] = useState(false);
  const totalSteps = 6;

  const [formData, setFormData] = useState({
    personalInfo: {
      fullName: '',
      email: '',
      phone: '',
      location: '',
      website: '',
      linkedin: ''
    },
    summary: '',
    experience: [
      {
        company: '',
        position: '',
        startDate: '',
        endDate: '',
        description: '',
        achievements: []
      }
    ],
    education: [
      {
        institution: '',
        degree: '',
        field: '',
        graduationDate: '',
        gpa: ''
      }
    ],
    skills: [],
    certifications: [],
    projects: [],
    languages: [],
    references: []
  });

  const handleInputChange = (section, field, value, index = null) => {
    setFormData(prev => {
      if (index !== null) {
        const sectionArray = [...prev[section]];
        sectionArray[index] = { ...sectionArray[index], [field]: value };
        return { ...prev, [section]: sectionArray };
      } else if (section === 'personalInfo') {
        return { ...prev, personalInfo: { ...prev.personalInfo, [field]: value } };
      } else {
        return { ...prev, [section]: value };
      }
    });
  };

  const addListItem = (section) => {
    setFormData(prev => {
      const emptyItem = section === 'experience' 
        ? { company: '', position: '', startDate: '', endDate: '', description: '', achievements: [] }
        : section === 'education'
          ? { institution: '', degree: '', field: '', graduationDate: '', gpa: '' }
          : section === 'projects'
            ? { name: '', description: '', technologies: [], url: '' }
            : '';
      
      return { ...prev, [section]: [...prev[section], emptyItem] };
    });
  };

  const removeListItem = (section, index) => {
    setFormData(prev => {
      const sectionArray = [...prev[section]];
      sectionArray.splice(index, 1);
      return { ...prev, [section]: sectionArray };
    });
  };

  const handleNext = () => {
    if (currentStep < totalSteps) {
      setCurrentStep(currentStep + 1);
    } else {
      setShowAIFeatures(true);
    }
  };

  const handlePrevious = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const progress = (currentStep / totalSteps) * 100;

  if (showAIFeatures) {
    return (
      <div className="max-w-6xl mx-auto px-6 py-12">
        <div className="text-center mb-12">
          <div className="flex items-center justify-center mb-4">
            <Sparkles className="w-8 h-8 text-purple-600 mr-3" />
            <h1 className="text-3xl font-light text-gray-900">AI-Powered Resume Enhancement</h1>
          </div>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Your resume data has been collected. Now let our AI help you optimize and perfect it.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          {/* AI Resume Analyzer */}
          <AIResumeAnalyzer 
            resumeData={resumeData}
            onSuggestionApply={(field, value) => {
              console.log('Applying suggestion:', field, value);
              // Handle suggestion application
            }}
          />

          {/* Career Coach Chat */}
          <CareerCoachChat 
            userProfile={{
              skills: ['React', 'TypeScript', 'JavaScript'],
              experience: 'mid-level',
              goals: ['Senior Developer', 'Team Lead']
            }}
          />
        </div>

        <div className="text-center">
          <Button 
            size="lg"
            className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white px-8"
          >
            Continue to Resume Editor
            <ChevronRight className="w-5 h-5 ml-2" />
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-6 py-12">
      {/* Progress Header */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-4">
          <h1 className="text-2xl font-light text-gray-900">Tell us about yourself</h1>
          <span className="text-sm text-gray-600">Step {currentStep} of {totalSteps}</span>
        </div>
        <Progress value={progress} className="h-2" />
      </div>

      {/* Question Content */}
      <Card className="p-8 mb-8">
        {currentStep === 1 && (
          <div>
            <h2 className="text-xl font-medium mb-4">Personal Information</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <input
                type="text"
                placeholder="Full Name"
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                value={formData.personalInfo.fullName}
                onChange={(e) => handleInputChange('personalInfo', 'fullName', e.target.value)}
              />
              <input
                type="email"
                placeholder="Email Address"
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                value={formData.personalInfo.email}
                onChange={(e) => handleInputChange('personalInfo', 'email', e.target.value)}
              />
              <input
                type="tel"
                placeholder="Phone Number"
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                value={formData.personalInfo.phone}
                onChange={(e) => handleInputChange('personalInfo', 'phone', e.target.value)}
              />
              <input
                type="text"
                placeholder="Location"
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                value={formData.personalInfo.location}
                onChange={(e) => handleInputChange('personalInfo', 'location', e.target.value)}
              />
              <input
                type="url"
                placeholder="Website (optional)"
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                value={formData.personalInfo.website}
                onChange={(e) => handleInputChange('personalInfo', 'website', e.target.value)}
              />
              <input
                type="url"
                placeholder="LinkedIn (optional)"
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                value={formData.personalInfo.linkedin}
                onChange={(e) => handleInputChange('personalInfo', 'linkedin', e.target.value)}
              />
            </div>
          </div>
        )}

        {currentStep === 2 && (
          <div>
            <h2 className="text-xl font-medium mb-4">Professional Summary</h2>
            <textarea
              placeholder="Describe your professional background and key strengths..."
              rows={6}
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              value={formData.summary}
              onChange={(e) => handleInputChange('summary', null, e.target.value)}
            />
            <p className="text-sm text-gray-500 mt-2">
              Write 3-5 sentences that highlight your career achievements and expertise.
            </p>
          </div>
        )}

        {currentStep === 3 && (
          <div>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-medium">Work Experience</h2>
              <Button 
                variant="outline" 
                size="sm"
                onClick={() => addListItem('experience')}
              >
                Add Experience
              </Button>
            </div>
            
            {formData.experience.map((exp, index) => (
              <div key={index} className="mb-6 pb-6 border-b border-gray-200 last:border-0">
                <div className="flex justify-between items-start mb-4">
                  <h3 className="font-medium">Experience {index + 1}</h3>
                  {index > 0 && (
                    <Button 
                      variant="ghost" 
                      size="sm"
                      onClick={() => removeListItem('experience', index)}
                      className="text-red-600 hover:text-red-700 hover:bg-red-50"
                    >
                      Remove
                    </Button>
                  )}
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                  <input
                    type="text"
                    placeholder="Company"
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    value={exp.company}
                    onChange={(e) => handleInputChange('experience', 'company', e.target.value, index)}
                  />
                  <input
                    type="text"
                    placeholder="Position"
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    value={exp.position}
                    onChange={(e) => handleInputChange('experience', 'position', e.target.value, index)}
                  />
                  <input
                    type="text"
                    placeholder="Start Date"
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    value={exp.startDate}
                    onChange={(e) => handleInputChange('experience', 'startDate', e.target.value, index)}
                  />
                  <input
                    type="text"
                    placeholder="End Date (or 'Present')"
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    value={exp.endDate}
                    onChange={(e) => handleInputChange('experience', 'endDate', e.target.value, index)}
                  />
                </div>
                
                <textarea
                  placeholder="Describe your responsibilities and achievements..."
                  rows={4}
                  className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent mb-2"
                  value={exp.description}
                  onChange={(e) => handleInputChange('experience', 'description', e.target.value, index)}
                />
              </div>
            ))}
          </div>
        )}

        {currentStep === 4 && (
          <div>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-medium">Education</h2>
              <Button 
                variant="outline" 
                size="sm"
                onClick={() => addListItem('education')}
              >
                Add Education
              </Button>
            </div>
            
            {formData.education.map((edu, index) => (
              <div key={index} className="mb-6 pb-6 border-b border-gray-200 last:border-0">
                <div className="flex justify-between items-start mb-4">
                  <h3 className="font-medium">Education {index + 1}</h3>
                  {index > 0 && (
                    <Button 
                      variant="ghost" 
                      size="sm"
                      onClick={() => removeListItem('education', index)}
                      className="text-red-600 hover:text-red-700 hover:bg-red-50"
                    >
                      Remove
                    </Button>
                  )}
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <input
                    type="text"
                    placeholder="Institution"
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    value={edu.institution}
                    onChange={(e) => handleInputChange('education', 'institution', e.target.value, index)}
                  />
                  <input
                    type="text"
                    placeholder="Degree"
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    value={edu.degree}
                    onChange={(e) => handleInputChange('education', 'degree', e.target.value, index)}
                  />
                  <input
                    type="text"
                    placeholder="Field of Study"
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    value={edu.field}
                    onChange={(e) => handleInputChange('education', 'field', e.target.value, index)}
                  />
                  <input
                    type="text"
                    placeholder="Graduation Date"
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    value={edu.graduationDate}
                    onChange={(e) => handleInputChange('education', 'graduationDate', e.target.value, index)}
                  />
                  <input
                    type="text"
                    placeholder="GPA (optional)"
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    value={edu.gpa}
                    onChange={(e) => handleInputChange('education', 'gpa', e.target.value, index)}
                  />
                </div>
              </div>
            ))}
          </div>
        )}

        {currentStep === 5 && (
          <div>
            <h2 className="text-xl font-medium mb-4">Skills</h2>
            <p className="text-gray-600 mb-4">
              Enter your skills separated by commas (e.g., JavaScript, React, Project Management)
            </p>
            <textarea
              placeholder="Your skills..."
              rows={4}
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              value={formData.skills.join(', ')}
              onChange={(e) => {
                const skillsArray = e.target.value.split(',').map(skill => skill.trim()).filter(Boolean);
                setFormData(prev => ({ ...prev, skills: skillsArray }));
              }}
            />
          </div>
        )}

        {currentStep === 6 && (
          <div>
            <h2 className="text-xl font-medium mb-4">Additional Information</h2>
            <p className="text-gray-600 mb-4">
              Add any certifications, languages, or other relevant information
            </p>
            
            <h3 className="font-medium text-gray-800 mb-2">Certifications</h3>
            <textarea
              placeholder="Your certifications..."
              rows={3}
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent mb-4"
              value={formData.certifications.join('\n')}
              onChange={(e) => {
                const certsArray = e.target.value.split('\n').map(cert => cert.trim()).filter(Boolean);
                setFormData(prev => ({ ...prev, certifications: certsArray }));
              }}
            />
            
            <h3 className="font-medium text-gray-800 mb-2">Languages</h3>
            <textarea
              placeholder="Languages you speak..."
              rows={2}
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              value={formData.languages.join(', ')}
              onChange={(e) => {
                const langsArray = e.target.value.split(',').map(lang => lang.trim()).filter(Boolean);
                setFormData(prev => ({ ...prev, languages: langsArray }));
              }}
            />
          </div>
        )}
      </Card>

      {/* Navigation */}
      <div className="flex justify-between">
        <Button
          variant="outline"
          onClick={handlePrevious}
          disabled={currentStep === 1}
        >
          <ChevronLeft className="w-4 h-4 mr-2" />
          Previous
        </Button>
        <Button onClick={handleNext}>
          {currentStep === totalSteps ? 'Generate Resume' : 'Next'}
          <ChevronRight className="w-4 h-4 ml-2" />
        </Button>
      </div>
    </div>
  );
};

export default ResumeQuestionnaire;
