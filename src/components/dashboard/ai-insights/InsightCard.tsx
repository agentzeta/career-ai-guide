
import React from 'react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { ChevronRight } from 'lucide-react';

interface InsightCardProps {
  insight: {
    id: string;
    type: 'skill-gap' | 'opportunity' | 'recommendation' | 'achievement';
    title: string;
    description: string;
    actionText?: string;
    priority: 'high' | 'medium' | 'low';
    category: string;
  };
  icon: React.ReactNode;
  priorityColor: string;
}

const InsightCard: React.FC<InsightCardProps> = ({ insight, icon, priorityColor }) => {
  return (
    <div className={`p-4 border-l-4 rounded-r-lg ${priorityColor} border border-gray-200`}>
      <div className="flex items-start justify-between">
        <div className="flex items-start gap-3 flex-1">
          <div className="p-2 rounded-lg bg-white shadow-sm">
            {icon}
          </div>
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-1">
              <h4 className="font-medium text-gray-900">{insight.title}</h4>
              <Badge variant="outline" className="text-xs">
                {insight.category}
              </Badge>
            </div>
            <p className="text-sm text-gray-600 mb-3">{insight.description}</p>
            {insight.actionText && (
              <Button
                variant="ghost"
                size="sm"
                className="text-purple-600 hover:text-purple-700 hover:bg-purple-100 h-8 px-3 text-sm"
              >
                {insight.actionText}
                <ChevronRight className="w-4 h-4 ml-1" />
              </Button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default InsightCard;
