
import React from 'react';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Card } from '@/components/ui/card';
import TellUsMoreField from '@/components/ui/tell-us-more-field';
import { onboardingSteps } from './constants';

interface OnboardingStepContentProps {
  currentStep: number;
  formData: any;
  setFormData: (data: any) => void;
}

export const OnboardingStepContent: React.FC<OnboardingStepContentProps> = ({
  currentStep,
  formData,
  setFormData
}) => {
  const currentStepData = onboardingSteps[currentStep];

  const updateFormData = (field: string, value: any) => {
    setFormData((prev: any) => ({
      ...prev,
      [field]: value
    }));
  };

  const toggleArrayItem = (field: string, item: string) => {
    setFormData((prev: any) => ({
      ...prev,
      [field]: prev[field].includes(item)
        ? prev[field].filter((i: string) => i !== item)
        : [...prev[field], item]
    }));
  };

  const renderStepContent = () => {
    switch (currentStep) {
      case 0: // Personal Information
        return (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="fullName">Full Name</Label>
                <Input
                  id="fullName"
                  value={formData.fullName}
                  onChange={(e) => updateFormData('fullName', e.target.value)}
                  className="border-blue-200 focus:border-blue-400 focus:ring-blue-200 bg-blue-50/30"
                />
              </div>
              <div>
                <Label htmlFor="currentRole">Current Role</Label>
                <Input
                  id="currentRole"
                  value={formData.currentRole}
                  onChange={(e) => updateFormData('currentRole', e.target.value)}
                  placeholder="e.g., Software Developer, Student, etc."
                  className="border-blue-200 focus:border-blue-400 focus:ring-blue-200 bg-blue-50/30"
                />
              </div>
            </div>
            
            <div>
              <Label>Experience Level</Label>
              <RadioGroup
                value={formData.experienceLevel}
                onValueChange={(value) => updateFormData('experienceLevel', value)}
                className="mt-2"
              >
                {['Entry Level (0-2 years)', 'Mid Level (3-5 years)', 'Senior Level (6+ years)', 'Executive/Leadership'].map((level) => (
                  <div key={level} className="flex items-center space-x-2">
                    <RadioGroupItem value={level} id={level} />
                    <Label htmlFor={level} className="text-sm">{level}</Label>
                  </div>
                ))}
              </RadioGroup>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="location">Location</Label>
                <Input
                  id="location"
                  value={formData.location}
                  onChange={(e) => updateFormData('location', e.target.value)}
                  placeholder="City, Country"
                  className="border-blue-200 focus:border-blue-400 focus:ring-blue-200 bg-blue-50/30"
                />
              </div>
              <div>
                <Label htmlFor="education">Education Level</Label>
                <Input
                  id="education"
                  value={formData.education}
                  onChange={(e) => updateFormData('education', e.target.value)}
                  placeholder="e.g., Bachelor's in Computer Science"
                  className="border-blue-200 focus:border-blue-400 focus:ring-blue-200 bg-blue-50/30"
                />
              </div>
            </div>

            <TellUsMoreField
              label="Tell us more about your background"
              placeholder="Share any additional details about your experience, challenges, or what brings you here..."
              value={formData.personalBackground}
              onChange={(value) => updateFormData('personalBackground', value)}
            />
          </div>
        );

      case 1: // Career Goals
        return (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="targetRole">Target Role</Label>
                <Input
                  id="targetRole"
                  value={formData.targetRole}
                  onChange={(e) => updateFormData('targetRole', e.target.value)}
                  placeholder="e.g., Senior Frontend Developer"
                  className="border-green-200 focus:border-green-400 focus:ring-green-200 bg-green-50/30"
                />
              </div>
              <div>
                <Label htmlFor="targetCompany">Target Company Type</Label>
                <Input
                  id="targetCompany"
                  value={formData.targetCompany}
                  onChange={(e) => updateFormData('targetCompany', e.target.value)}
                  placeholder="e.g., Tech Startup, Fortune 500, Remote-first"
                  className="border-green-200 focus:border-green-400 focus:ring-green-200 bg-green-50/30"
                />
              </div>
            </div>

            <div>
              <Label>Career Timeline</Label>
              <RadioGroup
                value={formData.timeline}
                onValueChange={(value) => updateFormData('timeline', value)}
                className="mt-2"
              >
                {['3-6 months', '6-12 months', '1-2 years', '2+ years'].map((time) => (
                  <div key={time} className="flex items-center space-x-2">
                    <RadioGroupItem value={time} id={time} />
                    <Label htmlFor={time} className="text-sm">{time}</Label>
                  </div>
                ))}
              </RadioGroup>
            </div>

            <div>
              <Label className="text-base font-medium mb-4 block">Specific Career Goals</Label>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {[
                  'Increase salary',
                  'Get promoted',
                  'Change career path',
                  'Work remotely',
                  'Join a startup',
                  'Work at big tech',
                  'Become a team lead',
                  'Start freelancing'
                ].map((goal) => (
                  <div key={goal} className="flex items-center space-x-2">
                    <Checkbox
                      id={goal}
                      checked={formData.specificGoals.includes(goal)}
                      onCheckedChange={() => toggleArrayItem('specificGoals', goal)}
                    />
                    <Label htmlFor={goal} className="text-sm">{goal}</Label>
                  </div>
                ))}
              </div>
            </div>

            <TellUsMoreField
              label="Tell us more about your career aspirations"
              placeholder="What drives your career goals? Any specific challenges or opportunities you're pursuing..."
              value={formData.careerBackground}
              onChange={(value) => updateFormData('careerBackground', value)}
            />
          </div>
        );

      case 2: // Skills & Preferences
        return (
          <div className="space-y-6">
            <div>
              <Label className="text-base font-medium mb-4 block">Current Skills</Label>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                {[
                  'JavaScript', 'Python', 'React', 'Node.js', 'SQL', 'AWS',
                  'Project Management', 'Data Analysis', 'UI/UX Design', 'Marketing',
                  'Sales', 'Leadership'
                ].map((skill) => (
                  <div key={skill} className="flex items-center space-x-2">
                    <Checkbox
                      id={skill}
                      checked={formData.currentSkills.includes(skill)}
                      onCheckedChange={() => toggleArrayItem('currentSkills', skill)}
                    />
                    <Label htmlFor={skill} className="text-sm">{skill}</Label>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <Label className="text-base font-medium mb-4 block">Areas of Interest</Label>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                {[
                  'Machine Learning', 'Cybersecurity', 'Cloud Computing', 'Mobile Development',
                  'DevOps', 'Data Science', 'Product Management', 'Digital Marketing',
                  'Blockchain', 'IoT', 'AR/VR', 'Game Development'
                ].map((area) => (
                  <div key={area} className="flex items-center space-x-2">
                    <Checkbox
                      id={area}
                      checked={formData.interestedAreas.includes(area)}
                      onCheckedChange={() => toggleArrayItem('interestedAreas', area)}
                    />
                    <Label htmlFor={area} className="text-sm">{area}</Label>
                  </div>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <Label>Learning Style</Label>
                <RadioGroup
                  value={formData.learningStyle}
                  onValueChange={(value) => updateFormData('learningStyle', value)}
                  className="mt-2"
                >
                  {['Visual', 'Hands-on', 'Reading', 'Video-based'].map((style) => (
                    <div key={style} className="flex items-center space-x-2">
                      <RadioGroupItem value={style} id={style} />
                      <Label htmlFor={style} className="text-sm">{style}</Label>
                    </div>
                  ))}
                </RadioGroup>
              </div>

              <div>
                <Label>Time Commitment</Label>
                <RadioGroup
                  value={formData.timeCommitment}
                  onValueChange={(value) => updateFormData('timeCommitment', value)}
                  className="mt-2"
                >
                  {['1-2 hours/week', '3-5 hours/week', '6-10 hours/week', '10+ hours/week'].map((time) => (
                    <div key={time} className="flex items-center space-x-2">
                      <RadioGroupItem value={time} id={time} />
                      <Label htmlFor={time} className="text-sm">{time}</Label>
                    </div>
                  ))}
                </RadioGroup>
              </div>

              <div>
                <Label>Learning Budget</Label>
                <RadioGroup
                  value={formData.budget}
                  onValueChange={(value) => updateFormData('budget', value)}
                  className="mt-2"
                >
                  {['Free only', '$1-50/month', '$51-200/month', '$200+/month'].map((budget) => (
                    <div key={budget} className="flex items-center space-x-2">
                      <RadioGroupItem value={budget} id={budget} />
                      <Label htmlFor={budget} className="text-sm">{budget}</Label>
                    </div>
                  ))}
                </RadioGroup>
              </div>
            </div>

            <TellUsMoreField
              label="Tell us more about your learning preferences"
              placeholder="Any specific learning challenges, preferred resources, or additional context about your skills..."
              value={formData.learningBackground}
              onChange={(value) => updateFormData('learningBackground', value)}
            />
          </div>
        );

      default:
        return <div>Step not found</div>;
    }
  };

  return (
    <div>
      <div className="mb-8 text-center">
        <h2 className="text-2xl font-light text-gray-900 mb-2">
          {currentStepData.title}
        </h2>
        <p className="text-gray-600 font-light">
          {currentStepData.description}
        </p>
      </div>

      {renderStepContent()}
    </div>
  );
};
