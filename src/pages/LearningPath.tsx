
import React, { useState } from 'react';
import LearningPathEmptyState from '@/components/learning-path/LearningPathEmptyState';
import ProgressTracker from '@/components/learning-path/ProgressTracker';
import LearningPathModule from '@/components/learning-path/LearningPathModule';
import AssessmentResults from '@/components/learning-path/AssessmentResults';
import InspireMeSection from '@/components/learning-path/InspireMeSection';
import ExploreNewSection from '@/components/learning-path/ExploreNewSection';
import PageTagline from '@/components/common/PageTagline';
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
  CheckCircle
} from 'lucide-react';

const LearningPath = () => {
  const [hasCompletedAssessment, setHasCompletedAssessment] = useState(false);
  const [showModules, setShowModules] = useState(false);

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
      value: '0/3',
      color: 'text-blue-600'
    },
    {
      icon: Clock,
      label: 'Study Time',
      value: '0 hrs',
      color: 'text-green-600'
    },
    {
      icon: Trophy,
      label: 'Achievements',
      value: '0',
      color: 'text-purple-600'
    },
    {
      icon: Target,
      label: 'Current Streak',
      value: '0 days',
      color: 'text-orange-600'
    }
  ];

  return (
    <div className="space-y-8">
      <PageTagline />
      
      {!hasCompletedAssessment ? (
        <LearningPathEmptyState onTakeAssessment={handleTakeAssessment} />
      ) : (
        <div className="space-y-8">
          {/* Header */}
          <div className="text-center space-y-4">
            <h1 className="text-4xl font-light text-gray-900">Your Learning Journey</h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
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
                <Card key={index} className="p-6 text-center border border-gray-200 hover:shadow-md transition-shadow">
                  <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-3">
                    <Icon className={`w-6 h-6 ${stat.color}`} />
                  </div>
                  <div className="text-2xl font-bold text-gray-900 mb-1">{stat.value}</div>
                  <div className="text-sm text-gray-600">{stat.label}</div>
                </Card>
              );
            })}
          </div>

          <ProgressTracker 
            totalLessons={54}
            completedLessons={0}
            currentStreak={0}
            weeklyGoal={10}
            weeklyProgress={0}
          />

          {/* Learning Modules */}
          {showModules && (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <h2 className="text-2xl font-light text-gray-900">Your Learning Modules</h2>
                <Badge variant="secondary" className="bg-blue-50 text-blue-800">
                  {mockAssessmentResults.recommendedPath}
                </Badge>
              </div>
              
              {mockModules.map((module) => (
                <LearningPathModule key={module.id} module={module} />
              ))}
            </div>
          )}

          <InspireMeSection />
          <ExploreNewSection />

          {/* Achievement Gallery */}
          <Card className="p-8 bg-gradient-to-r from-purple-50 to-pink-50 border-purple-200">
            <div className="text-center space-y-6">
              <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto">
                <Award className="w-8 h-8 text-purple-600" />
              </div>
              <div>
                <h3 className="text-2xl font-semibold text-gray-900 mb-2">Achievement Gallery</h3>
                <p className="text-gray-600 max-w-2xl mx-auto">
                  Complete modules and challenges to unlock achievements and showcase your progress
                </p>
              </div>
              <div className="text-center py-8">
                <div className="text-gray-500 mb-4">No achievements yet</div>
                <p className="text-sm text-gray-400">Start learning to earn your first achievement!</p>
              </div>
            </div>
          </Card>
        </div>
      )}
    </div>
  );
};

export default LearningPath;
