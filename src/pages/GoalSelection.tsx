
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  FileText, 
  Briefcase, 
  BookOpen, 
  Users, 
  Target,
  TrendingUp,
  Clock,
  ArrowRight
} from 'lucide-react';

const GoalSelection = () => {
  const navigate = useNavigate();
  const [selectedGoals, setSelectedGoals] = useState<string[]>([]);

  const goals = [
    {
      id: 'resume',
      title: 'Build/Update Resume',
      description: 'Create a professional resume with AI assistance',
      icon: FileText,
      color: 'blue',
      route: '/resume-builder',
      timeEstimate: '15-30 min'
    },
    {
      id: 'jobs',
      title: 'Find Job Opportunities',
      description: 'Browse and apply to relevant job positions',
      icon: Briefcase,
      color: 'green',
      route: '/jobs',
      timeEstimate: '30+ min'
    },
    {
      id: 'learning',
      title: 'Create Learning Path',
      description: 'Build a personalized skill development plan',
      icon: BookOpen,
      color: 'purple',
      route: '/learning-path',
      timeEstimate: '20-40 min'
    },
    {
      id: 'interview',
      title: 'Practice Interviews',
      description: 'Improve your interview skills with AI practice',
      icon: Users,
      color: 'orange',
      route: '/interview',
      timeEstimate: '15-25 min'
    }
  ];

  const quickActions = [
    {
      id: 'skills-assessment',
      title: 'Complete Skills Assessment',
      description: 'Get insights into your current capabilities',
      icon: Target,
      route: '/skills'
    },
    {
      id: 'dashboard',
      title: 'Explore Dashboard',
      description: 'See your career development overview',
      icon: TrendingUp,
      route: '/dashboard'
    }
  ];

  const handleGoalSelect = (goalId: string) => {
    setSelectedGoals(prev => 
      prev.includes(goalId) 
        ? prev.filter(id => id !== goalId)
        : [...prev, goalId]
    );
  };

  const handleGetStarted = () => {
    if (selectedGoals.length > 0) {
      const firstGoal = goals.find(goal => selectedGoals.includes(goal.id));
      if (firstGoal) {
        navigate(firstGoal.route);
      }
    } else {
      navigate('/dashboard');
    }
  };

  const getColorClasses = (color: string) => {
    switch (color) {
      case 'blue': return 'border-blue-200 hover:border-blue-300 hover:bg-blue-50';
      case 'green': return 'border-green-200 hover:border-green-300 hover:bg-green-50';
      case 'purple': return 'border-purple-200 hover:border-purple-300 hover:bg-purple-50';
      case 'orange': return 'border-orange-200 hover:border-orange-300 hover:bg-orange-50';
      default: return 'border-gray-200 hover:border-gray-300 hover:bg-gray-50';
    }
  };

  const getIconColor = (color: string) => {
    switch (color) {
      case 'blue': return 'text-blue-600';
      case 'green': return 'text-green-600';
      case 'purple': return 'text-purple-600';
      case 'orange': return 'text-orange-600';
      default: return 'text-gray-600';
    }
  };

  return (
    <div className="min-h-screen bg-white flex items-center justify-center p-4">
      <div className="w-full max-w-4xl">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-light text-gray-900 mb-4">
            What would you like to achieve today?
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Choose your focus areas to get personalized recommendations and start making progress on your career goals.
          </p>
        </div>

        {/* Main Goals */}
        <div className="mb-12">
          <h2 className="text-xl font-medium text-gray-900 mb-6">Primary Goals</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {goals.map((goal) => {
              const IconComponent = goal.icon;
              const isSelected = selectedGoals.includes(goal.id);
              
              return (
                <Card 
                  key={goal.id}
                  className={`
                    p-6 cursor-pointer transition-all duration-200 border-2
                    ${isSelected 
                      ? 'border-black bg-black text-white' 
                      : `${getColorClasses(goal.color)} text-gray-900`
                    }
                  `}
                  onClick={() => handleGoalSelect(goal.id)}
                >
                  <div className="flex items-start gap-4">
                    <div className={`
                      w-12 h-12 rounded-lg flex items-center justify-center
                      ${isSelected 
                        ? 'bg-white/20 text-white' 
                        : `bg-${goal.color}-100`
                      }
                    `}>
                      <IconComponent 
                        className={`w-6 h-6 ${isSelected ? 'text-white' : getIconColor(goal.color)}`} 
                      />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <h3 className="font-medium">{goal.title}</h3>
                        <Badge 
                          variant="outline" 
                          className={`
                            text-xs flex items-center gap-1
                            ${isSelected 
                              ? 'border-white/50 text-white' 
                              : 'border-gray-300 text-gray-600'
                            }
                          `}
                        >
                          <Clock className="w-3 h-3" />
                          {goal.timeEstimate}
                        </Badge>
                      </div>
                      <p className={`text-sm ${isSelected ? 'text-white/80' : 'text-gray-600'}`}>
                        {goal.description}
                      </p>
                    </div>
                  </div>
                </Card>
              );
            })}
          </div>
        </div>

        {/* Quick Actions */}
        <div className="mb-12">
          <h2 className="text-xl font-medium text-gray-900 mb-6">Quick Actions</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {quickActions.map((action) => {
              const IconComponent = action.icon;
              
              return (
                <Card 
                  key={action.id}
                  className="p-4 cursor-pointer transition-all duration-200 border border-gray-200 hover:border-gray-300 hover:bg-gray-50"
                  onClick={() => navigate(action.route)}
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center">
                      <IconComponent className="w-5 h-5 text-gray-600" />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-medium text-gray-900">{action.title}</h3>
                      <p className="text-sm text-gray-600">{action.description}</p>
                    </div>
                    <ArrowRight className="w-4 h-4 text-gray-400" />
                  </div>
                </Card>
              );
            })}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button
            onClick={handleGetStarted}
            className="bg-black text-white hover:bg-gray-800 px-8 py-3"
          >
            {selectedGoals.length > 0 ? 'Get Started' : 'Explore Dashboard'}
            <ArrowRight className="w-4 h-4 ml-2" />
          </Button>
          
          <Button
            variant="outline"
            onClick={() => navigate('/dashboard')}
            className="border-gray-300 px-8 py-3"
          >
            Skip for Now
          </Button>
        </div>

        {selectedGoals.length > 0 && (
          <div className="mt-6 text-center">
            <p className="text-sm text-gray-600">
              You can always access other features from your dashboard
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default GoalSelection;
