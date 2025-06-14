
import React from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { TrendingUp, Award, Target, CheckCircle, ArrowRight } from 'lucide-react';

interface AssessmentResultsProps {
  assessmentResults: {
    overallScore: number;
    industryPercentile: number;
    topSkills: string[];
    improvementAreas: string[];
    recommendedPath: string;
    estimatedTimeframe: string;
  };
  onCreatePath: () => void;
  onRetakeAssessment: () => void;
}

const AssessmentResults: React.FC<AssessmentResultsProps> = ({
  assessmentResults,
  onCreatePath,
  onRetakeAssessment
}) => {
  return (
    <div className="mb-12">
      <h2 className="text-2xl font-light text-gray-900 mb-6">Your Assessment Results</h2>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        <Card className="p-6 text-center border border-gray-200 shadow-sm">
          <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <TrendingUp className="w-6 h-6 text-green-600" />
          </div>
          <div className="text-2xl font-light text-gray-900 mb-1">{assessmentResults.overallScore}%</div>
          <p className="text-sm text-gray-600">Overall Score</p>
          <p className="text-xs text-gray-500 mt-1">{assessmentResults.industryPercentile}th percentile</p>
        </Card>

        <Card className="p-6 text-center border border-gray-200 shadow-sm">
          <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <Award className="w-6 h-6 text-blue-600" />
          </div>
          <div className="text-sm font-medium text-gray-900 mb-2">Top Skills</div>
          <div className="space-y-1">
            {assessmentResults.topSkills.map((skill, idx) => (
              <Badge key={idx} variant="secondary" className="bg-blue-50 text-blue-800 text-xs">
                {skill}
              </Badge>
            ))}
          </div>
        </Card>

        <Card className="p-6 text-center border border-gray-200 shadow-sm">
          <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <Target className="w-6 h-6 text-purple-600" />
          </div>
          <div className="text-sm font-medium text-gray-900 mb-1">Recommended Path</div>
          <p className="text-sm text-gray-700 font-light">{assessmentResults.recommendedPath}</p>
          <p className="text-xs text-gray-500 mt-1">{assessmentResults.estimatedTimeframe}</p>
        </Card>
      </div>

      <Card className="p-6 border border-gray-200 shadow-sm">
        <h3 className="text-lg font-medium text-gray-900 mb-4">Personalized Recommendations</h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <h4 className="font-medium text-green-700 mb-3 flex items-center">
              <CheckCircle className="w-4 h-4 mr-2" />
              Continue Building On
            </h4>
            <ul className="space-y-2">
              {assessmentResults.topSkills.map((skill, idx) => (
                <li key={idx} className="text-sm text-gray-700 font-light flex items-start">
                  <div className="w-1.5 h-1.5 bg-green-600 rounded-full mt-2 mr-3 flex-shrink-0" />
                  {skill} - You're performing well here
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-medium text-blue-700 mb-3 flex items-center">
              <Target className="w-4 h-4 mr-2" />
              Focus Areas for Growth
            </h4>
            <ul className="space-y-2">
              {assessmentResults.improvementAreas.map((area, idx) => (
                <li key={idx} className="text-sm text-gray-700 font-light flex items-start">
                  <div className="w-1.5 h-1.5 bg-blue-600 rounded-full mt-2 mr-3 flex-shrink-0" />
                  {area} - High impact for career growth
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-6 pt-6 border-t border-gray-200">
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              size="lg"
              className="bg-black text-white hover:bg-gray-800 px-8 py-3"
              onClick={onCreatePath}
            >
              Create My Learning Path
              <ArrowRight className="ml-2 w-4 h-4" />
            </Button>
            <Button
              variant="outline"
              size="lg"
              className="border-gray-300 text-gray-700 hover:bg-gray-50 px-8 py-3"
              onClick={onRetakeAssessment}
            >
              Retake Assessment
            </Button>
          </div>
        </div>
      </Card>
    </div>
  );
};

export default AssessmentResults;
