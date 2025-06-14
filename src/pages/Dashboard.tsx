
import Navigation from '@/components/Navigation';
import UserDashboard from '@/components/dashboard/UserDashboard';
import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Link } from 'react-router-dom';
import { 
  Award, 
  BookOpen, 
  Video, 
  FileText, 
  Briefcase,
  TrendingUp,
  Target
} from 'lucide-react';

const Dashboard = () => {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-center">
          <div className="w-8 h-8 border-2 border-gray-300 border-t-black rounded-full animate-spin mx-auto mb-4" />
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
      color: 'bg-purple-500 hover:bg-purple-600',
      priority: 1
    },
    {
      title: 'Upgrade Skills',
      description: 'Access personalized learning paths',
      icon: BookOpen,
      href: '/learning-path',
      color: 'bg-blue-500 hover:bg-blue-600',
      priority: 2
    },
    {
      title: 'Practice Interview',
      description: 'Prepare with AI-powered mock interviews',
      icon: Video,
      href: '/interview',
      color: 'bg-green-500 hover:bg-green-600',
      priority: 3
    },
    {
      title: 'Build Resume',
      description: 'Create professional resumes and cover letters',
      icon: FileText,
      href: '/resume-builder',
      color: 'bg-orange-500 hover:bg-orange-600',
      priority: 4
    },
    {
      title: 'Browse Jobs',
      description: 'Find opportunities that match your skills',
      icon: Briefcase,
      href: '/jobs',
      color: 'bg-red-500 hover:bg-red-600',
      priority: 5
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      <Navigation />
      
      <main className="pt-20 pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          {/* Welcome Header */}
          <div className="text-center mb-12">
            <h1 className="text-4xl font-light text-gray-900 mb-4">
              Welcome back{user?.user_metadata?.full_name ? `, ${user.user_metadata.full_name}` : ''}
            </h1>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
              Track your applications, monitor learning progress, and stay on top of your career goals
            </p>
          </div>

          {/* Quick Actions Bar */}
          <div className="mb-12">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
              {quickActions.map((action) => {
                const Icon = action.icon;
                return (
                  <Link key={action.href} to={action.href}>
                    <Card className="p-6 hover:shadow-lg transition-all duration-200 cursor-pointer group border-2 hover:border-gray-300">
                      <div className="text-center">
                        <div className={`w-12 h-12 ${action.color} rounded-lg flex items-center justify-center mx-auto mb-3 group-hover:scale-110 transition-transform`}>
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

          <UserDashboard />
        </div>
      </main>
    </div>
  );
};

export default Dashboard;
