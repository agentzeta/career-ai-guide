import React, { useState } from 'react';
import Navigation from '@/components/Navigation';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  BookOpen, 
  CheckCircle, 
  Clock, 
  Target,
  ArrowRight,
  Play,
  Lock,
  Sparkles
} from 'lucide-react';
import CurriculumBuilder from "@/components/learning-path/CurriculumBuilder";
import ProgressTracker from "@/components/learning-path/ProgressTracker";

const LearningPath = () => {
  const [hasData, setHasData] = useState(false); // This will be determined by actual user data
  const [showCurriculumBuilder, setShowCurriculumBuilder] = useState(false);

  // Mock check for user data - replace with actual data check
  const checkUserData = () => {
    // This would check if user has completed onboarding/assessment
    return hasData;
  };

  const BlankSlate = () => (
    <div className="min-h-screen bg-white">
      <Navigation />
      <main className="pt-20 pb-16">
        <div className="max-w-2xl mx-auto px-4 text-center">
          <div className="mb-8">
            <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <BookOpen className="w-8 h-8 text-gray-400" />
            </div>
            <h1 className="text-3xl font-light text-gray-900 mb-4">Create Your Learning Path</h1>
            <p className="text-lg text-gray-600 font-light leading-relaxed">
              Complete your skill assessment first to generate a personalized learning journey tailored to your goals and current expertise.
            </p>
          </div>
          <div className="space-y-4">
            <Button 
              size="lg"
              className="bg-black text-white hover:bg-gray-800 px-8 py-3 text-base font-medium"
              onClick={() => window.location.href = '/skills'}
            >
              Take Skill Assessment
            </Button>
            <p className="text-sm text-gray-500">
              Takes 10-15 minutes • Personalized recommendations
            </p>
          </div>
        </div>
      </main>
    </div>
  );

  if (!checkUserData()) {
    return <BlankSlate />;
  }

  const pathData = {
    title: "Full-Stack Developer Path",
    description: "Complete learning journey to become a professional full-stack developer",
    progress: 45,
    estimatedTime: "6 months",
    modules: [
      {
        id: 1,
        title: "Frontend Fundamentals",
        description: "HTML, CSS, JavaScript basics",
        status: "completed",
        duration: "4 weeks",
        lessons: 12
      },
      {
        id: 2,
        title: "React Development",
        description: "Modern React with hooks and state management",
        status: "in-progress",
        duration: "6 weeks",
        lessons: 18
      },
      {
        id: 3,
        title: "Backend with Node.js",
        description: "Server-side development with Express",
        status: "locked",
        duration: "5 weeks",
        lessons: 15
      },
      {
        id: 4,
        title: "Database Design",
        description: "SQL and NoSQL database fundamentals",
        status: "locked",
        duration: "3 weeks",
        lessons: 10
      }
    ]
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'completed':
        return <CheckCircle className="text-green-600" size={20} />;
      case 'in-progress':
        return <Play className="text-blue-600" size={20} />;
      default:
        return <Lock className="text-gray-400" size={20} />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed':
        return 'bg-green-50 text-green-700 border-green-200';
      case 'in-progress':
        return 'bg-blue-50 text-blue-700 border-blue-200';
      default:
        return 'bg-gray-50 text-gray-600 border-gray-200';
    }
  };

  const totalLessons = pathData.modules.reduce((sum, module) => sum + module.lessons, 0);
  const completedLessons = pathData.modules
    .filter(module => module.status === 'completed')
    .reduce((sum, module) => sum + module.lessons, 0);

  return (
    <div className="min-h-screen bg-white">
      <Navigation />
      
      <main className="pt-20 pb-16">
        <div className="max-w-4xl mx-auto px-4">
          {/* Header */}
          <div className="mb-12 text-center">
            <h1 className="text-3xl font-light text-gray-900 mb-4">{pathData.title}</h1>
            <p className="text-lg text-gray-600 font-light mb-8">{pathData.description}</p>
            
            <div className="flex items-center justify-center space-x-8 text-sm text-gray-600">
              <div className="flex items-center space-x-2">
                <Target className="text-green-600" size={16} />
                <span>{pathData.progress}% Complete</span>
              </div>
              <div className="flex items-center space-x-2">
                <Clock className="text-blue-600" size={16} />
                <span>{pathData.estimatedTime} estimated</span>
              </div>
            </div>
          </div>

          {/* Progress Tracker */}
          <ProgressTracker
            totalLessons={totalLessons}
            completedLessons={completedLessons}
            currentStreak={7}
            weeklyGoal={5}
            weeklyProgress={3}
          />

          {!showCurriculumBuilder ? (
            <Card className="max-w-lg mx-auto mb-12 p-8 text-center border border-gray-200 shadow-sm">
              <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Sparkles className="w-6 h-6 text-gray-600" />
              </div>
              <h3 className="text-lg font-medium text-gray-900 mb-2">
                AI-Powered Curriculum
              </h3>
              <p className="text-gray-600 mb-6 font-light">
                Get a personalized learning path designed by our AI based on your assessment results.
              </p>
              <div className="flex gap-3 justify-center">
                <Button
                  className="bg-black text-white hover:bg-gray-800 px-6 py-2"
                  onClick={() => setShowCurriculumBuilder(true)}
                >
                  Generate My Path
                </Button>
                <Button
                  variant="outline"
                  className="border-gray-300 text-gray-700 hover:bg-gray-50 px-6 py-2"
                  onClick={() => setHasData(false)}
                >
                  View Default Path
                </Button>
              </div>
            </Card>
          ) : (
            <CurriculumBuilder />
          )}

          {!showCurriculumBuilder && (
            <div className="space-y-6">
              {pathData.modules.map((module, index) => (
                <Card key={module.id} className="p-6 border border-gray-200 shadow-sm hover:shadow-md transition-shadow">
                  <div className="flex items-start justify-between">
                    <div className="flex items-start space-x-4">
                      <div className="flex-shrink-0 mt-1">
                        {getStatusIcon(module.status)}
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center space-x-3 mb-2">
                          <h3 className="text-lg font-medium text-gray-900">{module.title}</h3>
                          <Badge className={`border ${getStatusColor(module.status)}`}>
                            {module.status.replace('-', ' ')}
                          </Badge>
                        </div>
                        <p className="text-gray-600 mb-4 font-light">{module.description}</p>
                        
                        <div className="flex items-center space-x-6 text-sm text-gray-500">
                          <div className="flex items-center space-x-2">
                            <Clock size={14} />
                            <span>{module.duration}</span>
                          </div>
                          <div className="flex items-center space-x-2">
                            <BookOpen size={14} />
                            <span>{module.lessons} lessons</span>
                          </div>
                        </div>
                      </div>
                    </div>
                    
                    <div className="flex-shrink-0">
                      <Button 
                        disabled={module.status === 'locked'}
                        className={module.status === 'in-progress' ? 'bg-blue-600 hover:bg-blue-700 text-white' : 'bg-black hover:bg-gray-800 text-white'}
                      >
                        {module.status === 'completed' ? 'Review' : 
                         module.status === 'in-progress' ? 'Continue' : 'Locked'}
                        <ArrowRight size={16} className="ml-2" />
                      </Button>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default LearningPath;
