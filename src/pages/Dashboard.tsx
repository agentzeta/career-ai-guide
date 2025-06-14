
import Navigation from '@/components/Navigation';
import UserDashboard from '@/components/dashboard/UserDashboard';
import AICareerInsights from '@/components/dashboard/AICareerInsights';
import MicrolearningModule from '@/components/dashboard/MicrolearningModule';
import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible';
import { Link } from 'react-router-dom';
import { useState } from 'react';
import { 
  Award, 
  BookOpen, 
  Video, 
  FileText, 
  Briefcase,
  TrendingUp,
  Target,
  ChevronDown,
  ChevronRight
} from 'lucide-react';

const Dashboard = () => {
  const { user, loading } = useAuth();
  const [isLearningPathOpen, setIsLearningPathOpen] = useState(false);

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 flex items-center justify-center">
        <div className="text-center">
          <div className="w-8 h-8 border-2 border-purple-300 border-t-purple-600 rounded-full animate-spin mx-auto mb-4" />
          <p className="text-gray-600">Loading your dashboard...</p>
        </div>
      </div>
    );
  }

  const quickActions = [
    {
      title: 'Take Assessment',
      description: 'Evaluate your current skills and knowledge',
      icon: Award,
      href: '/skills',
      color: 'bg-gradient-to-br from-purple-400 to-purple-600 hover:from-purple-500 hover:to-purple-700',
      bgColor: 'bg-purple-50',
      borderColor: 'border-purple-200 hover:border-purple-300',
      priority: 1
    },
    {
      title: 'Upgrade Skills',
      description: 'Access personalized learning paths',
      icon: BookOpen,
      href: '/learning-path',
      color: 'bg-gradient-to-br from-blue-400 to-blue-600 hover:from-blue-500 hover:to-blue-700',
      bgColor: 'bg-blue-50',
      borderColor: 'border-blue-200 hover:border-blue-300',
      priority: 2
    },
    {
      title: 'Practice Interview',
      description: 'Prepare with AI-powered mock interviews',
      icon: Video,
      href: '/interview',
      color: 'bg-gradient-to-br from-green-400 to-green-600 hover:from-green-500 hover:to-green-700',
      bgColor: 'bg-green-50',
      borderColor: 'border-green-200 hover:border-green-300',
      priority: 3
    },
    {
      title: 'Build Resume',
      description: 'Create professional resumes and cover letters',
      icon: FileText,
      href: '/resume-builder',
      color: 'bg-gradient-to-br from-orange-400 to-orange-600 hover:from-orange-500 hover:to-orange-700',
      bgColor: 'bg-orange-50',
      borderColor: 'border-orange-200 hover:border-orange-300',
      priority: 4
    },
    {
      title: 'Browse Jobs',
      description: 'Find opportunities that match your skills',
      icon: Briefcase,
      href: '/jobs',
      color: 'bg-gradient-to-br from-rose-400 to-rose-600 hover:from-rose-500 hover:to-rose-700',
      bgColor: 'bg-rose-50',
      borderColor: 'border-rose-200 hover:border-rose-300',
      priority: 5
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50">
      <Navigation />
      
      <main className="pt-20 pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          {/* Welcome Header with Tagline */}
          <div className="text-center mb-8">
            <h1 className="text-4xl font-light text-gray-900 mb-2">
              Welcome back{user?.user_metadata?.full_name ? `, ${user.user_metadata.full_name}` : ''}
            </h1>
            <p className="text-2xl text-purple-600 font-medium mb-4">
              Ace your career one step at a time
            </p>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto leading-relaxed">
              Track your applications, monitor learning progress, and stay on top of your career goals
            </p>
          </div>

          {/* Quick Actions - Now at the top */}
          <div className="mb-12">
            <h2 className="text-2xl font-light text-gray-900 mb-6 text-center">Quick Actions</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
              {quickActions.map((action) => {
                const Icon = action.icon;
                return (
                  <Link key={action.href} to={action.href}>
                    <Card className={`p-6 hover:shadow-lg transition-all duration-200 cursor-pointer group border-2 ${action.borderColor} ${action.bgColor}`}>
                      <div className="text-center">
                        <div className={`w-12 h-12 ${action.color} rounded-lg flex items-center justify-center mx-auto mb-3 group-hover:scale-110 transition-transform shadow-lg`}>
                          <Icon className="w-6 h-6 text-white" />
                        </div>
                        <h3 className="font-semibold text-gray-900 mb-1">{action.title}</h3>
                        <p className="text-sm text-gray-600">{action.description}</p>
                      </div>
                    </Card>
                  </Link>
                );
              })}
            </div>
          </div>

          {/* Collapsible Learning Path Section */}
          <div className="mb-12">
            <Collapsible open={isLearningPathOpen} onOpenChange={setIsLearningPathOpen}>
              <CollapsibleTrigger asChild>
                <Button variant="ghost" className="w-full justify-between text-xl font-light text-gray-900 p-0 h-auto hover:bg-transparent">
                  <span>Your Learning Journey</span>
                  {isLearningPathOpen ? (
                    <ChevronDown className="h-5 w-5" />
                  ) : (
                    <ChevronRight className="h-5 w-5" />
                  )}
                </Button>
              </CollapsibleTrigger>
              <CollapsibleContent className="mt-6">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                  {/* AI Career Insights */}
                  <AICareerInsights 
                    userProfile={{
                      skills: ['React', 'TypeScript', 'Node.js'],
                      experience: 'mid-level',
                      goals: ['Senior Developer', 'Team Lead']
                    }}
                  />

                  {/* Microlearning Module */}
                  <MicrolearningModule 
                    userSkills={['React', 'TypeScript', 'JavaScript']}
                    userLevel="intermediate"
                  />
                </div>
              </CollapsibleContent>
            </Collapsible>
          </div>

          {/* Dashboard Content - Now Always Visible */}
          <div className="bg-white/60 backdrop-blur-sm rounded-xl border border-white/20 shadow-lg p-8">
            <UserDashboard />
          </div>
        </div>
      </main>
    </div>
  );
};

export default Dashboard;
