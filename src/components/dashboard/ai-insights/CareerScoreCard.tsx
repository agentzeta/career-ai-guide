
import React from 'react';
import { Progress } from '@/components/ui/progress';

interface CareerScoreCardProps {
  score: number;
}

const CareerScoreCard: React.FC<CareerScoreCardProps> = ({ score }) => {
  const getScoreColor = (score: number) => {
    if (score >= 80) return 'text-emerald-600';
    if (score >= 60) return 'text-amber-600';
    return 'text-rose-600';
  };

  const getScoreMessage = (score: number) => {
    if (score >= 80) return 'Excellent! You\'re well-positioned for your next career move.';
    if (score >= 60) return 'Good progress! A few improvements could accelerate your growth.';
    return 'Focus on key areas to strengthen your career prospects.';
  };

  return (
    <div className="mb-6 p-4 rounded-lg bg-gradient-to-r from-purple-100 to-blue-100 border border-purple-200">
      <div className="flex items-center justify-between mb-2">
        <span className="text-sm font-medium text-gray-700">Career Readiness Score</span>
        <span className={`text-2xl font-bold ${getScoreColor(score)}`}>{score}/100</span>
      </div>
      <Progress value={score} className="h-2 mb-2" />
      <p className="text-xs text-gray-600">
        {getScoreMessage(score)}
      </p>
    </div>
  );
};

export default CareerScoreCard;
