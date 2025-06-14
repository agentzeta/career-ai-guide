
import React from 'react';
import Navigation from '@/components/Navigation';
import AssessmentModeSelector from "@/components/assessment/AssessmentModeSelector";
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ArrowLeft } from 'lucide-react';

interface AssessmentModeSelectionProps {
  assessmentCriteria: string[];
  mode: "chat" | "video" | "questionnaire";
  setMode: (mode: "chat" | "video" | "questionnaire") => void;
  onBack: () => void;
  onStartAssessment: () => void;
}

const AssessmentModeSelection: React.FC<AssessmentModeSelectionProps> = ({
  assessmentCriteria,
  mode,
  setMode,
  onBack,
  onStartAssessment
}) => {
  return (
    <div className="min-h-screen bg-white">
      <Navigation />
      <main className="pt-20 pb-16">
        <div className="max-w-2xl mx-auto px-4">
          <div className="mb-8">
            <Button
              variant="ghost"
              onClick={onBack}
              className="mb-4 text-gray-600 hover:text-gray-900"
            >
              <ArrowLeft size={16} className="mr-2" />
              Back to Setup
            </Button>
            <h1 className="text-3xl font-light text-gray-900 mb-4">Choose Assessment Method</h1>
            <p className="text-lg text-gray-600 font-light">
              Select how you'd like to be assessed on the following criteria:
            </p>
          </div>

          <Card className="p-6 border border-gray-200 shadow-sm mb-8">
            <h3 className="text-lg font-medium text-gray-900 mb-4">Assessment Criteria</h3>
            <div className="flex flex-wrap gap-2">
              {assessmentCriteria.map((criterion, index) => (
                <Badge
                  key={index}
                  variant="outline"
                  className="border-gray-300 text-gray-900"
                >
                  {criterion}
                </Badge>
              ))}
            </div>
          </Card>
          
          <Card className="p-8 border border-gray-200 shadow-sm">
            <AssessmentModeSelector mode={mode} setMode={setMode} />
            
            <div className="mt-8">
              <Button 
                size="lg"
                className="w-full bg-black text-white hover:bg-gray-800 px-8 py-3 text-base font-medium"
                onClick={onStartAssessment}
              >
                Start Assessment
              </Button>
              <p className="text-sm text-gray-500 mt-3 text-center">
                15-30 minutes • Personalized analysis • Career recommendations
              </p>
            </div>
          </Card>
        </div>
      </main>
    </div>
  );
};

export default AssessmentModeSelection;
