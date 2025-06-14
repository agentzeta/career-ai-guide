
import React, { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { Plus, Trash2, Sparkles } from 'lucide-react';

interface QuestionnaireData {
  personalInfo: {
    firstName: string;
    lastName: string;
    email: string;
    phone: string;
    location: string;
    linkedin: string;
    website: string;
  };
  summary: string;
  experience: Array<{
    company: string;
    position: string;
    startDate: string;
    endDate: string;
    description: string;
    current: boolean;
  }>;
  education: Array<{
    institution: string;
    degree: string;
    field: string;
    graduationDate: string;
    gpa?: string;
  }>;
  skills: string[];
  projects: Array<{
    name: string;
    description: string;
    technologies: string[];
    link?: string;
  }>;
  achievements: string[];
}

const ResumeQuestionnaire = () => {
  const [currentSection, setCurrentSection] = useState('personal');
  const [data, setData] = useState<QuestionnaireData>({
    personalInfo: {
      firstName: '',
      lastName: '',
      email: '',
      phone: '',
      location: '',
      linkedin: '',
      website: ''
    },
    summary: '',
    experience: [],
    education: [],
    skills: [],
    projects: [],
    achievements: []
  });

  const sections = [
    { id: 'personal', title: 'Personal Info', completed: false },
    { id: 'summary', title: 'Summary', completed: false },
    { id: 'experience', title: 'Experience', completed: false },
    { id: 'education', title: 'Education', completed: false },
    { id: 'skills', title: 'Skills', completed: false },
    { id: 'projects', title: 'Projects', completed: false },
    { id: 'achievements', title: 'Achievements', completed: false }
  ];

  const addExperience = () => {
    setData(prev => ({
      ...prev,
      experience: [...prev.experience, {
        company: '',
        position: '',
        startDate: '',
        endDate: '',
        description: '',
        current: false
      }]
    }));
  };

  const addEducation = () => {
    setData(prev => ({
      ...prev,
      education: [...prev.education, {
        institution: '',
        degree: '',
        field: '',
        graduationDate: '',
        gpa: ''
      }]
    }));
  };

  const addProject = () => {
    setData(prev => ({
      ...prev,
      projects: [...prev.projects, {
        name: '',
        description: '',
        technologies: [],
        link: ''
      }]
    }));
  };

  const PersonalInfoSection = () => (
    <Card className="p-8 border-0 shadow-sm">
      <h3 className="text-2xl font-light text-gray-900 mb-8">Personal Information</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <Label htmlFor="firstName" className="text-gray-700">First Name *</Label>
          <Input 
            id="firstName" 
            placeholder="John"
            className="mt-2"
            value={data.personalInfo.firstName}
            onChange={(e) => setData(prev => ({
              ...prev,
              personalInfo: { ...prev.personalInfo, firstName: e.target.value }
            }))}
          />
        </div>
        <div>
          <Label htmlFor="lastName" className="text-gray-700">Last Name *</Label>
          <Input 
            id="lastName" 
            placeholder="Doe"
            className="mt-2"
            value={data.personalInfo.lastName}
            onChange={(e) => setData(prev => ({
              ...prev,
              personalInfo: { ...prev.personalInfo, lastName: e.target.value }
            }))}
          />
        </div>
        <div>
          <Label htmlFor="email" className="text-gray-700">Email *</Label>
          <Input 
            id="email" 
            type="email" 
            placeholder="john.doe@email.com"
            className="mt-2"
            value={data.personalInfo.email}
            onChange={(e) => setData(prev => ({
              ...prev,
              personalInfo: { ...prev.personalInfo, email: e.target.value }
            }))}
          />
        </div>
        <div>
          <Label htmlFor="phone" className="text-gray-700">Phone *</Label>
          <Input 
            id="phone" 
            placeholder="+1 (555) 123-4567"
            className="mt-2"
            value={data.personalInfo.phone}
            onChange={(e) => setData(prev => ({
              ...prev,
              personalInfo: { ...prev.personalInfo, phone: e.target.value }
            }))}
          />
        </div>
        <div>
          <Label htmlFor="location" className="text-gray-700">Location</Label>
          <Input 
            id="location" 
            placeholder="San Francisco, CA"
            className="mt-2"
            value={data.personalInfo.location}
            onChange={(e) => setData(prev => ({
              ...prev,
              personalInfo: { ...prev.personalInfo, location: e.target.value }
            }))}
          />
        </div>
        <div>
          <Label htmlFor="linkedin" className="text-gray-700">LinkedIn</Label>
          <Input 
            id="linkedin" 
            placeholder="linkedin.com/in/johndoe"
            className="mt-2"
            value={data.personalInfo.linkedin}
            onChange={(e) => setData(prev => ({
              ...prev,
              personalInfo: { ...prev.personalInfo, linkedin: e.target.value }
            }))}
          />
        </div>
      </div>
    </Card>
  );

  const ExperienceSection = () => (
    <Card className="p-8 border-0 shadow-sm">
      <div className="flex items-center justify-between mb-8">
        <h3 className="text-2xl font-light text-gray-900">Work Experience</h3>
        <Button onClick={addExperience} variant="outline" className="border-blue-200 text-blue-600">
          <Plus className="w-4 h-4 mr-2" />
          Add Experience
        </Button>
      </div>
      
      {data.experience.length === 0 ? (
        <div className="text-center py-12 border-2 border-dashed border-gray-300 rounded-lg">
          <p className="text-gray-500 mb-4">No work experience added yet</p>
          <Button onClick={addExperience} className="bg-blue-600 text-white">
            <Plus className="w-4 h-4 mr-2" />
            Add Your First Job
          </Button>
        </div>
      ) : (
        <div className="space-y-6">
          {data.experience.map((exp, index) => (
            <div key={index} className="p-6 border border-gray-200 rounded-lg">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                <div>
                  <Label className="text-gray-700">Company *</Label>
                  <Input placeholder="Google" className="mt-2" />
                </div>
                <div>
                  <Label className="text-gray-700">Position *</Label>
                  <Input placeholder="Software Engineer" className="mt-2" />
                </div>
                <div>
                  <Label className="text-gray-700">Start Date *</Label>
                  <Input type="date" className="mt-2" />
                </div>
                <div>
                  <Label className="text-gray-700">End Date</Label>
                  <Input type="date" className="mt-2" />
                </div>
              </div>
              <div className="mb-4">
                <Label className="text-gray-700">Description</Label>
                <textarea 
                  className="w-full mt-2 p-3 border border-gray-300 rounded-lg resize-none h-24"
                  placeholder="Describe your key responsibilities and achievements..."
                />
              </div>
              <div className="flex items-center justify-between">
                <Button variant="outline" className="text-blue-600 border-blue-200">
                  <Sparkles className="w-4 h-4 mr-2" />
                  AI Suggestions
                </Button>
                <Button variant="outline" className="text-red-600 border-red-200">
                  <Trash2 className="w-4 h-4 mr-2" />
                  Remove
                </Button>
              </div>
            </div>
          ))}
        </div>
      )}
    </Card>
  );

  const renderSection = () => {
    switch (currentSection) {
      case 'personal': return <PersonalInfoSection />;
      case 'experience': return <ExperienceSection />;
      default: return <PersonalInfoSection />;
    }
  };

  return (
    <div className="max-w-6xl mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Progress Sidebar */}
        <div className="lg:col-span-1">
          <Card className="p-6 border-0 shadow-sm sticky top-6">
            <h4 className="font-medium text-gray-900 mb-4">Progress</h4>
            <div className="space-y-3">
              {sections.map((section) => (
                <div 
                  key={section.id}
                  className={`p-3 rounded-lg cursor-pointer transition-colors ${
                    currentSection === section.id 
                      ? 'bg-blue-50 border border-blue-200 text-blue-700' 
                      : 'hover:bg-gray-50'
                  }`}
                  onClick={() => setCurrentSection(section.id)}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium">{section.title}</span>
                    {section.completed && (
                      <Badge className="bg-green-100 text-green-800 text-xs">✓</Badge>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>

        {/* Main Content */}
        <div className="lg:col-span-3">
          {renderSection()}
          
          <div className="flex justify-between mt-8">
            <Button variant="outline">Previous</Button>
            <Button className="bg-blue-600 text-white">Next Section</Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ResumeQuestionnaire;
