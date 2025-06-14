
import React, { useState, useEffect } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { 
  BookOpen, 
  Play, 
  CheckCircle, 
  Clock, 
  Trophy,
  ArrowRight,
  Lightbulb,
  Target
} from 'lucide-react';

interface LearningModule {
  id: string;
  title: string;
  description: string;
  duration: string;
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  category: string;
  progress: number;
  isCompleted: boolean;
  points: number;
}

interface MicrolearningModuleProps {
  userSkills?: string[];
  userLevel?: string;
}

const MicrolearningModule: React.FC<MicrolearningModuleProps> = ({ 
  userSkills = ['React', 'TypeScript'], 
  userLevel = 'intermediate' 
}) => {
  const [modules, setModules] = useState<LearningModule[]>([]);
  const [currentModule, setCurrentModule] = useState<LearningModule | null>(null);
  const [isLearning, setIsLearning] = useState(false);
  const [totalPoints, setTotalPoints] = useState(0);

  useEffect(() => {
    // Mock AI-generated personalized modules
    const generateModules = () => {
      const mockModules: LearningModule[] = [
        {
          id: '1',
          title: 'Advanced React Hooks Patterns',
          description: 'Master custom hooks and advanced patterns for cleaner, more reusable code.',
          duration: '5 min',
          difficulty: 'advanced',
          category: 'React',
          progress: 0,
          isCompleted: false,
          points: 50
        },
        {
          id: '2',
          title: 'TypeScript Generics Simplified',
          description: 'Understand and apply TypeScript generics to build type-safe applications.',
          duration: '7 min',
          difficulty: 'intermediate',
          category: 'TypeScript',
          progress: 60,
          isCompleted: false,
          points: 40
        },
        {
          id: '3',
          title: 'Performance Optimization Techniques',
          description: 'Learn React.memo, useMemo, and useCallback for optimal performance.',
          duration: '6 min',
          difficulty: 'intermediate',
          category: 'Performance',
          progress: 100,
          isCompleted: true,
          points: 45
        }
      ];
      
      setModules(mockModules);
      setTotalPoints(mockModules.reduce((sum, module) => sum + (module.isCompleted ? module.points : 0), 0));
    };

    generateModules();
  }, [userSkills, userLevel]);

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'beginner': return 'bg-green-100 text-green-700 border-green-200';
      case 'intermediate': return 'bg-amber-100 text-amber-700 border-amber-200';
      case 'advanced': return 'bg-rose-100 text-rose-700 border-rose-200';
      default: return 'bg-gray-100 text-gray-700 border-gray-200';
    }
  };

  const startLearning = (module: LearningModule) => {
    setCurrentModule(module);
    setIsLearning(true);
    
    // Simulate learning progress
    const duration = parseInt(module.duration) * 1000; // Convert minutes to milliseconds for demo
    const interval = setInterval(() => {
      setModules(prev => prev.map(m => 
        m.id === module.id 
          ? { ...m, progress: Math.min(m.progress + 10, 100) }
          : m
      ));
    }, duration / 10);

    setTimeout(() => {
      clearInterval(interval);
      setModules(prev => prev.map(m => 
        m.id === module.id 
          ? { ...m, progress: 100, isCompleted: true }
          : m
      ));
      setTotalPoints(prev => prev + module.points);
      setIsLearning(false);
      setCurrentModule(null);
    }, duration);
  };

  const nextRecommendedModule = modules.find(m => !m.isCompleted);

  return (
    <Card className="border-blue-200 bg-gradient-to-br from-blue-50/50 to-indigo-50/30">
      <div className="p-6">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-full flex items-center justify-center">
              <BookOpen className="w-5 h-5 text-white" />
            </div>
            <div>
              <h3 className="text-lg font-medium text-gray-900">Microlearning Modules</h3>
              <p className="text-sm text-gray-600">Bite-sized learning tailored for you</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Trophy className="w-5 h-5 text-yellow-500" />
            <span className="font-semibold text-gray-900">{totalPoints} pts</span>
          </div>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-3 gap-4 mb-6">
          <div className="text-center p-3 bg-white/60 rounded-lg border border-blue-100">
            <div className="text-lg font-semibold text-blue-600">{modules.filter(m => m.isCompleted).length}</div>
            <div className="text-xs text-gray-600">Completed</div>
          </div>
          <div className="text-center p-3 bg-white/60 rounded-lg border border-blue-100">
            <div className="text-lg font-semibold text-amber-600">{modules.filter(m => m.progress > 0 && !m.isCompleted).length}</div>
            <div className="text-xs text-gray-600">In Progress</div>
          </div>
          <div className="text-center p-3 bg-white/60 rounded-lg border border-blue-100">
            <div className="text-lg font-semibold text-gray-600">{modules.length}</div>
            <div className="text-xs text-gray-600">Total</div>
          </div>
        </div>

        {/* Recommended Next Module */}
        {nextRecommendedModule && !isLearning && (
          <div className="mb-6 p-4 bg-gradient-to-r from-blue-100 to-indigo-100 rounded-lg border border-blue-200">
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-2">
                  <Target className="w-4 h-4 text-blue-600" />
                  <span className="text-sm font-medium text-blue-700">Recommended Next</span>
                </div>
                <h4 className="font-medium text-gray-900 mb-1">{nextRecommendedModule.title}</h4>
                <p className="text-sm text-gray-600 mb-3">{nextRecommendedModule.description}</p>
                <div className="flex items-center gap-3">
                  <Badge variant="outline" className={getDifficultyColor(nextRecommendedModule.difficulty)}>
                    {nextRecommendedModule.difficulty}
                  </Badge>
                  <div className="flex items-center gap-1 text-sm text-gray-600">
                    <Clock className="w-4 h-4" />
                    {nextRecommendedModule.duration}
                  </div>
                  <div className="flex items-center gap-1 text-sm text-gray-600">
                    <Trophy className="w-4 h-4" />
                    {nextRecommendedModule.points} pts
                  </div>
                </div>
              </div>
              <Button
                onClick={() => startLearning(nextRecommendedModule)}
                className="bg-blue-600 hover:bg-blue-700 text-white ml-4"
              >
                <Play className="w-4 h-4 mr-2" />
                Start Learning
              </Button>
            </div>
          </div>
        )}

        {/* Current Learning Session */}
        {isLearning && currentModule && (
          <div className="mb-6 p-4 bg-gradient-to-r from-emerald-100 to-green-100 rounded-lg border border-emerald-200">
            <div className="flex items-center gap-2 mb-3">
              <Lightbulb className="w-5 h-5 text-emerald-600" />
              <span className="font-medium text-emerald-700">Currently Learning</span>
            </div>
            <h4 className="font-medium text-gray-900 mb-2">{currentModule.title}</h4>
            <Progress value={currentModule.progress} className="h-2 mb-2" />
            <p className="text-sm text-gray-600">{currentModule.progress}% complete</p>
          </div>
        )}

        {/* All Modules */}
        <div className="space-y-3">
          <h4 className="text-sm font-medium text-gray-800 mb-3">Your Learning Path</h4>
          {modules.map((module) => (
            <div 
              key={module.id} 
              className={`p-4 border rounded-lg transition-all duration-200 ${
                module.isCompleted 
                  ? 'bg-emerald-50 border-emerald-200' 
                  : module.progress > 0 
                    ? 'bg-amber-50 border-amber-200'
                    : 'bg-white border-gray-200 hover:border-blue-300'
              }`}
            >
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <h5 className="font-medium text-gray-900">{module.title}</h5>
                    {module.isCompleted && (
                      <CheckCircle className="w-4 h-4 text-emerald-600" />
                    )}
                  </div>
                  <p className="text-sm text-gray-600 mb-2">{module.description}</p>
                  <div className="flex items-center gap-3">
                    <Badge variant="outline" className={getDifficultyColor(module.difficulty)}>
                      {module.difficulty}
                    </Badge>
                    <div className="flex items-center gap-1 text-sm text-gray-600">
                      <Clock className="w-4 h-4" />
                      {module.duration}
                    </div>
                    <span className="text-sm text-gray-600">{module.category}</span>
                  </div>
                  {module.progress > 0 && !module.isCompleted && (
                    <div className="mt-2">
                      <Progress value={module.progress} className="h-1.5" />
                      <p className="text-xs text-gray-500 mt-1">{module.progress}% complete</p>
                    </div>
                  )}
                </div>
                {!module.isCompleted && !isLearning && (
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => startLearning(module)}
                    className="ml-4 text-blue-600 border-blue-200 hover:bg-blue-50"
                  >
                    {module.progress > 0 ? 'Continue' : 'Start'}
                    <ArrowRight className="w-4 h-4 ml-1" />
                  </Button>
                )}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-6 text-center">
          <Button
            variant="outline"
            className="text-blue-600 border-blue-200 hover:bg-blue-50"
          >
            View All Learning Paths
            <ArrowRight className="w-4 h-4 ml-2" />
          </Button>
        </div>
      </div>
    </Card>
  );
};

export default MicrolearningModule;
