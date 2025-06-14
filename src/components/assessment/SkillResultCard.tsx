
import React from 'react';
import { Card } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Star, Target } from 'lucide-react';

interface SkillResult {
  name: string;
  score: number;
  industryPercentile: number;
  summary: string;
  strengths: string[];
  improvements: string[];
}

interface SkillResultCardProps {
  skill: SkillResult;
}

const SkillResultCard: React.FC<SkillResultCardProps> = ({ skill }) => {
  const getScoreColor = (score: number) => {
    if (score >= 80) return 'text-green-600';
    if (score >= 60) return 'text-yellow-600';
    return 'text-red-600';
  };

  return (
    <Card className="p-6 border border-gray-200 shadow-sm">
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
  );
};

export default SkillResultCard;
