
import React from "react";

interface AssessmentProgressProps {
  currentStep: number;
  totalSteps: number;
  currentCategory: string;
}

export default function AssessmentProgress({ currentStep, totalSteps, currentCategory }: AssessmentProgressProps) {
  return (
    <div className="flex justify-between items-center mb-4">
      <div className="text-sm text-gray-600 font-light">
        <span>Question {currentStep + 1} of {totalSteps}</span>
        <span className="ml-2 text-blue-600">• {currentCategory}</span>
      </div>
      <div className="w-32 bg-gray-200 rounded-full h-2">
        <div 
          className="bg-black h-2 rounded-full transition-all duration-300"
          style={{ width: `${((currentStep + 1) / totalSteps) * 100}%` }}
        />
      </div>
    </div>
  );
}
