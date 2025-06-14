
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
  Lock
} from 'lucide-react';
import CurriculumBuilder from "@/components/learning-path/CurriculumBuilder";
import ProgressTracker from "@/components/learning-path/ProgressTracker";

const LearningPath = () => {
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
        return <CheckCircle className="text-openai-green" size={20} />;
      case 'in-progress':
        return <Play className="text-openai-purple" size={20} />;
      default:
        return <Lock className="text-muted-foreground" size={20} />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed':
        return 'bg-openai-green/20 text-openai-green';
      case 'in-progress':
        return 'bg-openai-purple/20 text-openai-purple';
      default:
        return 'bg-muted/20 text-muted-foreground';
    }
  };

  const [showCurriculumPrompt, setShowCurriculumPrompt] = useState(true);

  const totalLessons = pathData.modules.reduce((sum, module) => sum + module.lessons, 0);
  const completedLessons = pathData.modules
    .filter(module => module.status === 'completed')
    .reduce((sum, module) => sum + module.lessons, 0);

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <main className="pt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold mb-2">{pathData.title}</h1>
            <p className="text-muted-foreground mb-4">{pathData.description}</p>
            
            <div className="flex items-center space-x-6 mb-6">
              <div className="flex items-center space-x-2">
                <Target className="text-openai-green" size={20} />
                <span className="text-sm">{pathData.progress}% Complete</span>
              </div>
              <div className="flex items-center space-x-2">
                <Clock className="text-openai-purple" size={20} />
                <span className="text-sm">{pathData.estimatedTime} estimated</span>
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

          {showCurriculumPrompt ? (
            <Card className="max-w-2xl mx-auto mb-10 p-6 text-center flex flex-col items-center space-y-4">
              <div className="text-lg font-semibold">
                Would you like the AI Agent to suggest a custom curriculum for you?
              </div>
              <div className="flex gap-4 justify-center mt-2">
                <button
                  className="bg-openai-green hover:bg-openai-green/80 text-white px-5 py-2 rounded"
                  onClick={() => setShowCurriculumPrompt(false)}
                >
                  Yes, suggest for me!
                </button>
                <button
                  className="bg-white/10 hover:bg-white/20 text-openai-green px-5 py-2 rounded"
                  onClick={() => setShowCurriculumPrompt(false)}
                >
                  No, show my path
                </button>
              </div>
            </Card>
          ) : (
            <CurriculumBuilder />
          )}

          {showCurriculumPrompt && (
            <div>
              {/* Learning Modules */}
              <div className="space-y-6">
                {pathData.modules.map((module, index) => (
                  <Card key={module.id} className="glass-card p-6 hover-lift">
                    <div className="flex items-start justify-between">
                      <div className="flex items-start space-x-4">
                        <div className="flex-shrink-0 mt-1">
                          {getStatusIcon(module.status)}
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center space-x-3 mb-2">
                            <h3 className="text-xl font-semibold">{module.title}</h3>
                            <Badge className={getStatusColor(module.status)}>
                              {module.status.replace('-', ' ')}
                            </Badge>
                          </div>
                          <p className="text-muted-foreground mb-4">{module.description}</p>
                          
                          <div className="flex items-center space-x-6 text-sm text-muted-foreground">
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
                          className={module.status === 'in-progress' ? 'bg-openai-purple hover:bg-openai-purple/90' : ''}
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
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default LearningPath;
