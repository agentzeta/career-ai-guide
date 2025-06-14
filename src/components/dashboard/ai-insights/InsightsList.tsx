
import React from 'react';
import InsightCard from './InsightCard';
import { 
  BookOpen, 
  TrendingUp, 
  Lightbulb, 
  Award,
  Target
} from 'lucide-react';

interface CareerInsight {
  id: string;
  type: 'skill-gap' | 'opportunity' | 'recommendation' | 'achievement';
  title: string;
  description: string;
  actionText?: string;
  priority: 'high' | 'medium' | 'low';
  category: string;
}

interface InsightsListProps {
  insights: CareerInsight[];
}

const InsightsList: React.FC<InsightsListProps> = ({ insights }) => {
  const getInsightIcon = (type: string) => {
    switch (type) {
      case 'skill-gap': return <BookOpen className="w-5 h-5" />;
      case 'opportunity': return <TrendingUp className="w-5 h-5" />;
      case 'recommendation': return <Lightbulb className="w-5 h-5" />;
      case 'achievement': return <Award className="w-5 h-5" />;
      default: return <Target className="w-5 h-5" />;
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'border-l-rose-400 bg-rose-50';
      case 'medium': return 'border-l-amber-400 bg-amber-50';
      case 'low': return 'border-l-emerald-400 bg-emerald-50';
      default: return 'border-l-gray-400 bg-gray-50';
    }
  };

  return (
    <div className="space-y-4">
      {insights.map((insight) => (
        <InsightCard
          key={insight.id}
          insight={insight}
          icon={getInsightIcon(insight.type)}
          priorityColor={getPriorityColor(insight.priority)}
        />
      ))}
    </div>
  );
};

export default InsightsList;
