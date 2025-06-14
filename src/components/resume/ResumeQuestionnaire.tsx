import React, { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Plus, X, ArrowLeft, ArrowRight, Sparkles, Trash2 } from 'lucide-react';
import TellUsMoreField from '@/components/ui/tell-us-more-field';
import AIResumeAnalyzer from './AIResumeAnalyzer';

const ResumeQuestionnaire = () => {
  const [currentSection, setCurrentSection] = useState(0);
  const [formData, setFormData] = useState({
    // Personal Information
    fullName: '',
    email: '',
    phone: '',
    location: '',
    linkedIn: '',
    portfolio: '',
    
    // Professional Summary
    summary: '',
    
    // Work Experience
    experiences: [
      {
        company: '',
        position: '',
        startDate: '',
        endDate: '',
        current: false,
        description: '',
        achievements: ['']
      }
    ],
    
    // Education
    education: [
      {
        institution: '',
        degree: '',
        field: '',
        graduationDate: '',
        gpa: ''
      }
    ],
    
    // Skills
    technicalSkills: [''],
    softSkills: [''],
    
    // Projects
    projects: [
      {
        name: '',
        description: '',
        technologies: [''],
        link: ''
      }
    ],
    
    // Certifications
    certifications: [''],
    
    // Additional context
    additionalContext: ''
  });

  const sections = [
    'Personal Information',
    'Professional Summary', 
    'Work Experience',
    'Education',
    'Skills',
    'Projects',
    'Final Review'
  ];

  const updateFormData = (field: string, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const addArrayItem = (field: string, item: any) => {
    setFormData(prev => ({
      ...prev,
      [field]: [...prev[field], item]
    }));
  };

  const removeArrayItem = (field: string, index: number) => {
    setFormData(prev => ({
      ...prev,
      [field]: prev[field].filter((_, i) => i !== index)
    }));
  };

  const updateArrayItem = (field: string, index: number, value: any) => {
    setFormData(prev => ({
      ...prev,
      [field]: prev[field].map((item, i) => i === index ? value : item)
    }));
  };

  const handleAISuggestionApply = (field: string, suggestion: string) => {
    // Apply AI suggestions to form data
    if (field === 'summary') {
      // Show suggestion in a subtle way, let user decide
      console.log('AI Suggestion for summary:', suggestion);
      // In a real implementation, you might show a modal or toast with the suggestion
    }
  };

  const renderPersonalInfo = () => (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <Label htmlFor="fullName">Full Name *</Label>
          <Input
            id="fullName"
            value={formData.fullName}
            onChange={(e) => updateFormData('fullName', e.target.value)}
            className="border-rose-200 focus:border-rose-400 focus:ring-rose-200 bg-rose-50/30"
          />
        </div>
        <div>
          <Label htmlFor="email">Email *</Label>
          <Input
            id="email"
            type="email"
            value={formData.email}
            onChange={(e) => updateFormData('email', e.target.value)}
            className="border-rose-200 focus:border-rose-400 focus:ring-rose-200 bg-rose-50/30"
          />
        </div>
        <div>
          <Label htmlFor="phone">Phone</Label>
          <Input
            id="phone"
            value={formData.phone}
            onChange={(e) => updateFormData('phone', e.target.value)}
            className="border-rose-200 focus:border-rose-400 focus:ring-rose-200 bg-rose-50/30"
          />
        </div>
        <div>
          <Label htmlFor="location">Location</Label>
          <Input
            id="location"
            value={formData.location}
            onChange={(e) => updateFormData('location', e.target.value)}
            placeholder="City, State"
            className="border-rose-200 focus:border-rose-400 focus:ring-rose-200 bg-rose-50/30"
          />
        </div>
        <div>
          <Label htmlFor="linkedIn">LinkedIn URL</Label>
          <Input
            id="linkedIn"
            value={formData.linkedIn}
            onChange={(e) => updateFormData('linkedIn', e.target.value)}
            className="border-rose-200 focus:border-rose-400 focus:ring-rose-200 bg-rose-50/30"
          />
        </div>
        <div>
          <Label htmlFor="portfolio">Portfolio/Website</Label>
          <Input
            id="portfolio"
            value={formData.portfolio}
            onChange={(e) => updateFormData('portfolio', e.target.value)}
            className="border-rose-200 focus:border-rose-400 focus:ring-rose-200 bg-rose-50/30"
          />
        </div>
      </div>

      <TellUsMoreField
        label="Tell us more about your professional background"
        placeholder="Share any additional context about your career journey, unique circumstances, or goals for this resume..."
        value={formData.additionalContext}
        onChange={(value) => updateFormData('additionalContext', value)}
      />
    </div>
  );

  const renderCurrentSection = () => {
    switch (currentSection) {
      case 0:
        return renderPersonalInfo();
      case 1:
        return (
          <div className="space-y-6">
            <div>
              <Label htmlFor="summary">Professional Summary</Label>
              <Textarea
                id="summary"
                value={formData.summary}
                onChange={(e) => updateFormData('summary', e.target.value)}
                placeholder="Write a compelling 2-3 sentence summary of your professional background and career objectives..."
                className="min-h-[120px] border-orange-200 focus:border-orange-400 focus:ring-orange-200 bg-orange-50/30"
                rows={5}
              />
              <p className="text-sm text-gray-500 mt-2">
                Tip: Focus on your key achievements, years of experience, and what you're looking for next.
              </p>
            </div>
            
            {/* AI Resume Analyzer Integration */}
            <AIResumeAnalyzer 
              resumeData={formData}
              onSuggestionApply={handleAISuggestionApply}
            />
          </div>
        );
      case 2:
        return (
          <div className="space-y-6">
            <div className="flex items-center justify-between mb-8">
              <h3 className="text-2xl font-light text-gray-900">Work Experience</h3>
              <Button onClick={() => addArrayItem('experiences', {
                company: '',
                position: '',
                startDate: '',
                endDate: '',
                current: false,
                description: '',
                achievements: ['']
              })} variant="outline" className="border-blue-200 text-blue-600">
                <Plus className="w-4 h-4 mr-2" />
                Add Experience
              </Button>
            </div>
            
            {formData.experiences.length === 0 ? (
              <div className="text-center py-12 border-2 border-dashed border-gray-300 rounded-lg">
                <p className="text-gray-500 mb-4">No work experience added yet</p>
                <Button onClick={() => addArrayItem('experiences', {
                  company: '',
                  position: '',
                  startDate: '',
                  endDate: '',
                  current: false,
                  description: '',
                  achievements: ['']
                })} className="bg-blue-600 text-white">
                  <Plus className="w-4 h-4 mr-2" />
                  Add Your First Job
                </Button>
              </div>
            ) : (
              <div className="space-y-6">
                {formData.experiences.map((exp, index) => (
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
          </div>
        );
      case 3:
        return (
          <div className="space-y-6">
            <div className="flex items-center justify-between mb-8">
              <h3 className="text-2xl font-light text-gray-900">Education</h3>
              <Button onClick={() => addArrayItem('education', {
                institution: '',
                degree: '',
                field: '',
                graduationDate: '',
                gpa: ''
              })} variant="outline" className="border-blue-200 text-blue-600">
                <Plus className="w-4 h-4 mr-2" />
                Add Education
              </Button>
            </div>
            
            {formData.education.length === 0 ? (
              <div className="text-center py-12 border-2 border-dashed border-gray-300 rounded-lg">
                <p className="text-gray-500 mb-4">No education added yet</p>
                <Button onClick={() => addArrayItem('education', {
                  institution: '',
                  degree: '',
                  field: '',
                  graduationDate: '',
                  gpa: ''
                })} className="bg-blue-600 text-white">
                  <Plus className="w-4 h-4 mr-2" />
                  Add Your First Education
                </Button>
              </div>
            ) : (
              <div className="space-y-6">
                {formData.education.map((edu, index) => (
                  <div key={index} className="p-6 border border-gray-200 rounded-lg">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                      <div>
                        <Label className="text-gray-700">Institution *</Label>
                        <Input placeholder="Stanford University" className="mt-2" />
                      </div>
                      <div>
                        <Label className="text-gray-700">Degree *</Label>
                        <Input placeholder="Bachelor of Science" className="mt-2" />
                      </div>
                      <div>
                        <Label className="text-gray-700">Field *</Label>
                        <Input placeholder="Computer Science" className="mt-2" />
                      </div>
                      <div>
                        <Label className="text-gray-700">Graduation Date *</Label>
                        <Input type="date" className="mt-2" />
                      </div>
                    </div>
                    <div className="mb-4">
                      <Label className="text-gray-700">GPA</Label>
                      <Input type="number" className="mt-2" />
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
          </div>
        );
      case 4:
        return (
          <div className="space-y-6">
            <div className="flex items-center justify-between mb-8">
              <h3 className="text-2xl font-light text-gray-900">Skills</h3>
              <Button onClick={() => addArrayItem('technicalSkills', '')} variant="outline" className="border-blue-200 text-blue-600">
                <Plus className="w-4 h-4 mr-2" />
                Add Technical Skill
              </Button>
              <Button onClick={() => addArrayItem('softSkills', '')} variant="outline" className="border-blue-200 text-blue-600">
                <Plus className="w-4 h-4 mr-2" />
                Add Soft Skill
              </Button>
            </div>
            
            <div className="space-y-6">
              {formData.technicalSkills.map((skill, index) => (
                <div key={index} className="p-6 border border-gray-200 rounded-lg">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                    <div>
                      <Label className="text-gray-700">Skill *</Label>
                      <Input placeholder="JavaScript" className="mt-2" />
                    </div>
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
              {formData.softSkills.map((skill, index) => (
                <div key={index} className="p-6 border border-gray-200 rounded-lg">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                    <div>
                      <Label className="text-gray-700">Skill *</Label>
                      <Input placeholder="Communication" className="mt-2" />
                    </div>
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
          </div>
        );
      case 5:
        return (
          <div className="space-y-6">
            <div className="flex items-center justify-between mb-8">
              <h3 className="text-2xl font-light text-gray-900">Projects</h3>
              <Button onClick={() => addArrayItem('projects', {
                name: '',
                description: '',
                technologies: [],
                link: ''
              })} variant="outline" className="border-blue-200 text-blue-600">
                <Plus className="w-4 h-4 mr-2" />
                Add Project
              </Button>
            </div>
            
            {formData.projects.length === 0 ? (
              <div className="text-center py-12 border-2 border-dashed border-gray-300 rounded-lg">
                <p className="text-gray-500 mb-4">No projects added yet</p>
                <Button onClick={() => addArrayItem('projects', {
                  name: '',
                  description: '',
                  technologies: [],
                  link: ''
                })} className="bg-blue-600 text-white">
                  <Plus className="w-4 h-4 mr-2" />
                  Add Your First Project
                </Button>
              </div>
            ) : (
              <div className="space-y-6">
                {formData.projects.map((proj, index) => (
                  <div key={index} className="p-6 border border-gray-200 rounded-lg">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                      <div>
                        <Label className="text-gray-700">Name *</Label>
                        <Input placeholder="Project Name" className="mt-2" />
                      </div>
                      <div>
                        <Label className="text-gray-700">Description</Label>
                        <Input placeholder="Project Description" className="mt-2" />
                      </div>
                    </div>
                    <div className="mb-4">
                      <Label className="text-gray-700">Technologies</Label>
                      <Input placeholder="e.g. React, Node.js" className="mt-2" />
                    </div>
                    <div className="mb-4">
                      <Label className="text-gray-700">Link</Label>
                      <Input placeholder="https://example.com" className="mt-2" />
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
          </div>
        );
      case 6:
        return (
          <div className="space-y-6">
            <div className="flex items-center justify-between mb-8">
              <h3 className="text-2xl font-light text-gray-900">Certifications</h3>
              <Button onClick={() => addArrayItem('certifications', '')} variant="outline" className="border-blue-200 text-blue-600">
                <Plus className="w-4 h-4 mr-2" />
                Add Certification
              </Button>
            </div>
            
            <div className="space-y-6">
              {formData.certifications.map((cert, index) => (
                <div key={index} className="p-6 border border-gray-200 rounded-lg">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                    <div>
                      <Label className="text-gray-700">Certification *</Label>
                      <Input placeholder="Certification Name" className="mt-2" />
                    </div>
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
          </div>
        );
      default:
        return <div>Section not implemented yet</div>;
    }
  };

  const progress = ((currentSection + 1) / sections.length) * 100;

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-orange-50 py-12">
      <div className="max-w-4xl mx-auto px-6">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-light text-gray-900 mb-4">Resume Builder Questionnaire</h1>
          <p className="text-lg text-gray-600 font-light">
            Tell us about yourself and we'll help you create a professional resume
          </p>
        </div>

        {/* Progress Bar */}
        <div className="mb-8">
          <div className="flex justify-between items-center mb-2">
            <span className="text-sm font-medium text-gray-700">
              Step {currentSection + 1} of {sections.length}
            </span>
            <span className="text-sm text-gray-500">{Math.round(progress)}% Complete</span>
          </div>
          <Progress value={progress} className="h-2 bg-gray-200" />
        </div>

        {/* Section Indicators */}
        <div className="flex justify-center mb-8">
          <div className="flex space-x-2 overflow-x-auto">
            {sections.map((section, index) => (
              <Badge
                key={section}
                variant={index <= currentSection ? "default" : "outline"}
                className={`whitespace-nowrap ${
                  index === currentSection 
                    ? 'bg-purple-600 text-white' 
                    : index < currentSection 
                    ? 'bg-green-100 text-green-800 border-green-300'
                    : 'bg-gray-100 text-gray-600 border-gray-300'
                }`}
              >
                {section}
              </Badge>
            ))}
          </div>
        </div>

        {/* Content Card */}
        <Card className="p-8 bg-white/80 backdrop-blur-sm border-0 shadow-lg">
          <div className="mb-6">
            <h2 className="text-xl font-medium text-gray-900 mb-2">
              {sections[currentSection]}
            </h2>
          </div>

          {renderCurrentSection()}

          {/* Navigation */}
          <div className="flex justify-between mt-8 pt-6 border-t border-gray-200">
            <Button
              variant="outline"
              onClick={() => setCurrentSection(Math.max(0, currentSection - 1))}
              disabled={currentSection === 0}
              className="border-gray-300 hover:bg-gray-50"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Previous
            </Button>

            <Button
              onClick={() => {
                if (currentSection < sections.length - 1) {
                  setCurrentSection(currentSection + 1);
                } else {
                  // Handle completion
                  console.log('Questionnaire completed:', formData);
                }
              }}
              className="bg-purple-600 hover:bg-purple-700 text-white"
            >
              {currentSection === sections.length - 1 ? 'Generate Resume' : 'Next'}
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default ResumeQuestionnaire;
