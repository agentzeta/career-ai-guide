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
  Sparkles,
  TrendingUp,
  Award,
  Users
} from 'lucide-react';
import CurriculumBuilder from "@/components/learning-path/CurriculumBuilder";
import ProgressTracker from "@/components/learning-path/ProgressTracker";

const LearningPath = () => {
  const [hasData, setHasData] = useState(false);
  const [showCurriculumBuilder, setShowCurriculumBuilder] = useState(false);
  const [hasAssessmentResults, setHasAssessmentResults] = useState(true);

  // Mock assessment results - would come from actual user data
  const assessmentResults = {
    overallScore: 78,
    industryPercentile: 82,
    topSkills: ['React', 'TypeScript', 'Problem Solving'],
    improvementAreas: ['System Design', 'Leadership', 'Cloud Architecture'],
    recommendedPath: 'Full-Stack Developer to Tech Lead',
    estimatedTimeframe: '8-12 months'
  };

  const AssessmentResultsSection = () => (
    <div className="mb-12">
      <h2 className="text-2xl font-light text-gray-900 mb-6">Your Assessment Results</h2>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        <Card className="p-6 text-center border border-gray-200 shadow-sm">
          <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <TrendingUp className="w-6 h-6 text-green-600" />
          </div>
          <div className="text-2xl font-light text-gray-900 mb-1">{assessmentResults.overallScore}%</div>
          <p className="text-sm text-gray-600">Overall Score</p>
          <p className="text-xs text-gray-500 mt-1">{assessmentResults.industryPercentile}th percentile</p>
        </Card>

        <Card className="p-6 text-center border border-gray-200 shadow-sm">
          <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <Award className="w-6 h-6 text-blue-600" />
          </div>
          <div className="text-sm font-medium text-gray-900 mb-2">Top Skills</div>
          <div className="space-y-1">
            {assessmentResults.topSkills.map((skill, idx) => (
              <Badge key={idx} variant="secondary" className="bg-blue-50 text-blue-800 text-xs">
                {skill}
              </Badge>
            ))}
          </div>
        </Card>

        <Card className="p-6 text-center border border-gray-200 shadow-sm">
          <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <Target className="w-6 h-6 text-purple-600" />
          </div>
          <div className="text-sm font-medium text-gray-900 mb-1">Recommended Path</div>
          <p className="text-sm text-gray-700 font-light">{assessmentResults.recommendedPath}</p>
          <p className="text-xs text-gray-500 mt-1">{assessmentResults.estimatedTimeframe}</p>
        </Card>
      </div>

      <Card className="p-6 border border-gray-200 shadow-sm">
        <h3 className="text-lg font-medium text-gray-900 mb-4">Personalized Recommendations</h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <h4 className="font-medium text-green-700 mb-3 flex items-center">
              <CheckCircle className="w-4 h-4 mr-2" />
              Continue Building On
            </h4>
            <ul className="space-y-2">
              {assessmentResults.topSkills.map((skill, idx) => (
                <li key={idx} className="text-sm text-gray-700 font-light flex items-start">
                  <div className="w-1.5 h-1.5 bg-green-600 rounded-full mt-2 mr-3 flex-shrink-0" />
                  {skill} - You're performing well here
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-medium text-blue-700 mb-3 flex items-center">
              <Target className="w-4 h-4 mr-2" />
              Focus Areas for Growth
            </h4>
            <ul className="space-y-2">
              {assessmentResults.improvementAreas.map((area, idx) => (
                <li key={idx} className="text-sm text-gray-700 font-light flex items-start">
                  <div className="w-1.5 h-1.5 bg-blue-600 rounded-full mt-2 mr-3 flex-shrink-0" />
                  {area} - High impact for career growth
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-6 pt-6 border-t border-gray-200">
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              size="lg"
              className="bg-black text-white hover:bg-gray-800 px-8 py-3"
              onClick={() => setShowCurriculumBuilder(true)}
            >
              Create My Learning Path
              <ArrowRight className="ml-2 w-4 h-4" />
            </Button>
            <Button
              variant="outline"
              size="lg"
              className="border-gray-300 text-gray-700 hover:bg-gray-50 px-8 py-3"
              onClick={() => window.location.href = '/skills'}
            >
              Retake Assessment
            </Button>
          </div>
        </div>
      </Card>
    </div>
  );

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

  if (!hasAssessmentResults) {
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
            <h1 className="text-3xl font-light text-gray-900 mb-4">Your Learning Journey</h1>
            <p className="text-xl text-purple-600 font-medium mb-4">
              Ace your career one step at a time
            </p>
            <p className="text-lg text-gray-600 font-light">
              Based on your assessment results, here's your personalized path to success
            </p>
          </div>

          {/* Assessment Results Section */}
          <AssessmentResultsSection />

          {/* Progress Tracker - only show if user has started a path */}
          {hasData && (
            <ProgressTracker
              totalLessons={55}
              completedLessons={12}
              currentStreak={7}
              weeklyGoal={5}
              weeklyProgress={3}
            />
          )}

          {/* Curriculum Builder or Default Path */}
          {showCurriculumBuilder ? (
            <CurriculumBuilder />
          ) : hasData ? (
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
          ) : (
            <Card className="max-w-lg mx-auto mb-12 p-8 text-center border border-gray-200 shadow-sm">
              <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Sparkles className="w-6 h-6 text-gray-600" />
              </div>
              <h3 className="text-lg font-medium text-gray-900 mb-2">
                Ready to Start Learning?
              </h3>
              <p className="text-gray-600 mb-6 font-light">
                Based on your assessment, we'll create a personalized curriculum just for you.
              </p>
              <Button
                className="bg-black text-white hover:bg-gray-800 px-6 py-2"
                onClick={() => {
                  setShowCurriculumBuilder(true);
                  setHasData(true);
                }}
              >
                Generate My Learning Path
              </Button>
            </Card>
          )}
        </div>
      </main>
    </div>
  );
};

export default LearningPath;
