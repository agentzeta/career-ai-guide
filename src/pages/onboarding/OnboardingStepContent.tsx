
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { CheckCircle, Plus } from 'lucide-react';
import { skillOptions, careerGoalOptions } from './constants';
import { useState } from 'react';

interface FormData {
  fullName: string;
  currentRole: string;
  experienceLevel: string;
  location: string;
  education: string;
  targetRole: string;
  targetCompany: string;
  timeline: string;
  specificGoals: string[];
  currentSkills: string[];
  interestedAreas: string[];
  learningStyle: string;
  timeCommitment: string;
  budget: string;
}

interface OnboardingStepContentProps {
  currentStep: number;
  formData: FormData;
  setFormData: React.Dispatch<React.SetStateAction<FormData>>;
}

export const OnboardingStepContent = ({ currentStep, formData, setFormData }: OnboardingStepContentProps) => {
  const [customGoal, setCustomGoal] = useState("");
  const [customSkill, setCustomSkill] = useState("");

  const handleSkillToggle = (skill: string) => {
    setFormData(prev => ({
      ...prev,
      currentSkills: prev.currentSkills.includes(skill)
        ? prev.currentSkills.filter(s => s !== skill)
        : [...prev.currentSkills, skill]
    }));
  };

  const handleGoalToggle = (goal: string) => {
    setFormData(prev => ({
      ...prev,
      specificGoals: prev.specificGoals.includes(goal)
        ? prev.specificGoals.filter(g => g !== goal)
        : [...prev.specificGoals, goal]
    }));
  };

  const handleAddCustomGoal = () => {
    if (customGoal.trim() && !formData.specificGoals.includes(customGoal.trim())) {
      setFormData(prev => ({
        ...prev,
        specificGoals: [...prev.specificGoals, customGoal.trim()]
      }));
      setCustomGoal("");
    }
  };

  const handleAddCustomSkill = () => {
    if (customSkill.trim() && !formData.currentSkills.includes(customSkill.trim())) {
      setFormData(prev => ({
        ...prev,
        currentSkills: [...prev.currentSkills, customSkill.trim()]
      }));
      setCustomSkill("");
    }
  };

  if (currentStep === 0) {
    return (
      <div className="space-y-6">
        <div className="text-center mb-6">
          <h2 className="text-2xl font-light text-gray-900 mb-2">Tell us about yourself</h2>
          <p className="text-gray-600">This helps us understand your starting point</p>
        </div>
        
        <div className="grid md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <Label htmlFor="fullName">Full Name</Label>
            <Input
              id="fullName"
              placeholder="Enter your full name"
              value={formData.fullName}
              onChange={(e) => setFormData(prev => ({ ...prev, fullName: e.target.value }))}
            />
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="currentRole">Current Role</Label>
            <Input
              id="currentRole"
              placeholder="e.g., Software Developer, Student"
              value={formData.currentRole}
              onChange={(e) => setFormData(prev => ({ ...prev, currentRole: e.target.value }))}
            />
          </div>
          
          <div className="space-y-2">
            <Label>Experience Level</Label>
            <Select value={formData.experienceLevel} onValueChange={(value) => setFormData(prev => ({ ...prev, experienceLevel: value }))}>
              <SelectTrigger>
                <SelectValue placeholder="Select experience level" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="entry">Entry Level (0-2 years)</SelectItem>
                <SelectItem value="junior">Junior (2-4 years)</SelectItem>
                <SelectItem value="mid">Mid Level (4-7 years)</SelectItem>
                <SelectItem value="senior">Senior (7+ years)</SelectItem>
                <SelectItem value="expert">Expert (10+ years)</SelectItem>
              </SelectContent>
            </Select>
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="location">Location</Label>
            <Input
              id="location"
              placeholder="City, Country"
              value={formData.location}
              onChange={(e) => setFormData(prev => ({ ...prev, location: e.target.value }))}
            />
          </div>
          
          <div className="space-y-2 md:col-span-2">
            <Label>Education</Label>
            <Select value={formData.education} onValueChange={(value) => setFormData(prev => ({ ...prev, education: value }))}>
              <SelectTrigger>
                <SelectValue placeholder="Select your highest education" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="high-school">High School</SelectItem>
                <SelectItem value="bachelor">Bachelor's Degree</SelectItem>
                <SelectItem value="master">Master's Degree</SelectItem>
                <SelectItem value="phd">PhD</SelectItem>
                <SelectItem value="bootcamp">Bootcamp/Certificate</SelectItem>
                <SelectItem value="self-taught">Self-taught</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      </div>
    );
  }

  if (currentStep === 1) {
    return (
      <div className="space-y-6">
        <div className="text-center mb-6">
          <h2 className="text-2xl font-light text-gray-900 mb-2">What are your career goals?</h2>
          <p className="text-gray-600">Define where you want to be in your career</p>
        </div>
        
        <div className="grid md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <Label htmlFor="targetRole">Target Role</Label>
            <Input
              id="targetRole"
              placeholder="e.g., Senior Software Engineer, Product Manager"
              value={formData.targetRole}
              onChange={(e) => setFormData(prev => ({ ...prev, targetRole: e.target.value }))}
            />
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="targetCompany">Dream Company (Optional)</Label>
            <Input
              id="targetCompany"
              placeholder="e.g., Google, OpenAI, Microsoft"
              value={formData.targetCompany}
              onChange={(e) => setFormData(prev => ({ ...prev, targetCompany: e.target.value }))}
            />
          </div>
          
          <div className="space-y-2 md:col-span-2">
            <Label>Timeline</Label>
            <Select value={formData.timeline} onValueChange={(value) => setFormData(prev => ({ ...prev, timeline: value }))}>
              <SelectTrigger>
                <SelectValue placeholder="When do you want to achieve this?" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="3-months">3 months</SelectItem>
                <SelectItem value="6-months">6 months</SelectItem>
                <SelectItem value="1-year">1 year</SelectItem>
                <SelectItem value="2-years">2 years</SelectItem>
                <SelectItem value="flexible">I'm flexible</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
        
        <div className="space-y-4">
          <Label>Specific Goals (Select all that apply)</Label>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3 mb-4">
            {careerGoalOptions.map((goal) => (
              <div
                key={goal}
                onClick={() => handleGoalToggle(goal)}
                className={`
                  p-3 rounded-lg border cursor-pointer transition-all text-sm
                  ${formData.specificGoals.includes(goal)
                    ? 'border-black bg-black text-white'
                    : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50'
                  }
                `}
              >
                {goal}
              </div>
            ))}
          </div>
          <div className="flex gap-2">
            <Input
              placeholder="Something else? Type your custom goal..."
              value={customGoal}
              onChange={(e) => setCustomGoal(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleAddCustomGoal()}
              className="flex-1"
            />
            <Button
              onClick={handleAddCustomGoal}
              disabled={!customGoal.trim()}
              variant="outline"
              size="sm"
              className="px-3"
            >
              <Plus size={16} />
            </Button>
          </div>
        </div>
      </div>
    );
  }

  if (currentStep === 2) {
    return (
      <div className="space-y-6">
        <div className="text-center mb-6">
          <h2 className="text-2xl font-light text-gray-900 mb-2">Skills & Learning Preferences</h2>
          <p className="text-gray-600">Help us personalize your learning experience</p>
        </div>
        
        <div className="space-y-6">
          <div className="space-y-4">
            <Label>Current Skills (Select all that apply)</Label>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-4">
              {skillOptions.map((skill) => (
                <Badge
                  key={skill}
                  variant={formData.currentSkills.includes(skill) ? "default" : "outline"}
                  className={`
                    cursor-pointer justify-center py-2 px-3 transition-all
                    ${formData.currentSkills.includes(skill)
                      ? 'bg-black text-white border-black'
                      : 'border-gray-200 text-gray-700 hover:border-gray-300 hover:bg-gray-50'
                    }
                  `}
                  onClick={() => handleSkillToggle(skill)}
                >
                  {skill}
                </Badge>
              ))}
            </div>
            <div className="flex gap-2">
              <Input
                placeholder="Something else? Type your custom skill..."
                value={customSkill}
                onChange={(e) => setCustomSkill(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleAddCustomSkill()}
                className="flex-1"
              />
              <Button
                onClick={handleAddCustomSkill}
                disabled={!customSkill.trim()}
                variant="outline"
                size="sm"
                className="px-3"
              >
                <Plus size={16} />
              </Button>
            </div>
          </div>
          
          <div className="grid md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label>Learning Style</Label>
              <Select value={formData.learningStyle} onValueChange={(value) => setFormData(prev => ({ ...prev, learningStyle: value }))}>
                <SelectTrigger>
                  <SelectValue placeholder="How do you learn best?" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="visual">Visual (videos, diagrams)</SelectItem>
                  <SelectItem value="reading">Reading (articles, books)</SelectItem>
                  <SelectItem value="hands-on">Hands-on (projects, labs)</SelectItem>
                  <SelectItem value="mixed">Mixed approach</SelectItem>
                </SelectContent>
              </Select>
            </div>
            
            <div className="space-y-2">
              <Label>Time Commitment</Label>
              <Select value={formData.timeCommitment} onValueChange={(value) => setFormData(prev => ({ ...prev, timeCommitment: value }))}>
                <SelectTrigger>
                  <SelectValue placeholder="Hours per week" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="1-5">1-5 hours/week</SelectItem>
                  <SelectItem value="5-10">5-10 hours/week</SelectItem>
                  <SelectItem value="10-20">10-20 hours/week</SelectItem>
                  <SelectItem value="20+">20+ hours/week</SelectItem>
                </SelectContent>
              </Select>
            </div>
            
            <div className="space-y-2 md:col-span-2">
              <Label>Learning Budget</Label>
              <Select value={formData.budget} onValueChange={(value) => setFormData(prev => ({ ...prev, budget: value }))}>
                <SelectTrigger>
                  <SelectValue placeholder="Monthly learning budget" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="free">Free resources only</SelectItem>
                  <SelectItem value="low">$1-50/month</SelectItem>
                  <SelectItem value="medium">$50-200/month</SelectItem>
                  <SelectItem value="high">$200+/month</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (currentStep === 3) {
    return (
      <div className="space-y-6">
        <div className="text-center mb-6">
          <CheckCircle className="w-16 h-16 text-black mx-auto mb-4" />
          <h2 className="text-2xl font-light text-gray-900 mb-2">You're all set!</h2>
          <p className="text-gray-600">Here's a summary of your profile</p>
        </div>
        
        <div className="grid md:grid-cols-2 gap-6">
          <Card className="p-4 border border-gray-200">
            <h3 className="font-medium mb-2 text-gray-900">Personal Info</h3>
            <div className="space-y-1 text-sm text-gray-600">
              <p><strong>Name:</strong> {formData.fullName}</p>
              <p><strong>Role:</strong> {formData.currentRole}</p>
              <p><strong>Experience:</strong> {formData.experienceLevel}</p>
              <p><strong>Location:</strong> {formData.location}</p>
            </div>
          </Card>
          
          <Card className="p-4 border border-gray-200">
            <h3 className="font-medium mb-2 text-gray-900">Career Goals</h3>
            <div className="space-y-1 text-sm text-gray-600">
              <p><strong>Target Role:</strong> {formData.targetRole}</p>
              <p><strong>Timeline:</strong> {formData.timeline}</p>
              <p><strong>Goals:</strong> {formData.specificGoals.length} selected</p>
            </div>
          </Card>
          
          <Card className="p-4 border border-gray-200">
            <h3 className="font-medium mb-2 text-gray-900">Skills</h3>
            <div className="flex flex-wrap gap-1">
              {formData.currentSkills.slice(0, 5).map((skill) => (
                <Badge key={skill} variant="outline" className="text-xs border-gray-200">
                  {skill}
                </Badge>
              ))}
              {formData.currentSkills.length > 5 && (
                <Badge variant="outline" className="text-xs border-gray-200">
                  +{formData.currentSkills.length - 5} more
                </Badge>
              )}
            </div>
          </Card>
          
          <Card className="p-4 border border-gray-200">
            <h3 className="font-medium mb-2 text-gray-900">Preferences</h3>
            <div className="space-y-1 text-sm text-gray-600">
              <p><strong>Learning Style:</strong> {formData.learningStyle}</p>
              <p><strong>Time Commitment:</strong> {formData.timeCommitment}</p>
              <p><strong>Budget:</strong> {formData.budget}</p>
            </div>
          </Card>
        </div>
      </div>
    );
  }

  return null;
};
