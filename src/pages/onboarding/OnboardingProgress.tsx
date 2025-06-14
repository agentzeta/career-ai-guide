
import { Progress } from '@/components/ui/progress';
import { onboardingSteps } from './constants';

interface OnboardingProgressProps {
  currentStep: number;
}

export const OnboardingProgress = ({ currentStep }: OnboardingProgressProps) => {
  const progress = ((currentStep + 1) / onboardingSteps.length) * 100;

  return (
    <div className="mb-8">
      <div className="flex justify-between items-center mb-4">
        <span className="text-sm font-medium text-gray-900">Step {currentStep + 1} of {onboardingSteps.length}</span>
        <span className="text-sm text-gray-600">{Math.round(progress)}% complete</span>
      </div>
      <Progress value={progress} className="h-2" />
    </div>
  );
};
