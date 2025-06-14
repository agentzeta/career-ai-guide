
import React, { useState, useEffect } from 'react';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { 
  TrendingUp, 
  Target, 
  Lightbulb, 
  Award,
  BookOpen,
  Briefcase,
  ChevronRight,
  Sparkles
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

  const getScoreColor = (score: number) => {
    if (score >= 80) return 'text-emerald-600';
    if (score >= 60) return 'text-amber-600';
    return 'text-rose-600';
  };

  return (
    <Card className="border-purple-200 bg-gradient-to-br from-purple-50/50 to-blue-50/30">
      <div className="p-6">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <Sparkles className="w-6 h-6 text-purple-600" />
            <h3 className="text-xl font-medium text-gray-900">AI Career Insights</h3>
          </div>
          {isLoading && (
            <div className="flex items-center gap-2 text-sm text-purple-600">
              <div className="animate-spin w-4 h-4 border-2 border-purple-600 border-t-transparent rounded-full"></div>
              Analyzing...
            </div>
          )}
        </div>

        {!isLoading && careerScore > 0 && (
          <div className="mb-6 p-4 rounded-lg bg-gradient-to-r from-purple-100 to-blue-100 border border-purple-200">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-gray-700">Career Readiness Score</span>
              <span className={`text-2xl font-bold ${getScoreColor(careerScore)}`}>{careerScore}/100</span>
            </div>
            <Progress value={careerScore} className="h-2 mb-2" />
            <p className="text-xs text-gray-600">
              {careerScore >= 80 ? 'Excellent! You\'re well-positioned for your next career move.' :
               careerScore >= 60 ? 'Good progress! A few improvements could accelerate your growth.' :
               'Focus on key areas to strengthen your career prospects.'}
            </p>
          </div>
        )}

        {!isLoading && insights.length > 0 && (
          <div className="space-y-4">
            {insights.map((insight) => (
              <div 
                key={insight.id} 
                className={`p-4 border-l-4 rounded-r-lg ${getPriorityColor(insight.priority)} border border-gray-200`}
              >
                <div className="flex items-start justify-between">
                  <div className="flex items-start gap-3 flex-1">
                    <div className="p-2 rounded-lg bg-white shadow-sm">
                      {getInsightIcon(insight.type)}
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
            ))}
          </div>
        )}

        {isLoading && (
          <div className="space-y-4">
            {[1, 2, 3].map((i) => (
              <div key={i} className="p-4 border border-gray-200 rounded-lg animate-pulse">
                <div className="h-5 bg-gray-200 rounded w-3/4 mb-2"></div>
                <div className="h-4 bg-gray-200 rounded w-full mb-2"></div>
                <div className="h-3 bg-gray-200 rounded w-1/4"></div>
              </div>
            ))}
          </div>
        )}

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
