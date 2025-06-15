
import React, { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { ArrowRight, User, Briefcase, GraduationCap, Award } from 'lucide-react';

interface ResumeQuestionnaireProps {
  onComplete: (data: any) => void;
}

const ResumeQuestionnaire: React.FC<ResumeQuestionnaireProps> = ({ onComplete }) => {
  const [formData, setFormData] = useState({
    personalInfo: {
      fullName: '',
      email: '',
      phone: '',
      location: '',
      linkedIn: '',
      website: ''
    },
    professionalSummary: '',
    experience: [
      {
        company: '',
        position: '',
        startDate: '',
        endDate: '',
        description: '',
        current: false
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
    newSkill: ''
  });

  const [currentSection, setCurrentSection] = useState(0);

  const sections = [
    { id: 'personal', title: 'Personal Information', icon: User },
    { id: 'summary', title: 'Professional Summary', icon: Briefcase },
    { id: 'experience', title: 'Work Experience', icon: Briefcase },
    { id: 'education', title: 'Education', icon: GraduationCap },
    { id: 'skills', title: 'Skills', icon: Award }
  ];

  const handleInputChange = (section: string, field: string, value: any, index?: number) => {
    setFormData(prev => {
      if (section === 'personalInfo') {
        return {
          ...prev,
          personalInfo: {
            ...prev.personalInfo,
            [field]: value
          }
        };
      } else if (section === 'experience' && index !== undefined) {
        const newExperience = [...prev.experience];
        newExperience[index] = {
          ...newExperience[index],
          [field]: value
        };
        return {
          ...prev,
          experience: newExperience
        };
      } else if (section === 'education' && index !== undefined) {
        const newEducation = [...prev.education];
        newEducation[index] = {
          ...newEducation[index],
          [field]: value
        };
        return {
          ...prev,
          education: newEducation
        };
      } else {
        return {
          ...prev,
          [field]: value
        };
      }
    });
  };

  const addSkill = () => {
    if (formData.newSkill.trim()) {
      setFormData(prev => ({
        ...prev,
        skills: [...prev.skills, prev.newSkill.trim()],
        newSkill: ''
      }));
    }
  };

  const removeSkill = (index: number) => {
    setFormData(prev => ({
      ...prev,
      skills: prev.skills.filter((_, i) => i !== index)
    }));
  };

  const addExperience = () => {
    setFormData(prev => ({
      ...prev,
      experience: [
        ...prev.experience,
        {
          company: '',
          position: '',
          startDate: '',
          endDate: '',
          description: '',
          current: false
        }
      ]
    }));
  };

  const addEducation = () => {
    setFormData(prev => ({
      ...prev,
      education: [
        ...prev.education,
        {
          institution: '',
          degree: '',
          field: '',
          graduationDate: '',
          gpa: ''
        }
      ]
    }));
  };

  const handleNext = () => {
    if (currentSection < sections.length - 1) {
      setCurrentSection(currentSection + 1);
    } else {
      onComplete(formData);
    }
  };

  const handlePrevious = () => {
    if (currentSection > 0) {
      setCurrentSection(currentSection - 1);
    }
  };

  const renderPersonalInfo = () => (
    <div className="space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <Label htmlFor="fullName">Full Name *</Label>
          <Input
            id="fullName"
            value={formData.personalInfo.fullName}
            onChange={(e) => handleInputChange('personalInfo', 'fullName', e.target.value)}
            placeholder="John Doe"
          />
        </div>
        <div>
          <Label htmlFor="email">Email *</Label>
          <Input
            id="email"
            type="email"
            value={formData.personalInfo.email}
            onChange={(e) => handleInputChange('personalInfo', 'email', e.target.value)}
            placeholder="john@example.com"
          />
        </div>
        <div>
          <Label htmlFor="phone">Phone</Label>
          <Input
            id="phone"
            value={formData.personalInfo.phone}
            onChange={(e) => handleInputChange('personalInfo', 'phone', e.target.value)}
            placeholder="+1 (555) 123-4567"
          />
        </div>
        <div>
          <Label htmlFor="location">Location</Label>
          <Input
            id="location"
            value={formData.personalInfo.location}
            onChange={(e) => handleInputChange('personalInfo', 'location', e.target.value)}
            placeholder="New York, NY"
          />
        </div>
        <div>
          <Label htmlFor="linkedin">LinkedIn</Label>
          <Input
            id="linkedin"
            value={formData.personalInfo.linkedIn}
            onChange={(e) => handleInputChange('personalInfo', 'linkedIn', e.target.value)}
            placeholder="linkedin.com/in/johndoe"
          />
        </div>
        <div>
          <Label htmlFor="website">Website</Label>
          <Input
            id="website"
            value={formData.personalInfo.website}
            onChange={(e) => handleInputChange('personalInfo', 'website', e.target.value)}
            placeholder="johndoe.com"
          />
        </div>
      </div>
    </div>
  );

  const renderSummary = () => (
    <div>
      <Label htmlFor="summary">Professional Summary</Label>
      <Textarea
        id="summary"
        value={formData.professionalSummary}
        onChange={(e) => handleInputChange('', 'professionalSummary', e.target.value)}
        placeholder="Write a brief summary of your professional background and career objectives..."
        rows={6}
      />
    </div>
  );

  const renderExperience = () => (
    <div className="space-y-6">
      {formData.experience.map((exp, index) => (
        <Card key={index} className="p-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
            <div>
              <Label>Company *</Label>
              <Input
                value={exp.company}
                onChange={(e) => handleInputChange('experience', 'company', e.target.value, index)}
                placeholder="Company Name"
              />
            </div>
            <div>
              <Label>Position *</Label>
              <Input
                value={exp.position}
                onChange={(e) => handleInputChange('experience', 'position', e.target.value, index)}
                placeholder="Job Title"
              />
            </div>
            <div>
              <Label>Start Date</Label>
              <Input
                type="month"
                value={exp.startDate}
                onChange={(e) => handleInputChange('experience', 'startDate', e.target.value, index)}
              />
            </div>
            <div>
              <Label>End Date</Label>
              <Input
                type="month"
                value={exp.endDate}
                onChange={(e) => handleInputChange('experience', 'endDate', e.target.value, index)}
                disabled={exp.current}
              />
            </div>
          </div>
          <div className="mb-4">
            <Label>Description</Label>
            <Textarea
              value={exp.description}
              onChange={(e) => handleInputChange('experience', 'description', e.target.value, index)}
              placeholder="Describe your responsibilities and achievements..."
              rows={4}
            />
          </div>
        </Card>
      ))}
      <Button variant="outline" onClick={addExperience}>
        Add Another Experience
      </Button>
    </div>
  );

  const renderEducation = () => (
    <div className="space-y-6">
      {formData.education.map((edu, index) => (
        <Card key={index} className="p-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Label>Institution *</Label>
              <Input
                value={edu.institution}
                onChange={(e) => handleInputChange('education', 'institution', e.target.value, index)}
                placeholder="University Name"
              />
            </div>
            <div>
              <Label>Degree *</Label>
              <Input
                value={edu.degree}
                onChange={(e) => handleInputChange('education', 'degree', e.target.value, index)}
                placeholder="Bachelor's, Master's, etc."
              />
            </div>
            <div>
              <Label>Field of Study</Label>
              <Input
                value={edu.field}
                onChange={(e) => handleInputChange('education', 'field', e.target.value, index)}
                placeholder="Computer Science, Business, etc."
              />
            </div>
            <div>
              <Label>Graduation Date</Label>
              <Input
                type="month"
                value={edu.graduationDate}
                onChange={(e) => handleInputChange('education', 'graduationDate', e.target.value, index)}
              />
            </div>
          </div>
        </Card>
      ))}
      <Button variant="outline" onClick={addEducation}>
        Add Another Education
      </Button>
    </div>
  );

  const renderSkills = () => (
    <div className="space-y-4">
      <div className="flex gap-2">
        <Input
          value={formData.newSkill}
          onChange={(e) => handleInputChange('', 'newSkill', e.target.value)}
          placeholder="Add a skill..."
          onKeyPress={(e) => e.key === 'Enter' && addSkill()}
        />
        <Button onClick={addSkill}>Add</Button>
      </div>
      <div className="flex flex-wrap gap-2">
        {formData.skills.map((skill, index) => (
          <Badge
            key={index}
            variant="secondary"
            className="cursor-pointer"
            onClick={() => removeSkill(index)}
          >
            {skill} ×
          </Badge>
        ))}
      </div>
    </div>
  );

  const renderCurrentSection = () => {
    switch (sections[currentSection].id) {
      case 'personal':
        return renderPersonalInfo();
      case 'summary':
        return renderSummary();
      case 'experience':
        return renderExperience();
      case 'education':
        return renderEducation();
      case 'skills':
        return renderSkills();
      default:
        return null;
    }
  };

  const CurrentIcon = sections[currentSection].icon;

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <div className="text-center mb-8">
        <CurrentIcon className="w-12 h-12 text-blue-600 mx-auto mb-4" />
        <h1 className="text-3xl font-light text-gray-900 mb-2">
          {sections[currentSection].title}
        </h1>
        <p className="text-gray-600">
          Step {currentSection + 1} of {sections.length}
        </p>
      </div>

      {/* Progress Bar */}
      <div className="mb-8">
        <div className="flex justify-between mb-2">
          {sections.map((section, index) => (
            <div
              key={section.id}
              className={`flex-1 h-2 mx-1 rounded ${
                index <= currentSection ? 'bg-blue-600' : 'bg-gray-200'
              }`}
            />
          ))}
        </div>
      </div>

      <Card className="p-6 mb-8">
        {renderCurrentSection()}
      </Card>

      <div className="flex justify-between">
        <Button
          variant="outline"
          onClick={handlePrevious}
          disabled={currentSection === 0}
        >
          Previous
        </Button>
        <Button onClick={handleNext} className="bg-blue-600 hover:bg-blue-700 text-white">
          {currentSection === sections.length - 1 ? 'Complete' : 'Next'}
          <ArrowRight className="ml-2 w-4 h-4" />
        </Button>
      </div>
    </div>
  );
};

export default ResumeQuestionnaire;
