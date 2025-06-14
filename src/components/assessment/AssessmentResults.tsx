
import React from 'react';
import AssessmentOverview from './AssessmentOverview';
import SkillResultCard from './SkillResultCard';
import NextStepsCard from './NextStepsCard';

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
  return (
    <div className="max-w-4xl mx-auto space-y-8">
      {/* Overall Summary */}
      <AssessmentOverview
        overallScore={overallScore}
        industryPercentile={industryPercentile}
        assessmentType={assessmentType}
        onRetakeAssessment={onRetakeAssessment}
      />

      {/* Individual Skill Results */}
      <div className="space-y-6">
        <h3 className="text-2xl font-light text-gray-900">Detailed Skill Analysis</h3>
        
        {skillResults.map((skill, index) => (
          <SkillResultCard key={index} skill={skill} />
        ))}
      </div>

      {/* Next Steps */}
      <NextStepsCard />
    </div>
  );
};

export default AssessmentResults;
