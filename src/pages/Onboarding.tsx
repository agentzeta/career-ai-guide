
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card } from '@/components/ui/card';
import { useAuth } from '@/contexts/AuthContext';
import { OnboardingProgress } from './onboarding/OnboardingProgress';
import { OnboardingStepIndicator } from './onboarding/OnboardingStepIndicator';
import { OnboardingStepContent } from './onboarding/OnboardingStepContent';
import { OnboardingNavigation } from './onboarding/OnboardingNavigation';
import { onboardingSteps } from './onboarding/constants';

const Onboarding = () => {
  const navigate = useNavigate();
  const { completeOnboarding } = useAuth();
  const [currentStep, setCurrentStep] = useState(0);
  const [formData, setFormData] = useState({
    // Personal Info
    fullName: '',
    currentRole: '',
    experienceLevel: '',
    location: '',
    education: '',
    
    // Career Goals
    targetRole: '',
    targetCompany: '',
    timeline: '',
    specificGoals: [] as string[],
    
    // Skills & Preferences
    currentSkills: [] as string[],
    interestedAreas: [] as string[],
    learningStyle: '',
    timeCommitment: '',
    budget: '',
  });

  const nextStep = () => {
    if (currentStep < onboardingSteps.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      // Complete onboarding and redirect to skills assessment
      completeOnboarding();
      navigate('/skills');
    }
  };

  const prevStep = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  return (
    <div className="min-h-screen bg-white flex items-center justify-center p-4">
      <div className="w-full max-w-2xl">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-light text-gray-900 mb-4">
            Welcome to CareerAI Pro
          </h1>
          <p className="text-xl text-gray-600">
            Let's personalize your career development journey
          </p>
        </div>

        {/* Progress Bar */}
        <OnboardingProgress currentStep={currentStep} />

        {/* Steps Navigation */}
        <OnboardingStepIndicator currentStep={currentStep} />

        {/* Step Content */}
        <Card className="p-8 border border-gray-200 shadow-sm">
          <OnboardingStepContent 
            currentStep={currentStep}
            formData={formData}
            setFormData={setFormData}
          />

          {/* Navigation */}
          <OnboardingNavigation 
            currentStep={currentStep}
            onPrevStep={prevStep}
            onNextStep={nextStep}
          />
        </Card>
      </div>
    </div>
  );
};

export default Onboarding;
