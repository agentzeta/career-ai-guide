
import React, { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Checkbox } from '@/components/ui/checkbox';
import { Badge } from '@/components/ui/badge';
import { Plus, X, Target, User, BookOpen, Award, Trophy, Github, ExternalLink } from 'lucide-react';
import AISkillsSuggestions from './AISkillsSuggestions';

const AssessmentSetup = ({ onStart }: { onStart: () => void }) => {
  const [currentGoals, setCurrentGoals] = useState<string[]>([]);
  const [customGoal, setCustomGoal] = useState('');
  const [skills, setSkills] = useState<string[]>([]);
  const [customSkill, setCustomSkill] = useState('');
  const [certifications, setCertifications] = useState<string[]>([]);
  const [customCertification, setCustomCertification] = useState('');

  const careerGoals = [
    'Software Engineer', 'Data Scientist', 'Product Manager', 'Designer', 'Marketing',
    'Sales', 'Consulting', 'Finance', 'Healthcare', 'Education', 'Entrepreneurship', 'Research'
  ];

  const commonSkills = [
    'JavaScript', 'Python', 'React', 'SQL', 'Project Management', 'Data Analysis',
    'Communication', 'Leadership', 'Problem Solving', 'Marketing', 'Design', 'Sales'
  ];

  const handleGoalToggle = (goal: string) => {
    setCurrentGoals(prev => 
      prev.includes(goal) 
        ? prev.filter(g => g !== goal)
        : [...prev, goal]
    );
  };

  const addCustomGoal = () => {
    if (customGoal.trim() && !currentGoals.includes(customGoal.trim())) {
      setCurrentGoals(prev => [...prev, customGoal.trim()]);
      setCustomGoal('');
    }
  };

  const removeGoal = (goal: string) => {
    setCurrentGoals(prev => prev.filter(g => g !== goal));
  };

  const handleSkillToggle = (skill: string) => {
    setSkills(prev => 
      prev.includes(skill) 
        ? prev.filter(s => s !== skill)
        : [...prev, skill]
    );
  };

  const addCustomSkill = () => {
    if (customSkill.trim() && !skills.includes(customSkill.trim())) {
      setSkills(prev => [...prev, customSkill.trim()]);
      setCustomSkill('');
    }
  };

  const removeSkill = (skill: string) => {
    setSkills(prev => prev.filter(s => s !== skill));
  };

  const addCustomCertification = () => {
    if (customCertification.trim() && !certifications.includes(customCertification.trim())) {
      setCertifications(prev => [...prev, customCertification.trim()]);
      setCustomCertification('');
    }
  };

  const removeCertification = (cert: string) => {
    setCertifications(prev => prev.filter(c => c !== cert));
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div className="text-center space-y-4">
        <h1 className="text-3xl font-light text-gray-900">Skills Assessment Setup</h1>
        <p className="text-lg text-gray-600">
          Tell us about your career goals and current skills to get personalized recommendations
        </p>
      </div>

      {/* Career Goals Section */}
      <Card className="p-6">
        <div className="space-y-4">
          <div className="flex items-center gap-3">
            <Target className="w-6 h-6 text-blue-600" />
            <h2 className="text-xl font-semibold text-gray-900">What are your primary career goals?</h2>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
            {careerGoals.map(goal => (
              <button
                key={goal}
                onClick={() => handleGoalToggle(goal)}
                className={`p-3 rounded-lg border text-sm font-medium transition-all ${
                  currentGoals.includes(goal)
                    ? 'bg-blue-50 border-blue-300 text-blue-800'
                    : 'bg-white border-gray-200 text-gray-700 hover:border-gray-300'
                }`}
              >
                {goal}
              </button>
            ))}
          </div>

          <div className="flex gap-2">
            <Input
              placeholder="Add custom career goal..."
              value={customGoal}
              onChange={(e) => setCustomGoal(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && addCustomGoal()}
            />
            <Button onClick={addCustomGoal} size="sm">
              <Plus className="w-4 h-4" />
            </Button>
          </div>

          {currentGoals.length > 0 && (
            <div className="space-y-2">
              <p className="text-sm font-medium text-gray-700">Selected Goals:</p>
              <div className="flex flex-wrap gap-2">
                {currentGoals.map(goal => (
                  <Badge key={goal} variant="secondary" className="bg-blue-100 text-blue-800">
                    {goal}
                    <button onClick={() => removeGoal(goal)} className="ml-2 hover:text-blue-600">
                      <X className="w-3 h-3" />
                    </button>
                  </Badge>
                ))}
              </div>
            </div>
          )}
        </div>
      </Card>

      {/* AI-Generated Skills Section */}
      <AISkillsSuggestions careerGoals={currentGoals} />

      {/* Additional Skills Section */}
      <Card className="p-6">
        <div className="space-y-4">
          <div className="flex items-center gap-3">
            <BookOpen className="w-6 h-6 text-green-600" />
            <h2 className="text-xl font-semibold text-gray-900">Additional Skills & Areas</h2>
          </div>
          
          <p className="text-gray-600">Select your current skills or areas you'd like to develop</p>
          
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
            {commonSkills.map(skill => (
              <button
                key={skill}
                onClick={() => handleSkillToggle(skill)}
                className={`p-3 rounded-lg border text-sm font-medium transition-all ${
                  skills.includes(skill)
                    ? 'bg-green-50 border-green-300 text-green-800'
                    : 'bg-white border-gray-200 text-gray-700 hover:border-gray-300'
                }`}
              >
                {skill}
              </button>
            ))}
          </div>

          <div className="flex gap-2">
            <Input
              placeholder="Add custom skill..."
              value={customSkill}
              onChange={(e) => setCustomSkill(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && addCustomSkill()}
            />
            <Button onClick={addCustomSkill} size="sm">
              <Plus className="w-4 h-4" />
            </Button>
          </div>

          {skills.length > 0 && (
            <div className="space-y-2">
              <p className="text-sm font-medium text-gray-700">Selected Skills:</p>
              <div className="flex flex-wrap gap-2">
                {skills.map(skill => (
                  <Badge key={skill} variant="secondary" className="bg-green-100 text-green-800">
                    {skill}
                    <button onClick={() => removeSkill(skill)} className="ml-2 hover:text-green-600">
                      <X className="w-3 h-3" />
                    </button>
                  </Badge>
                ))}
              </div>
            </div>
          )}
        </div>
      </Card>

      {/* Certifications Section */}
      <Card className="p-6">
        <div className="space-y-4">
          <div className="flex items-center gap-3">
            <Award className="w-6 h-6 text-purple-600" />
            <h2 className="text-xl font-semibold text-gray-900">Certifications & Achievements</h2>
          </div>
          
          <p className="text-gray-600">Add any relevant certifications, courses, or achievements</p>
          
          <div className="flex gap-2">
            <Input
              placeholder="e.g., AWS Certified, Google Analytics, etc..."
              value={customCertification}
              onChange={(e) => setCustomCertification(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && addCustomCertification()}
            />
            <Button onClick={addCustomCertification} size="sm">
              <Plus className="w-4 h-4" />
            </Button>
          </div>

          {certifications.length > 0 && (
            <div className="space-y-2">
              <p className="text-sm font-medium text-gray-700">Your Certifications:</p>
              <div className="flex flex-wrap gap-2">
                {certifications.map(cert => (
                  <Badge key={cert} variant="secondary" className="bg-purple-100 text-purple-800">
                    {cert}
                    <button onClick={() => removeCertification(cert)} className="ml-2 hover:text-purple-600">
                      <X className="w-3 h-3" />
                    </button>
                  </Badge>
                ))}
              </div>
            </div>
          )}
        </div>
      </Card>

      {/* Start Assessment Button */}
      <div className="text-center">
        <Button 
          onClick={onStart}
          size="lg"
          className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3"
          disabled={currentGoals.length === 0}
        >
          Start Skills Assessment
        </Button>
        {currentGoals.length === 0 && (
          <p className="text-sm text-gray-500 mt-2">Please select at least one career goal to continue</p>
        )}
      </div>
    </div>
  );
};

export default AssessmentSetup;
