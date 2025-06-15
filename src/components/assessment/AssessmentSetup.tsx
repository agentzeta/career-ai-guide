
import React, { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { X, Plus, Target, Award, Code, Users, BookOpen } from 'lucide-react';
import GoalsSection from './GoalsSection';
import SkillsSection from './SkillsSection';
import TechnicalSkillsSection from './TechnicalSkillsSection';
import CertificationsSection from './CertificationsSection';
import ContextSection from './ContextSection';
import BlankSlateSection from './BlankSlateSection';
import AISkillsSuggestions from './AISkillsSuggestions';

interface AssessmentSetupProps {
  onStart: () => void;
}

const AssessmentSetup = ({ onStart }: AssessmentSetupProps) => {
  const [currentStep, setCurrentStep] = useState(0);
  const [careerGoals, setCareerGoals] = useState<string[]>([]);
  const [skills, setSkills] = useState<string[]>([]);
  const [technicalSkills, setTechnicalSkills] = useState({
    leetcodeScore: '',
    githubProfile: '',
    mediumProfile: '',
    substackProfile: '',
    youtubeChannel: '',
    kaggleChallenges: [] as string[],
    otherChallenges: ''
  });
  const [certifications, setCertifications] = useState<string[]>([]);
  const [context, setContext] = useState('');

  const steps = [
    { id: 'goals', title: 'Career Goals', icon: Target },
    { id: 'skills', title: 'Skills', icon: Award },
    { id: 'technical', title: 'Technical Skills', icon: Code },
    { id: 'certifications', title: 'Certifications', icon: Users },
    { id: 'context', title: 'Context', icon: BookOpen }
  ];

  const handleGoalToggle = (goal: string) => {
    setCareerGoals(prev => 
      prev.includes(goal) 
        ? prev.filter(g => g !== goal)
        : [...prev, goal]
    );
  };

  const handleAddCustomGoal = (goal: string) => {
    if (!careerGoals.includes(goal)) {
      setCareerGoals(prev => [...prev, goal]);
    }
  };

  const handleSkillToggle = (skill: string) => {
    setSkills(prev => 
      prev.includes(skill) 
        ? prev.filter(s => s !== skill)
        : [...prev, skill]
    );
  };

  const handleAddCustomSkill = (skill: string) => {
    if (!skills.includes(skill)) {
      setSkills(prev => [...prev, skill]);
    }
  };

  const renderStepContent = () => {
    switch (currentStep) {
      case 0:
        return (
          <div className="space-y-6">
            <GoalsSection 
              selectedGoals={careerGoals} 
              onGoalToggle={handleGoalToggle}
              onAddCustomGoal={handleAddCustomGoal}
            />
            <AISkillsSuggestions careerGoals={careerGoals} />
          </div>
        );
      case 1:
        return <SkillsSection 
          selectedSkills={skills} 
          onSkillToggle={handleSkillToggle}
          onAddCustomSkill={handleAddCustomSkill}
        />;
      case 2:
        return <TechnicalSkillsSection 
          data={technicalSkills} 
          onChange={setTechnicalSkills}
        />;
      case 3:
        return <CertificationsSection 
          certifications={certifications} 
          onCertificationsChange={setCertifications} 
        />;
      case 4:
        return <ContextSection 
          context={context} 
          onContextChange={setContext} 
        />;
      default:
        return <BlankSlateSection onStart={onStart} />;
    }
  };

  const canProceed = () => {
    switch (currentStep) {
      case 0: return careerGoals.length > 0;
      case 1: return skills.length > 0;
      case 2: return true; // Technical skills are optional
      case 3: return true; // Certifications are optional
      case 4: return true; // Context is optional
      default: return false;
    }
  };

  const handleNext = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      onStart();
    }
  };

  const handlePrevious = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      {/* Progress Indicator */}
      <div className="flex items-center justify-center space-x-4 mb-8">
        {steps.map((step, index) => {
          const Icon = step.icon;
          const isCompleted = index < currentStep;
          const isCurrent = index === currentStep;
          
          return (
            <div key={step.id} className="flex items-center">
              <div className={`w-10 h-10 rounded-full flex items-center justify-center border-2 transition-all ${
                isCompleted 
                  ? 'bg-green-500 border-green-500 text-white' 
                  : isCurrent 
                    ? 'bg-blue-500 border-blue-500 text-white'
                    : 'border-gray-300 text-gray-400'
              }`}>
                <Icon className="w-5 h-5" />
              </div>
              {index < steps.length - 1 && (
                <div className={`w-8 h-0.5 mx-2 ${
                  isCompleted ? 'bg-green-500' : 'bg-gray-300'
                }`} />
              )}
            </div>
          );
        })}
      </div>

      {/* Step Content */}
      <Card className="p-8">
        <div className="mb-6">
          <h2 className="text-2xl font-semibold text-gray-900 mb-2">
            {steps[currentStep].title}
          </h2>
          <p className="text-gray-600">
            Step {currentStep + 1} of {steps.length}
          </p>
        </div>

        {renderStepContent()}

        {/* Navigation Buttons */}
        <div className="flex justify-between mt-8">
          <Button
            variant="outline"
            onClick={handlePrevious}
            disabled={currentStep === 0}
          >
            Previous
          </Button>
          
          <Button
            onClick={handleNext}
            disabled={!canProceed()}
            className="bg-blue-600 hover:bg-blue-700"
          >
            {currentStep === steps.length - 1 ? 'Start Assessment' : 'Next'}
          </Button>
        </div>
      </Card>
    </div>
  );
};

export default AssessmentSetup;
