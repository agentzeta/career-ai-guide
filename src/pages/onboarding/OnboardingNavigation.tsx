
import { Button } from '@/components/ui/button';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { onboardingSteps } from './constants';

interface OnboardingNavigationProps {
  currentStep: number;
  onPrevStep: () => void;
  onNextStep: () => void;
}

export const OnboardingNavigation = ({ currentStep, onPrevStep, onNextStep }: OnboardingNavigationProps) => {
  return (
    <div className="flex justify-between mt-8">
      <Button 
        variant="outline" 
        onClick={onPrevStep}
        disabled={currentStep === 0}
        className="flex items-center border-gray-200"
      >
        <ArrowLeft size={16} className="mr-2" />
        Previous
      </Button>
      
      <Button 
        onClick={onNextStep}
        className="bg-black text-white hover:bg-gray-800 flex items-center"
      >
        {currentStep === onboardingSteps.length - 1 ? 'Complete Setup' : 'Continue'}
        <ArrowRight size={16} className="ml-2" />
      </Button>
    </div>
  );
};
