
import React from 'react';
import Navigation from '@/components/Navigation';
import AssessmentChat from "@/components/assessment/AssessmentChat";
import AssessmentVideoInterview from "@/components/assessment/AssessmentVideoInterview";
import AssessmentQuestionnaire from "@/components/assessment/AssessmentQuestionnaire";
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Code, Users, MessageSquare } from 'lucide-react';

interface AssessmentInterfaceProps {
  mode: "chat" | "video" | "questionnaire";
  assessmentCriteria: string[];
  onComplete: (responses: any) => void;
}

const AssessmentInterface: React.FC<AssessmentInterfaceProps> = ({
  mode,
  assessmentCriteria,
  onComplete
}) => {
  return (
    <div className="min-h-screen bg-white">
      <Navigation />
      
      <main className="pt-20 pb-16">
        <div className="max-w-4xl mx-auto px-4">
          {/* Header with Assessment Categories */}
          <div className="text-center mb-8">
            <h1 className="text-3xl font-light text-gray-900 mb-4">Taking Your Assessment</h1>
            <p className="text-lg text-gray-600 font-light mb-6">
              Answer thoughtfully - your responses help us provide personalized insights
            </p>
            
            {/* Assessment Categories Visual Guide */}
            <div className="flex justify-center gap-4 mb-8">
              <div className="flex items-center gap-2 px-4 py-2 bg-blue-50 rounded-lg border border-blue-200">
                <Code className="w-5 h-5 text-blue-600" />
                <span className="text-sm font-medium text-blue-900">Technical Skills</span>
              </div>
              <div className="flex items-center gap-2 px-4 py-2 bg-green-50 rounded-lg border border-green-200">
                <Users className="w-5 h-5 text-green-600" />
                <span className="text-sm font-medium text-green-900">Leadership</span>
              </div>
              <div className="flex items-center gap-2 px-4 py-2 bg-purple-50 rounded-lg border border-purple-200">
                <MessageSquare className="w-5 h-5 text-purple-600" />
                <span className="text-sm font-medium text-purple-900">Communication</span>
              </div>
            </div>

            <div className="flex justify-center">
              <Badge variant="outline" className="border-gray-300 text-gray-900">
                Assessing: {assessmentCriteria.slice(0, 3).join(', ')}{assessmentCriteria.length > 3 ? '...' : ''}
              </Badge>
            </div>
          </div>

          {/* Assessment Interface */}
          <div className="mb-8">
            {mode === "chat" && (
              <AssessmentChat onComplete={onComplete} />
            )}
            {mode === "video" && (
              <AssessmentVideoInterview onComplete={onComplete} />
            )}
            {mode === "questionnaire" && (
              <AssessmentQuestionnaire 
                onComplete={onComplete}
                assessmentCriteria={assessmentCriteria}
              />
            )}
          </div>

          {/* Progress indicator */}
          <Card className="p-6 border border-gray-200 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <span className="text-sm text-gray-600 font-light">Assessment Progress</span>
              <span className="text-sm text-gray-600 font-light">~15 minutes remaining</span>
            </div>
            <Progress value={35} className="h-2" />
          </Card>
        </div>
      </main>
    </div>
  );
};

export default AssessmentInterface;
