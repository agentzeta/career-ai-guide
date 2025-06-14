
import { onboardingSteps } from './constants';

interface OnboardingStepIndicatorProps {
  currentStep: number;
}

export const OnboardingStepIndicator = ({ currentStep }: OnboardingStepIndicatorProps) => {
  return (
    <div className="flex justify-center mb-8">
      <div className="flex space-x-4">
        {onboardingSteps.map((step, index) => {
          const isActive = index === currentStep;
          const isCompleted = index < currentStep;
          const IconComponent = step.icon;
          
          return (
            <div key={index} className="flex flex-col items-center">
              <div className={`
                w-12 h-12 rounded-full flex items-center justify-center border-2 transition-all
                ${isActive ? 'border-black bg-black/20 text-black' : 
                  isCompleted ? 'border-black bg-black text-white' : 
                  'border-gray-200 bg-transparent text-gray-700'}
              `}>
                <IconComponent size={20} />
              </div>
              <div className="mt-2 text-center">
                <p className={`text-xs font-medium ${isActive ? 'text-black' : 'text-gray-600'}`}>
                  {step.title}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
