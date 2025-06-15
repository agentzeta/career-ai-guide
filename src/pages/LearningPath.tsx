
import React, { useState, useEffect } from 'react';
import LearningPathEmptyState from '@/components/learning-path/LearningPathEmptyState';
import ProgressTracker from '@/components/learning-path/ProgressTracker';
import LearningPathModule from '@/components/learning-path/LearningPathModule';
import AssessmentResults from '@/components/learning-path/AssessmentResults';
import InspireMeSection from '@/components/learning-path/InspireMeSection';
import ExploreNewSection from '@/components/learning-path/ExploreNewSection';
import PageTagline from '@/components/common/PageTagline';
import { useAIOrchestrator } from '@/hooks/useAIOrchestrator';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { 
  BookOpen, 
  Target, 
  Trophy, 
  Users, 
  Clock, 
  Star,
  TrendingUp,
  Award,
  CheckCircle,
  Brain,
  Zap,
  Calendar,
  BarChart3
} from 'lucide-react';

const LearningPath = () => {
  const [hasCompletedAssessment, setHasCompletedAssessment] = useState(true);
  const [showModules, setShowModules] = useState(true);
  const [aiRecommendations, setAiRecommendations] = useState({
    focusArea: 'Loading AI recommendations...',
    nextSteps: 'Loading AI recommendations...'
  });

  const { analyzeSkills, loading } = useAIOrchestrator();

  // Generate AI recommendations based on mock assessment data
  useEffect(() => {
    const generateRecommendations = async () => {
      if (hasCompletedAssessment) {
        try {
          const mockUserProgress = {
            currentSkills: ['JavaScript basics', 'HTML/CSS', 'React components'],
            strugglingAreas: ['async programming', 'array methods', 'state management'],
            completedLessons: ['Variables and Functions', 'DOM Manipulation'],
            timeSpent: '42 hours',
            recentActivity: 'JavaScript fundamentals module'
          };

          const result = await analyzeSkills(mockUserProgress, 'web-development');
          
          if (result.analysis) {
            // Parse AI response to extract focus area and next steps
            const analysis = result.analysis;
            const focusMatch = analysis.match(/focus.*?:(.*?)(?:\n|next|$)/i);
            const nextMatch = analysis.match(/next.*?:(.*?)(?:\n|focus|$)/i);
            
            setAiRecommendations({
              focusArea: focusMatch ? focusMatch[1].trim() : 'Continue practicing JavaScript array methods and async programming concepts for stronger foundations.',
              nextSteps: nextMatch ? nextMatch[1].trim() : 'Explore React Hooks in depth, particularly useState and useEffect, to build more dynamic applications.'
            });
          }
        } catch (error) {
          console.error('Failed to generate AI recommendations:', error);
          setAiRecommendations({
            focusArea: 'Focus on strengthening JavaScript fundamentals, particularly async programming and array manipulation.',
            nextSteps: 'Consider advancing to React Hooks and state management patterns after completing current modules.'
          });
        }
      }
    };

    generateRecommendations();
  }, [hasCompletedAssessment, analyzeSkills]);

  const handleTakeAssessment = () => {
    console.log('Taking assessment...');
    // Navigate to assessment page or start assessment
  };

  const handleCreatePath = () => {
    console.log('Creating learning path...');
    setHasCompletedAssessment(true);
    setShowModules(true);
  };

  const handleRetakeAssessment = () => {
    console.log('Retaking assessment...');
    setHasCompletedAssessment(false);
    setShowModules(false);
  };

  // Mock data for demonstration
  const mockAssessmentResults = {
    overallScore: 78,
    industryPercentile: 85,
    topSkills: ['JavaScript', 'React', 'Problem Solving'],
    improvementAreas: ['System Design', 'Database Management', 'DevOps'],
    recommendedPath: 'Full Stack Development',
    estimatedTimeframe: '6-8 months'
  };

  const mockModules = [
    {
      id: 1,
      title: 'JavaScript Fundamentals',
      description: 'Master the core concepts of JavaScript programming',
      status: 'in-progress' as const,
      duration: '4 weeks',
      lessons: 12,
      progress: 65
    },
    {
      id: 2,
      title: 'React Development',
      description: 'Build modern web applications with React',
      status: 'locked' as const,
      duration: '6 weeks',
      lessons: 18,
      progress: 0
    },
    {
      id: 3,
      title: 'Backend Development',
      description: 'Learn server-side programming and APIs',
      status: 'locked' as const,
      duration: '8 weeks',
      lessons: 24,
      progress: 0
    }
  ];

  const learningStats = [
    {
      icon: BookOpen,
      label: 'Modules Completed',
      value: '1/3',
      color: 'text-blue-600'
    },
    {
      icon: Clock,
      label: 'Study Time',
      value: '42 hrs',
      color: 'text-emerald-600'
    },
    {
      icon: Trophy,
      label: 'Achievements',
      value: '3',
      color: 'text-purple-600'
    },
    {
      icon: Target,
      label: 'Current Streak',
      value: '7 days',
      color: 'text-orange-600'
    }
  ];

  const weeklyGoals = [
    { day: 'Mon', completed: true, lessons: 2 },
    { day: 'Tue', completed: true, lessons: 1 },
    { day: 'Wed', completed: false, lessons: 0 },
    { day: 'Thu', completed: false, lessons: 0 },
    { day: 'Fri', completed: false, lessons: 0 },
    { day: 'Sat', completed: false, lessons: 0 },
    { day: 'Sun', completed: false, lessons: 0 }
  ];

  const achievements = [
    {
      id: 1,
      title: 'First Steps',
      description: 'Complete your first lesson',
      icon: Star,
      earned: true,
      date: '2 days ago'
    },
    {
      id: 2,
      title: 'Week Warrior',
      description: 'Complete 7 consecutive days of learning',
      icon: Calendar,
      earned: true,
      date: '1 day ago'
    },
    {
      id: 3,
      title: 'Module Master',
      description: 'Complete your first learning module',
      icon: Trophy,
      earned: false,
      date: null
    }
  ];

  return (
    <div className="space-y-12">
      <PageTagline />
      
      {!hasCompletedAssessment ? (
        <LearningPathEmptyState onTakeAssessment={handleTakeAssessment} />
      ) : (
        <div className="space-y-12">
          {/* Header */}
          <div className="text-center space-y-6">
            <h1 className="text-5xl font-light text-slate-900">Your Learning Journey</h1>
            <p className="text-xl text-slate-600 font-light max-w-3xl mx-auto leading-relaxed">
              Personalized learning path based on your assessment results and career goals
            </p>
          </div>

          <AssessmentResults 
            assessmentResults={mockAssessmentResults}
            onCreatePath={handleCreatePath}
            onRetakeAssessment={handleRetakeAssessment}
          />

          {/* Learning Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {learningStats.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <Card key={index} className="p-6 text-center border border-slate-200 hover:shadow-md transition-all shadow-sm">
                  <div className="w-12 h-12 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Icon className={`w-6 h-6 ${stat.color}`} />
                  </div>
                  <div className="text-2xl font-light text-slate-900 mb-2">{stat.value}</div>
                  <div className="text-sm text-slate-600 font-light">{stat.label}</div>
                </Card>
              );
            })}
          </div>

          <ProgressTracker 
            totalLessons={54}
            completedLessons={8}
            currentStreak={7}
            weeklyGoal={10}
            weeklyProgress={3}
          />

          {/* Weekly Progress Chart */}
          <Card className="p-8 shadow-sm border-slate-200">
            <div className="flex items-center justify-between mb-8">
              <div className="flex items-center gap-4">
                <BarChart3 className="w-6 h-6 text-blue-600" />
                <h2 className="text-2xl font-light text-slate-900">This Week's Progress</h2>
              </div>
              <Badge variant="secondary" className="bg-blue-50 text-blue-800 font-light px-4 py-2">
                3/10 lessons completed
              </Badge>
            </div>
            
            <div className="grid grid-cols-7 gap-3">
              {weeklyGoals.map((day, index) => (
                <div key={index} className="text-center">
                  <div className={`w-full h-16 mb-3 rounded-xl border-2 flex items-center justify-center font-light text-lg ${
                    day.completed 
                      ? 'bg-emerald-100 border-emerald-300 text-emerald-800' 
                      : 'bg-slate-50 border-slate-200 text-slate-400'
                  }`}>
                    {day.lessons > 0 ? day.lessons : '-'}
                  </div>
                  <div className="text-sm text-slate-600 font-light">{day.day}</div>
                </div>
              ))}
            </div>
          </Card>

          {/* Learning Modules */}
          {showModules && (
            <div className="space-y-8">
              <div className="flex items-center justify-between">
                <h2 className="text-3xl font-light text-slate-900">Your Learning Modules</h2>
                <Badge variant="secondary" className="bg-blue-50 text-blue-800 font-light px-4 py-2">
                  {mockAssessmentResults.recommendedPath}
                </Badge>
              </div>
              
              {mockModules.map((module) => (
                <LearningPathModule key={module.id} module={module} />
              ))}
            </div>
          )}

          {/* AI Recommendations - Now with real AI-generated content */}
          <Card className="p-8 bg-gradient-to-r from-purple-50 to-blue-50 border-purple-200 shadow-sm">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-blue-500 rounded-full flex items-center justify-center">
                <Brain className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="text-2xl font-light text-slate-900">AI Learning Recommendations</h3>
                <p className="text-slate-600 font-light">Personalized suggestions based on your progress</p>
              </div>
            </div>
            
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-white/70 p-6 rounded-xl border border-white/20">
                <div className="flex items-center gap-3 mb-3">
                  <Zap className="w-5 h-5 text-orange-500" />
                  <span className="font-medium text-slate-900">Focus Area</span>
                  {loading && <div className="w-4 h-4 border-2 border-orange-500 border-t-transparent rounded-full animate-spin"></div>}
                </div>
                <p className="text-sm text-slate-700 font-light leading-relaxed">{aiRecommendations.focusArea}</p>
              </div>
              
              <div className="bg-white/70 p-6 rounded-xl border border-white/20">
                <div className="flex items-center gap-3 mb-3">
                  <TrendingUp className="w-5 h-5 text-emerald-500" />
                  <span className="font-medium text-slate-900">Next Steps</span>
                  {loading && <div className="w-4 h-4 border-2 border-emerald-500 border-t-transparent rounded-full animate-spin"></div>}
                </div>
                <p className="text-sm text-slate-700 font-light leading-relaxed">{aiRecommendations.nextSteps}</p>
              </div>
            </div>
          </Card>

          <InspireMeSection />
          <ExploreNewSection />

          {/* Achievement Gallery */}
          <Card className="p-10 bg-gradient-to-r from-purple-50 to-pink-50 border-purple-200 shadow-sm">
            <div className="space-y-8">
              <div className="text-center space-y-4">
                <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto">
                  <Award className="w-8 h-8 text-purple-600" />
                </div>
                <h3 className="text-3xl font-light text-slate-900">Achievement Gallery</h3>
                <p className="text-slate-600 font-light max-w-2xl mx-auto leading-relaxed">
                  Complete modules and challenges to unlock achievements and showcase your progress
                </p>
              </div>
              
              <div className="grid md:grid-cols-3 gap-6">
                {achievements.map((achievement) => {
                  const Icon = achievement.icon;
                  return (
                    <div key={achievement.id} className={`p-6 rounded-xl border-2 transition-all ${
                      achievement.earned 
                        ? 'bg-white border-purple-200 shadow-sm' 
                        : 'bg-slate-50 border-slate-200 opacity-60'
                    }`}>
                      <div className="text-center space-y-4">
                        <div className={`w-12 h-12 rounded-full flex items-center justify-center mx-auto ${
                          achievement.earned ? 'bg-purple-100' : 'bg-slate-200'
                        }`}>
                          <Icon className={`w-6 h-6 ${
                            achievement.earned ? 'text-purple-600' : 'text-slate-400'
                          }`} />
                        </div>
                        <div>
                          <h4 className="font-medium text-slate-900 mb-2">{achievement.title}</h4>
                          <p className="text-sm text-slate-600 font-light leading-relaxed">{achievement.description}</p>
                          {achievement.earned && achievement.date && (
                            <p className="text-xs text-purple-600 mt-3 font-light">Earned {achievement.date}</p>
                          )}
                        </div>
                        {achievement.earned && (
                          <CheckCircle className="w-5 h-5 text-emerald-500 mx-auto" />
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </Card>
        </div>
      )}
    </div>
  );
};

export default LearningPath;
