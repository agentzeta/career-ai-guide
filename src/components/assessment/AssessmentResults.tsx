
import React from 'react';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Link } from 'react-router-dom';
import { 
  Trophy, 
  TrendingUp, 
  Target, 
  Users, 
  Star,
  Download,
  Share2,
  RotateCcw,
  BookOpen,
  Briefcase
} from 'lucide-react';

interface SkillResult {
  name: string;
  score: number;
  industryPercentile: number;
  summary: string;
  strengths: string[];
  improvements: string[];
}

interface AssessmentResultsProps {
  overallScore: number;
  industryPercentile: number;
  skillResults: SkillResult[];
  assessmentType: string;
  onRetakeAssessment: () => void;
}

const AssessmentResults: React.FC<AssessmentResultsProps> = ({
  overallScore,
  industryPercentile,
  skillResults,
  assessmentType,
  onRetakeAssessment
}) => {
  const getScoreColor = (score: number) => {
    if (score >= 80) return 'text-green-600';
    if (score >= 60) return 'text-yellow-600';
    return 'text-red-600';
  };

  const getPercentileMessage = (percentile: number) => {
    if (percentile >= 90) return 'Exceptional - Top 10%';
    if (percentile >= 75) return 'Strong - Top 25%';
    if (percentile >= 50) return 'Average - Top 50%';
    if (percentile >= 25) return 'Below Average - Top 75%';
    return 'Needs Improvement - Bottom 25%';
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      {/* Overall Summary */}
      <Card className="p-8 border border-gray-200 shadow-sm">
        <div className="text-center mb-8">
          <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <Trophy className="w-10 h-10 text-gray-600" />
          </div>
          <h2 className="text-3xl font-light text-gray-900 mb-2">Assessment Complete</h2>
          <p className="text-lg text-gray-600 font-light">
            Your comprehensive skill evaluation for {assessmentType}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="text-center p-6 border border-gray-200 rounded-lg">
            <div className={`text-3xl font-light mb-2 ${getScoreColor(overallScore)}`}>
              {overallScore}%
            </div>
            <p className="text-sm text-gray-600 font-light">Overall Score</p>
          </div>
          
          <div className="text-center p-6 border border-gray-200 rounded-lg">
            <div className="text-3xl font-light text-blue-600 mb-2">
              {industryPercentile}th
            </div>
            <p className="text-sm text-gray-600 font-light">Industry Percentile</p>
          </div>
          
          <div className="text-center p-6 border border-gray-200 rounded-lg">
            <Badge className="mb-2 bg-gray-100 text-gray-900 border-gray-300">
              {getPercentileMessage(industryPercentile)}
            </Badge>
            <p className="text-sm text-gray-600 font-light">Performance Level</p>
          </div>
        </div>

        <div className="bg-gray-50 p-6 rounded-lg">
          <h3 className="text-lg font-medium text-gray-900 mb-3">Overall Assessment Summary</h3>
          <p className="text-gray-700 font-light leading-relaxed">
            Based on your assessment responses, you demonstrate {overallScore >= 80 ? 'strong' : overallScore >= 60 ? 'moderate' : 'developing'} 
            competency in the evaluated skill areas. Your performance places you in the {industryPercentile}th percentile 
            compared to other candidates in this field. {overallScore >= 75 ? 'You show particular strength in key areas that are highly valued by employers.' : 'Focus on the improvement areas highlighted below to enhance your competitive position.'}
          </p>
        </div>

        <div className="flex justify-center space-x-4 mt-8">
          <Button variant="outline" className="border-gray-300">
            <Download size={16} className="mr-2" />
            Download Report
          </Button>
          <Button variant="outline" className="border-gray-300">
            <Share2 size={16} className="mr-2" />
            Share Results
          </Button>
          <Button onClick={onRetakeAssessment} className="bg-black text-white hover:bg-gray-800">
            <RotateCcw size={16} className="mr-2" />
            Retake Assessment
          </Button>
        </div>
      </Card>

      {/* Individual Skill Results */}
      <div className="space-y-6">
        <h3 className="text-2xl font-light text-gray-900">Detailed Skill Analysis</h3>
        
        {skillResults.map((skill, index) => (
          <Card key={index} className="p-6 border border-gray-200 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <h4 className="text-xl font-medium text-gray-900">{skill.name}</h4>
              <div className="flex items-center space-x-4">
                <div className="text-right">
                  <div className={`text-2xl font-light ${getScoreColor(skill.score)}`}>
                    {skill.score}%
                  </div>
                  <div className="text-sm text-gray-600 font-light">
                    {skill.industryPercentile}th percentile
                  </div>
                </div>
              </div>
            </div>

            <Progress value={skill.score} className="h-2 mb-6" />

            <div className="space-y-6">
              <div>
                <h5 className="font-medium text-gray-900 mb-2">Assessment Summary</h5>
                <p className="text-gray-700 font-light leading-relaxed">{skill.summary}</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h5 className="font-medium text-gray-900 mb-3 flex items-center">
                    <Star className="w-4 h-4 text-green-600 mr-2" />
                    Key Strengths
                  </h5>
                  <ul className="space-y-2">
                    {skill.strengths.map((strength, idx) => (
                      <li key={idx} className="text-sm text-gray-700 font-light flex items-start">
                        <div className="w-1.5 h-1.5 bg-green-600 rounded-full mt-2 mr-3 flex-shrink-0" />
                        {strength}
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h5 className="font-medium text-gray-900 mb-3 flex items-center">
                    <Target className="w-4 h-4 text-blue-600 mr-2" />
                    Areas for Improvement
                  </h5>
                  <ul className="space-y-2">
                    {skill.improvements.map((improvement, idx) => (
                      <li key={idx} className="text-sm text-gray-700 font-light flex items-start">
                        <div className="w-1.5 h-1.5 bg-blue-600 rounded-full mt-2 mr-3 flex-shrink-0" />
                        {improvement}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </Card>
        ))}
      </div>

      {/* Next Steps */}
      <Card className="p-6 border border-gray-200 shadow-sm">
        <h3 className="text-xl font-medium text-gray-900 mb-4 flex items-center">
          <TrendingUp className="w-5 h-5 text-blue-600 mr-2" />
          Recommended Next Steps
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Link to="/learning-path">
            <Button className="bg-black text-white hover:bg-gray-800 h-auto p-4 justify-start w-full">
              <div className="text-left">
                <div className="font-medium flex items-center">
                  <BookOpen className="w-4 h-4 mr-2" />
                  Create Learning Path
                </div>
                <div className="text-sm opacity-80 font-light">Get personalized skill development plan</div>
              </div>
            </Button>
          </Link>
          <Link to="/jobs">
            <Button variant="outline" className="border-gray-300 h-auto p-4 justify-start w-full">
              <div className="text-left">
                <div className="font-medium flex items-center">
                  <Briefcase className="w-4 h-4 mr-2" />
                  Browse Job Opportunities
                </div>
                <div className="text-sm text-gray-600 font-light">Find roles that match your skills</div>
              </div>
            </Button>
          </Link>
        </div>
      </Card>
    </div>
  );
};

export default AssessmentResults;
