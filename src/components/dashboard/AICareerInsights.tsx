
import React, { useState, useEffect } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import InsightsHeader from './ai-insights/InsightsHeader';
import CareerScoreCard from './ai-insights/CareerScoreCard';
import InsightsList from './ai-insights/InsightsList';
import LoadingState from './ai-insights/LoadingState';

interface CareerInsight {
  id: string;
  type: 'skill-gap' | 'opportunity' | 'recommendation' | 'achievement';
  title: string;
  description: string;
  actionText?: string;
  priority: 'high' | 'medium' | 'low';
  category: string;
}

interface AICareerInsightsProps {
  userProfile?: {
    skills: string[];
    experience: string;
    goals: string[];
  };
}

const AICareerInsights: React.FC<AICareerInsightsProps> = ({ userProfile }) => {
  const [insights, setInsights] = useState<CareerInsight[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [careerScore, setCareerScore] = useState(0);

  const generateInsights = async () => {
    setIsLoading(true);
    
    // Simulate AI analysis
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    const mockInsights: CareerInsight[] = [
      {
        id: '1',
        type: 'skill-gap',
        title: 'Cloud Computing Skills Needed',
        description: 'AWS or Azure certification could boost your salary by 25% in your target role',
        actionText: 'Start Learning',
        priority: 'high',
        category: 'Skills'
      },
      {
        id: '2',
        type: 'opportunity',
        title: 'High Demand in Your Area',
        description: 'React developers are in high demand with 40% more job openings this quarter',
        actionText: 'View Jobs',
        priority: 'medium',
        category: 'Market'
      },
      {
        id: '3',
        type: 'recommendation',
        title: 'Network Expansion',
        description: 'Connecting with 5 more senior developers could unlock 3x more opportunities',
        actionText: 'Find Contacts',
        priority: 'medium',
        category: 'Networking'
      },
      {
        id: '4',
        type: 'achievement',
        title: 'Portfolio Impact',
        description: 'Your recent projects show strong full-stack capabilities - highlight these more',
        actionText: 'Update Portfolio',
        priority: 'low',
        category: 'Branding'
      }
    ];
    
    setInsights(mockInsights);
    setCareerScore(78);
    setIsLoading(false);
  };

  useEffect(() => {
    generateInsights();
  }, [userProfile]);

  return (
    <Card className="border-purple-200 bg-gradient-to-br from-purple-50/50 to-blue-50/30">
      <div className="p-6">
        <InsightsHeader isLoading={isLoading} />

        {!isLoading && careerScore > 0 && (
          <CareerScoreCard score={careerScore} />
        )}

        {!isLoading && insights.length > 0 && (
          <InsightsList insights={insights} />
        )}

        {isLoading && <LoadingState />}

        <div className="mt-6 pt-4 border-t border-gray-200">
          <Button
            variant="outline"
            size="sm"
            onClick={generateInsights}
            className="w-full text-purple-600 border-purple-200 hover:bg-purple-50"
          >
            Refresh Insights
          </Button>
        </div>
      </div>
    </Card>
  );
};

export default AICareerInsights;
