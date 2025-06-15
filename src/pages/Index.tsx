
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import AppLayout from '@/components/AppLayout';
import Header from '@/components/landing/Header';
import HeroSection from '@/components/landing/HeroSection';
import FeaturesGrid from '@/components/landing/FeaturesGrid';
import CTASection from '@/components/landing/CTASection';
import BackgroundPattern from '@/components/landing/BackgroundPattern';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  Users,
  TrendingUp,
  Target,
  Award,
  BookOpen,
  Video,
  ArrowRight,
  Activity,
  FileText,
  Briefcase
} from 'lucide-react';
import PreviewButton from '@/components/ui/preview-button';

const Index = () => {
  const { user } = useAuth();
  const navigate = useNavigate();

  const handleGetStarted = () => {
    if (user) {
      navigate('/dashboard');
    } else {
      navigate('/auth');
    }
  };

  // If user is logged in, show dashboard with AppLayout
  if (user) {
    const stats = [
      {
        icon: Users,
        value: "50,000+",
        label: "Resumes Created"
      },
      {
        icon: TrendingUp,
        value: "85%",
        label: "Interview Rate"
      },
      {
        icon: Target,
        value: "95%",
        label: "ATS Pass Rate"
      }
    ];

    const userStats = [
      {
        label: "Assessments Completed",
        value: "0",
        color: "text-blue-600"
      },
      {
        label: "Learning Modules",
        value: "0", 
        color: "text-green-600"
      },
      {
        label: "Interview Practice",
        value: "0",
        color: "text-purple-600"
      }
    ];

    const quickActions = [
      {
        title: "Assess Your Skills",
        description: "Evaluate your current skills and get personalized insights",
        buttonText: "Get Started",
        icon: Award,
        href: "/skills",
        gradient: "from-blue-100 to-blue-200"
      },
      {
        title: "Create Learning Path", 
        description: "Create a personalized learning journey",
        buttonText: "Start Learning",
        icon: Target,
        href: "/learning-path",
        gradient: "from-emerald-100 to-emerald-200"
      },
      {
        title: "Interview Practice",
        description: "Practice with AI-powered interview simulations", 
        buttonText: "Practice Now",
        icon: Video,
        href: "/interview",
        gradient: "from-purple-100 to-purple-200"
      },
      {
        title: "Build Resume",
        description: "Create ATS-optimized resumes with AI assistance",
        buttonText: "Build Resume",
        icon: FileText,
        href: "/resume-builder",
        gradient: "from-orange-100 to-orange-200"
      },
      {
        title: "Browse Jobs & Apply",
        description: "Discover and apply to personalized job opportunities",
        buttonText: "Browse Jobs",
        icon: Briefcase,
        href: "/jobs",
        gradient: "from-indigo-100 to-indigo-200"
      }
    ];

    return (
      <AppLayout>
        {/* Welcome Message - At the top */}
        <div className="text-center mb-8 bg-gradient-to-r from-blue-50 to-purple-50 p-8 rounded-2xl border border-blue-100">
          <h1 className="text-4xl font-light text-gray-900 mb-3">
            Welcome Back, {user.user_metadata?.username || user.user_metadata?.full_name || 'User'}!
          </h1>
          <p className="text-xl text-gray-600 font-light">Continue your career development journey</p>
        </div>

        {/* Tagline */}
        <div className="text-center mb-8">
          <p className="text-lg font-light text-gray-600 italic">
            "Ace your career one step at a time"
          </p>
        </div>

        {/* Quick Actions Grid - 5 boxes prominently displayed */}
        <div className="mb-8">
          <h2 className="text-2xl font-light text-gray-900 mb-6 text-center">Quick Actions</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {quickActions.map((action, index) => {
              const Icon = action.icon;
              return (
                <Card key={index} className="p-6 border border-gray-200 hover:shadow-lg transition-all duration-300 group cursor-pointer hover:border-blue-300">
                  <div className="text-center">
                    <div className={`w-16 h-16 mx-auto mb-4 rounded-2xl bg-gradient-to-r ${action.gradient} flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}>
                      <Icon className="w-8 h-8 text-gray-700" />
                    </div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">{action.title}</h3>
                    <p className="text-gray-600 mb-4 text-sm leading-relaxed">{action.description}</p>
                    <Button 
                      onClick={() => navigate(action.href)}
                      className="bg-blue-100 hover:bg-blue-200 text-blue-800 px-4 py-2 rounded-lg w-full transition-colors border border-blue-200"
                    >
                      {action.buttonText}
                      <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" />
                    </Button>
                  </div>
                </Card>
              );
            })}
          </div>
        </div>

        {/* Quick Stats */}
        <div className="bg-gradient-to-r from-emerald-50 to-teal-50 rounded-2xl p-6 border border-emerald-100 mb-8">
          <h2 className="text-2xl font-light text-gray-900 mb-6 text-center">Quick Stats</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {userStats.map((stat, index) => (
              <div key={index} className="text-center bg-white rounded-xl p-6 shadow-sm border border-gray-100">
                <div className={`text-3xl font-bold ${stat.color} mb-2`}>{stat.value}</div>
                <div className="text-sm text-gray-600 font-medium">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Activity */}
        <div className="bg-gradient-to-r from-rose-50 to-pink-50 rounded-2xl p-6 border border-rose-100 mb-8">
          <div className="flex items-center mb-6">
            <Activity className="w-6 h-6 text-rose-600 mr-3" />
            <h2 className="text-2xl font-light text-gray-900">Recent Activity</h2>
          </div>
          <div className="text-center py-8">
            <div className="text-gray-500 mb-4">No recent activity</div>
            <p className="text-sm text-gray-400">Start your career journey today!</p>
          </div>
        </div>

        {/* Marketing Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <Card key={index} className="text-center p-6 border border-gray-200 hover:shadow-md transition-shadow bg-gradient-to-br from-gray-50 to-white">
                <Icon className="w-8 h-8 text-blue-600 mx-auto mb-3" />
                <div className="text-2xl font-bold text-gray-900 mb-1">{stat.value}</div>
                <div className="text-sm text-gray-600">{stat.label}</div>
              </Card>
            );
          })}
        </div>

        {/* Call to Action */}
        <div className="bg-gradient-to-r from-blue-100 to-purple-100 rounded-2xl p-8 text-center text-blue-900 mb-8 border border-blue-200">
          <h3 className="text-2xl font-light mb-4">Ready to advance your career?</h3>
          <p className="text-blue-800 mb-6 max-w-2xl mx-auto">
            Take the first step towards your dream job with AI-powered career guidance.
          </p>
          <Button 
            onClick={() => navigate('/skills')}
            size="lg"
            className="bg-blue-200 text-blue-900 hover:bg-blue-300 px-8 py-3 font-medium border border-blue-300"
          >
            Start Skills Assessment
            <ArrowRight className="ml-2 w-5 h-5" />
          </Button>
        </div>

        <PreviewButton />
      </AppLayout>
    );
  }

  // Landing page for non-authenticated users
  return (
    <div className="min-h-screen bg-white relative overflow-hidden">
      <BackgroundPattern />
     
      <div className="relative z-10">
        <Header />
        <HeroSection onGetStarted={handleGetStarted} />
        <FeaturesGrid />
        <CTASection onGetStarted={handleGetStarted} />
      </div>
      
      <PreviewButton />
    </div>
  );
};

export default Index;
