
import React, { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { 
  Target, 
  Book, 
  CheckCircle, 
  Clock, 
  Star, 
  ArrowRight,
  Brain,
  Lightbulb,
  Trophy,
  Play,
  Sparkles
} from 'lucide-react';
import BreadcrumbNav from '@/components/common/BreadcrumbNav';
import CallToAction from '@/components/common/CallToAction';
import { useNavigate } from 'react-router-dom';

const LearningPath = () => {
  const navigate = useNavigate();
  const [selectedPath, setSelectedPath] = useState('fullstack');

  const breadcrumbItems = [
    { label: 'Home', path: '/dashboard' },
    { label: 'Learning Path', current: true }
  ];

  const learningPaths = [
    {
      id: 'fullstack',
      title: 'Full Stack Developer',
      description: 'Complete path to becoming a full stack developer',
      duration: '6-8 months',
      difficulty: 'Intermediate',
      progress: 35,
      modules: 12,
      color: 'bg-blue-500'
    },
    {
      id: 'datascience',
      title: 'Data Scientist',
      description: 'Master data science and machine learning',
      duration: '8-10 months',
      difficulty: 'Advanced',
      progress: 0,
      modules: 16,
      color: 'bg-purple-500'
    },
    {
      id: 'uiux',
      title: 'UI/UX Designer',
      description: 'Learn user interface and experience design',
      duration: '4-6 months',
      difficulty: 'Beginner',
      progress: 60,
      modules: 10,
      color: 'bg-pink-500'
    }
  ];

  const currentPath = learningPaths.find(path => path.id === selectedPath);

  const modules = [
    {
      id: 1,
      title: 'HTML & CSS Fundamentals',
      description: 'Learn the building blocks of web development',
      duration: '2 weeks',
      status: 'completed',
      lessons: 8
    },
    {
      id: 2,
      title: 'JavaScript Essentials',
      description: 'Master JavaScript programming language',
      duration: '3 weeks',
      status: 'completed',
      lessons: 12
    },
    {
      id: 3,
      title: 'React Development',
      description: 'Build modern web applications with React',
      duration: '4 weeks',
      status: 'current',
      lessons: 15
    },
    {
      id: 4,
      title: 'Node.js & Express',
      description: 'Server-side development with Node.js',
      duration: '3 weeks',
      status: 'locked',
      lessons: 10
    },
    {
      id: 5,
      title: 'Database Design',
      description: 'Learn SQL and database management',
      duration: '2 weeks',
      status: 'locked',
      lessons: 8
    }
  ];

  return (
    <div className="space-y-8">
      <BreadcrumbNav items={breadcrumbItems} showBackButton={false} />
      
      {/* Beautiful Header */}
      <div className="relative overflow-hidden bg-gradient-to-br from-slate-50 via-white to-green-50/40 rounded-2xl p-8 shadow-xl border border-slate-100/50">
        <div className="absolute inset-0 bg-gradient-to-r from-green-50/20 via-blue-50/20 to-purple-50/20"></div>
        
        <div className="relative text-center space-y-6">
          <div className="flex justify-center items-center mb-4">
            <div className="relative p-3 bg-gradient-to-r from-green-600 to-blue-700 rounded-xl shadow-lg">
              <Target className="text-white text-3xl" />
              <div className="absolute -top-1 -right-1 w-3 h-3 bg-gradient-to-r from-green-400 to-blue-400 rounded-full animate-pulse"></div>
            </div>
          </div>
          
          <h1 className="text-4xl font-bold bg-gradient-to-r from-slate-800 via-green-700 to-blue-800 bg-clip-text text-transparent leading-tight tracking-tight">
            Learning Path
          </h1>
          
          <p className="text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed">
            Personalized learning journeys powered by <span className="bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent font-semibold">AI intelligence</span>
          </p>

          <div className="flex justify-center">
            <div className="bg-gradient-to-r from-purple-100 to-blue-100 px-4 py-2 rounded-full border border-purple-200">
              <span className="text-sm font-medium text-purple-700 flex items-center">
                <Sparkles className="w-4 h-4 mr-2" />
                AI Personalized
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Learning Paths Overview */}
      <div className="grid md:grid-cols-3 gap-6">
        {learningPaths.map((path) => (
          <Card 
            key={path.id} 
            className={`p-6 cursor-pointer transition-all duration-300 hover:shadow-lg ${
              selectedPath === path.id ? 'ring-2 ring-blue-500 bg-blue-50' : 'hover:bg-gray-50'
            }`}
            onClick={() => setSelectedPath(path.id)}
          >
            <div className="flex items-start justify-between mb-4">
              <div className={`w-12 h-12 ${path.color} rounded-lg flex items-center justify-center`}>
                <Target className="w-6 h-6 text-white" />
              </div>
              <Badge variant={path.progress > 0 ? 'default' : 'secondary'}>
                {path.difficulty}
              </Badge>
            </div>
            
            <h3 className="text-xl font-semibold mb-2">{path.title}</h3>
            <p className="text-gray-600 mb-4">{path.description}</p>
            
            <div className="space-y-3">
              <div className="flex justify-between text-sm">
                <span>Progress</span>
                <span>{path.progress}%</span>
              </div>
              <Progress value={path.progress} className="h-2" />
              
              <div className="flex justify-between text-sm text-gray-600">
                <span>{path.modules} modules</span>
                <span>{path.duration}</span>
              </div>
            </div>
          </Card>
        ))}
      </div>

      {/* Current Learning Path Details */}
      {currentPath && (
        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-6">
            <Card className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold">{currentPath.title} Path</h2>
                <div className="flex items-center space-x-2">
                  <Badge variant="outline" className="bg-purple-100 text-purple-700">
                    <Sparkles className="w-3 h-3 mr-1" />
                    AI Optimized
                  </Badge>
                </div>
              </div>
              
              <div className="space-y-4">
                {modules.map((module) => (
                  <div 
                    key={module.id}
                    className={`p-4 rounded-lg border-2 transition-all ${
                      module.status === 'completed' 
                        ? 'border-green-200 bg-green-50' 
                        : module.status === 'current'
                        ? 'border-blue-200 bg-blue-50'
                        : 'border-gray-200 bg-gray-50'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-4">
                        <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                          module.status === 'completed' 
                            ? 'bg-green-500 text-white' 
                            : module.status === 'current'
                            ? 'bg-blue-500 text-white'
                            : 'bg-gray-300 text-gray-600'
                        }`}>
                          {module.status === 'completed' ? (
                            <CheckCircle className="w-5 h-5" />
                          ) : module.status === 'current' ? (
                            <Play className="w-5 h-5" />
                          ) : (
                            <Book className="w-5 h-5" />
                          )}
                        </div>
                        
                        <div>
                          <h3 className="font-semibold">{module.title}</h3>
                          <p className="text-gray-600 text-sm">{module.description}</p>
                          <div className="flex items-center space-x-4 mt-1 text-xs text-gray-500">
                            <span className="flex items-center">
                              <Clock className="w-3 h-3 mr-1" />
                              {module.duration}
                            </span>
                            <span className="flex items-center">
                              <Book className="w-3 h-3 mr-1" />
                              {module.lessons} lessons
                            </span>
                          </div>
                        </div>
                      </div>
                      
                      <Button 
                        size="sm" 
                        variant={module.status === 'locked' ? 'outline' : 'default'}
                        disabled={module.status === 'locked'}
                      >
                        {module.status === 'completed' ? 'Review' : 
                         module.status === 'current' ? 'Continue' : 'Start'}
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            <Card className="p-6">
              <h3 className="text-lg font-semibold mb-4 flex items-center">
                <Trophy className="w-5 h-5 mr-2 text-yellow-500" />
                Your Progress
              </h3>
              <div className="space-y-4">
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span>Overall Progress</span>
                    <span>{currentPath.progress}%</span>
                  </div>
                  <Progress value={currentPath.progress} className="h-3" />
                </div>
                
                <div className="grid grid-cols-2 gap-4 text-center">
                  <div className="p-3 bg-green-50 rounded-lg">
                    <div className="text-2xl font-bold text-green-600">2</div>
                    <div className="text-sm text-green-600">Completed</div>
                  </div>
                  <div className="p-3 bg-blue-50 rounded-lg">
                    <div className="text-2xl font-bold text-blue-600">1</div>
                    <div className="text-sm text-blue-600">In Progress</div>
                  </div>
                </div>
              </div>
            </Card>

            <Card className="p-6">
              <h3 className="text-lg font-semibold mb-4 flex items-center">
                <Brain className="w-5 h-5 mr-2 text-purple-600" />
                AI Insights
              </h3>
              <div className="space-y-3">
                <div className="p-3 bg-purple-50 rounded-lg">
                  <p className="text-sm text-purple-700">
                    You're progressing 20% faster than average learners in this path!
                  </p>
                </div>
                <div className="p-3 bg-blue-50 rounded-lg">
                  <p className="text-sm text-blue-700">
                    Focus on JavaScript practice exercises to strengthen your foundation.
                  </p>
                </div>
              </div>
            </Card>

            <Card className="p-6">
              <h3 className="text-lg font-semibold mb-4 flex items-center">
                <Lightbulb className="w-5 h-5 mr-2 text-yellow-500" />
                Recommended
              </h3>
              <div className="space-y-3">
                <Button variant="outline" className="w-full justify-start">
                  <Star className="w-4 h-4 mr-2" />
                  Practice Coding
                </Button>
                <Button variant="outline" className="w-full justify-start">
                  <Book className="w-4 h-4 mr-2" />
                  Join Study Group
                </Button>
              </div>
            </Card>
          </div>
        </div>
      )}

      {/* Call to Action */}
      <CallToAction
        title="Ready to Reverse Engineer a Resume for a Desired Role?"
        description="Take your career to the next level with our AI-powered resume builder that creates the perfect resume for your target position."
        primaryAction={{
          label: "Start Here",
          onClick: () => navigate('/career-tools')
        }}
        secondaryAction={{
          label: "Continue Learning",
          onClick: () => console.log('Continue learning')
        }}
      />
    </div>
  );
};

export default LearningPath;
