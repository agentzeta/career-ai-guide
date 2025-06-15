
import React, { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Target, Award, Code, Users, BookOpen, FileText, BarChart3 } from 'lucide-react';
import GoalsSection from './GoalsSection';
import SkillsSection from './SkillsSection';
import TechnicalSkillsSection from './TechnicalSkillsSection';
import CertificationsSection from './CertificationsSection';
import ContextSection from './ContextSection';
import AISkillsSuggestions from './AISkillsSuggestions';
import ResumeUploadSection from './ResumeUploadSection';
import SkillGapAnalysis from './SkillGapAnalysis';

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
  const [uploadedResume, setUploadedResume] = useState<File | null>(null);

  const steps = [
    { id: 'goals', title: 'Career Goals', icon: Target, section: 1 },
    { id: 'ai-skills', title: 'Required Skills', icon: Award, section: 1 },
    { id: 'additional-skills', title: 'Additional Skills', icon: Code, section: 1 },
    { id: 'resume', title: 'Resume Upload', icon: FileText, section: 2 },
    { id: 'technical', title: 'Technical Skills', icon: Code, section: 2 },
    { id: 'certifications', title: 'Certifications', icon: Users, section: 2 },
    { id: 'context', title: 'Context', icon: BookOpen, section: 2 },
    { id: 'analysis', title: 'Skill Gap Analysis', icon: BarChart3, section: 3 }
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

  const getSectionTitle = (step: number) => {
    const section = steps[step].section;
    if (section === 1) return "Process 1: Identify Required Skills";
    if (section === 2) return "Process 2: Assess Your Current Skills";
    if (section === 3) return "Process 3: Analyze Skill Gaps";
    return "";
  };

  const getSectionDescription = (step: number) => {
    const section = steps[step].section;
    if (section === 1) return "First, let's understand what skills you need for your career goals";
    if (section === 2) return "Now, let's assess your current skills and experience";
    if (section === 3) return "Finally, let's identify gaps and create your learning path";
    return "";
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
          </div>
        );
      case 1:
        return (
          <div className="space-y-6">
            <AISkillsSuggestions careerGoals={careerGoals} />
          </div>
        );
      case 2:
        return <SkillsSection 
          selectedSkills={skills} 
          onSkillToggle={handleSkillToggle}
          onAddCustomSkill={handleAddCustomSkill}
        />;
      case 3:
        return <ResumeUploadSection 
          uploadedFile={uploadedResume}
          onFileUpload={setUploadedResume}
        />;
      case 4:
        return <TechnicalSkillsSection 
          data={technicalSkills} 
          onChange={setTechnicalSkills}
        />;
      case 5:
        return <CertificationsSection 
          certifications={certifications} 
          onCertificationsChange={setCertifications} 
        />;
      case 6:
        return <ContextSection 
          context={context} 
          onContextChange={setContext} 
        />;
      case 7:
        return <SkillGapAnalysis 
          careerGoals={careerGoals}
          currentSkills={skills}
          technicalSkills={technicalSkills}
          certifications={certifications}
        />;
      default:
        return null;
    }
  };

  const canProceed = () => {
    switch (currentStep) {
      case 0: return careerGoals.length > 0;
      case 1: return true; // AI skills are auto-generated
      case 2: return skills.length > 0;
      case 3: return true; // Resume upload is optional
      case 4: return true; // Technical skills are optional
      case 5: return true; // Certifications are optional
      case 6: return true; // Context is optional
      case 7: return true; // Analysis is just viewing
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

  const currentSection = steps[currentStep].section;
  const prevSection = currentStep > 0 ? steps[currentStep - 1].section : 0;
  const showSectionHeader = currentSection !== prevSection;

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      {/* Section Header - Always show for visual guidance */}
      <div className="text-center py-8 bg-gradient-to-r from-slate-50 to-blue-50 rounded-xl border border-slate-200">
        <h2 className="text-3xl font-light text-slate-900 mb-3">
          {getSectionTitle(currentStep)}
        </h2>
        <p className="text-lg text-slate-600 font-light">
          {getSectionDescription(currentStep)}
        </p>
      </div>

      {/* Progress Indicator */}
      <div className="flex items-center justify-center space-x-2 mb-8 overflow-x-auto">
        {steps.map((step, index) => {
          const Icon = step.icon;
          const isCompleted = index < currentStep;
          const isCurrent = index === currentStep;
          const section = step.section;
          
          return (
            <div key={step.id} className="flex items-center">
              <div className={`w-10 h-10 rounded-full flex items-center justify-center border-2 transition-all ${
                isCompleted 
                  ? 'bg-emerald-100 border-emerald-200 text-emerald-700' 
                  : isCurrent 
                    ? `bg-${section === 1 ? 'blue' : section === 2 ? 'purple' : 'orange'}-100 border-${section === 1 ? 'blue' : section === 2 ? 'purple' : 'orange'}-200 text-${section === 1 ? 'blue' : section === 2 ? 'purple' : 'orange'}-700`
                    : 'border-slate-300 text-slate-400'
              }`}>
                <Icon className="w-5 h-5" />
              </div>
              {index < steps.length - 1 && (
                <div className={`w-8 h-0.5 mx-2 ${
                  isCompleted ? 'bg-emerald-200' : 'bg-slate-300'
                }`} />
              )}
            </div>
          );
        })}
      </div>

      {/* Step Content */}
      <Card className="p-8 shadow-sm border-slate-200">
        <div className="mb-8">
          <h3 className="text-2xl font-light text-slate-900 mb-2">
            {steps[currentStep].title}
          </h3>
          <p className="text-slate-600 font-light">
            Step {currentStep + 1} of {steps.length}
          </p>
        </div>

        {renderStepContent()}

        {/* Navigation Buttons - Updated to use very light blue */}
        <div className="flex justify-between mt-8">
          <Button
            variant="outline"
            onClick={handlePrevious}
            disabled={currentStep === 0}
            className="border-blue-200 text-blue-700 hover:bg-blue-50"
          >
            Previous
          </Button>
          
          <Button
            onClick={handleNext}
            disabled={!canProceed()}
            className="bg-blue-100 hover:bg-blue-200 text-blue-800 px-6 border border-blue-200"
          >
            {currentStep === steps.length - 1 ? 'Start Assessment' : 'Next'}
          </Button>
        </div>
      </Card>
    </div>
  );
};

export default AssessmentSetup;
