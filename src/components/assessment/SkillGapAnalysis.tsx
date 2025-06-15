
import React from 'react';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { TrendingUp, AlertTriangle, CheckCircle, Target } from 'lucide-react';

interface SkillGapAnalysisProps {
  careerGoals: string[];
  currentSkills: string[];
  technicalSkills: any;
  certifications: string[];
}

const SkillGapAnalysis: React.FC<SkillGapAnalysisProps> = ({
  careerGoals,
  currentSkills,
  technicalSkills,
  certifications
}) => {
  // Mock skill gap analysis - in real app this would come from AI analysis
  const skillGaps = [
    { skill: 'Python Programming', required: true, current: false, priority: 'high' },
    { skill: 'Machine Learning', required: true, current: false, priority: 'high' },
    { skill: 'Data Visualization', required: true, current: true, priority: 'medium' },
    { skill: 'SQL', required: true, current: true, priority: 'low' },
    { skill: 'Communication', required: true, current: true, priority: 'medium' }
  ];

  const strengthAreas = skillGaps.filter(gap => gap.current);
  const gapAreas = skillGaps.filter(gap => !gap.current);
  const overallMatch = (strengthAreas.length / skillGaps.length) * 100;

  return (
    <div className="space-y-6">
      <Card className="p-6 bg-gradient-to-r from-blue-50 to-purple-50 border-blue-200">
        <div className="space-y-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-blue-500 rounded-full flex items-center justify-center">
              <Target className="w-5 h-5 text-white" />
            </div>
            <div>
              <h3 className="text-xl font-semibold text-gray-900">Skill Gap Analysis</h3>
              <p className="text-gray-600">Based on your career goals: {careerGoals.join(', ')}</p>
            </div>
          </div>

          <div className="bg-white/70 rounded-lg p-4 border border-blue-200">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-gray-700">Overall Skills Match</span>
              <span className="text-sm font-semibold text-blue-600">{Math.round(overallMatch)}%</span>
            </div>
            <Progress value={overallMatch} className="h-3" />
          </div>
        </div>
      </Card>

      <div className="grid md:grid-cols-2 gap-6">
        {/* Strength Areas */}
        <Card className="p-6 bg-green-50 border-green-200">
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <CheckCircle className="w-5 h-5 text-green-600" />
              <h4 className="font-semibold text-green-900">Your Strengths</h4>
            </div>
            <div className="space-y-2">
              {strengthAreas.map((skill, index) => (
                <div key={index} className="flex items-center justify-between p-2 bg-green-100 rounded">
                  <span className="text-green-800">{skill.skill}</span>
                  <Badge variant="secondary" className="bg-green-200 text-green-800">
                    Match
                  </Badge>
                </div>
              ))}
            </div>
          </div>
        </Card>

        {/* Gap Areas */}
        <Card className="p-6 bg-orange-50 border-orange-200">
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <AlertTriangle className="w-5 h-5 text-orange-600" />
              <h4 className="font-semibold text-orange-900">Areas to Strengthen</h4>
            </div>
            <div className="space-y-2">
              {gapAreas.map((skill, index) => (
                <div key={index} className="flex items-center justify-between p-2 bg-orange-100 rounded">
                  <span className="text-orange-800">{skill.skill}</span>
                  <Badge variant="outline" className={`border-${skill.priority === 'high' ? 'red' : skill.priority === 'medium' ? 'orange' : 'yellow'}-400 text-${skill.priority === 'high' ? 'red' : skill.priority === 'medium' ? 'orange' : 'yellow'}-700`}>
                    {skill.priority} priority
                  </Badge>
                </div>
              ))}
            </div>
          </div>
        </Card>
      </div>

      <Card className="p-6 bg-gradient-to-r from-purple-50 to-pink-50 border-purple-200">
        <div className="space-y-4">
          <div className="flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-purple-600" />
            <h4 className="font-semibold text-purple-900">Recommended Learning Path</h4>
          </div>
          <p className="text-purple-700">
            Based on your skill gaps, we recommend focusing on Python Programming and Machine Learning first, 
            as these are high-priority skills for your career goals. You can leverage your existing strengths 
            in Data Visualization and SQL to accelerate your learning.
          </p>
        </div>
      </Card>
    </div>
  );
};

export default SkillGapAnalysis;
