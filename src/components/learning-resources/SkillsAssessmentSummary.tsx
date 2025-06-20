
import React from 'react';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Brain, TrendingUp, Target, Award } from 'lucide-react';

const SkillsAssessmentSummary = () => {
  const assessmentData = {
    overallScore: 78,
    strengths: [
      "Technical Problem Solving",
      "Communication Skills",
      "Project Management",
      "Adaptability"
    ],
    areasToImprove: [
      "Data Analysis",
      "Leadership",
      "Public Speaking",
      "Machine Learning"
    ],
    recommendations: [
      "Focus on data science fundamentals",
      "Take a leadership development course",
      "Practice presentation skills",
      "Complete ML certification"
    ]
  };

  const getScoreColor = (score: number) => {
    if (score >= 80) return 'text-green-600';
    if (score >= 60) return 'text-yellow-600';
    return 'text-red-600';
  };

  const getScoreBg = (score: number) => {
    if (score >= 80) return 'bg-green-100';
    if (score >= 60) return 'bg-yellow-100';
    return 'bg-red-100';
  };

  return (
    <Card className="p-6 bg-gradient-to-r from-blue-50 to-indigo-50 border-blue-100">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-semibold flex items-center">
          <Brain className="w-6 h-6 mr-2 text-blue-600" />
          Your Skills Assessment Summary
        </h2>
        <Button variant="outline" size="sm">
          Retake Assessment
        </Button>
      </div>

      <div className="grid md:grid-cols-4 gap-6 mb-6">
        <div className={`text-center p-4 rounded-lg ${getScoreBg(assessmentData.overallScore)}`}>
          <div className={`text-3xl font-bold ${getScoreColor(assessmentData.overallScore)}`}>
            {assessmentData.overallScore}%
          </div>
          <p className="text-sm text-gray-600 mt-1">Overall Score</p>
        </div>
        <div className="text-center p-4 bg-green-100 rounded-lg">
          <Award className="w-8 h-8 text-green-600 mx-auto mb-2" />
          <p className="text-lg font-semibold text-green-700">{assessmentData.strengths.length}</p>
          <p className="text-sm text-gray-600">Key Strengths</p>
        </div>
        <div className="text-center p-4 bg-orange-100 rounded-lg">
          <Target className="w-8 h-8 text-orange-600 mx-auto mb-2" />
          <p className="text-lg font-semibold text-orange-700">{assessmentData.areasToImprove.length}</p>
          <p className="text-sm text-gray-600">Areas to Improve</p>
        </div>
        <div className="text-center p-4 bg-purple-100 rounded-lg">
          <TrendingUp className="w-8 h-8 text-purple-600 mx-auto mb-2" />
          <p className="text-lg font-semibold text-purple-700">{assessmentData.recommendations.length}</p>
          <p className="text-sm text-gray-600">Recommendations</p>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <div>
          <h3 className="text-lg font-semibold mb-3 text-green-700">Your Strengths</h3>
          <div className="space-y-2">
            {assessmentData.strengths.map((strength, index) => (
              <Badge key={index} variant="secondary" className="bg-green-100 text-green-700 block w-fit">
                {strength}
              </Badge>
            ))}
          </div>
        </div>
        <div>
          <h3 className="text-lg font-semibold mb-3 text-orange-700">Areas to Improve</h3>
          <div className="space-y-2">
            {assessmentData.areasToImprove.map((area, index) => (
              <Badge key={index} variant="secondary" className="bg-orange-100 text-orange-700 block w-fit">
                {area}
              </Badge>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-6">
        <h3 className="text-lg font-semibold mb-3">AI Recommendations</h3>
        <div className="grid md:grid-cols-2 gap-3">
          {assessmentData.recommendations.map((recommendation, index) => (
            <div key={index} className="flex items-center p-3 bg-white rounded-lg border">
              <Target className="w-5 h-5 text-blue-600 mr-3" />
              <span className="text-sm">{recommendation}</span>
            </div>
          ))}
        </div>
      </div>
    </Card>
  );
};

export default SkillsAssessmentSummary;
