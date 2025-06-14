
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowRight, Target, TrendingUp, Users, BookOpen, Video, Award, Brain, Briefcase, FileText, Sparkles } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";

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

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="relative z-10 px-6 py-4 border-b border-gray-100">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-black rounded-lg flex items-center justify-center">
              <Brain className="text-white" size={20} />
            </div>
            <span className="text-xl font-medium text-gray-900">CareerAI Pro</span>
          </div>
          <div className="flex items-center space-x-4">
            {user ? (
              <Button 
                onClick={() => navigate('/dashboard')}
                className="bg-black hover:bg-gray-800 text-white"
              >
                Go to Dashboard
              </Button>
            ) : (
              <>
                <Button 
                  onClick={() => navigate('/auth')}
                  variant="ghost" 
                  className="text-gray-600 hover:text-gray-900 hover:bg-gray-50"
                >
                  Sign In
                </Button>
                <Button 
                  onClick={handleGetStarted}
                  className="bg-black hover:bg-gray-800 text-white"
                >
                  Get Started
                </Button>
              </>
            )}
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative px-6 py-20">
        <div className="max-w-4xl mx-auto text-center">
          <Badge className="mb-8 bg-gray-100 text-gray-800 border-0 px-4 py-2 text-sm">
            <Sparkles className="w-4 h-4 mr-2" />
            AI-Powered Career Development
          </Badge>
          
          <h1 className="text-5xl md:text-6xl font-light text-gray-900 mb-6 leading-tight tracking-tight">
            Accelerate your career with{" "}
            <span className="font-medium bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              AI intelligence
            </span>
          </h1>
          
          <div className="text-2xl text-gray-600 font-light mb-4">
            Ace your career one step at a time
          </div>
          
          <p className="text-xl text-gray-500 mb-12 max-w-3xl mx-auto font-light leading-relaxed">
            Get personalized learning paths, practice interviews with AI, and discover opportunities 
            tailored to your career goals. Your AI-powered career coach is ready to guide you.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <Button 
              size="lg" 
              onClick={handleGetStarted}
              className="bg-black hover:bg-gray-800 text-white px-8 py-4 h-12 text-base"
            >
              {user ? 'Continue Your Journey' : 'Start Your Journey'}
              <ArrowRight className="ml-2" size={20} />
            </Button>
            <Button 
              size="lg" 
              variant="outline" 
              className="border-gray-300 text-gray-700 hover:bg-gray-50 px-8 py-4 h-12 text-base"
              onClick={() => {
                document.getElementById('features')?.scrollIntoView({ behavior: 'smooth' });
              }}
            >
              See How It Works
            </Button>
          </div>
          
          {!user && (
            <p className="text-gray-400 text-sm">
              Free to start • No credit card required • Join 10,000+ professionals
            </p>
          )}
        </div>
      </section>

      {/* Features Grid */}
      <section id="features" className="px-6 py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-light text-gray-900 mb-4">
              Everything you need to succeed
            </h2>
            <p className="text-gray-500 text-xl font-light max-w-2xl mx-auto">
              Comprehensive AI-powered tools designed to accelerate your career growth
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card className="p-8 bg-white border-0 shadow-sm hover:shadow-lg transition-all duration-300">
              <div className="w-12 h-12 bg-rose-100 rounded-xl flex items-center justify-center mb-6">
                <Target className="text-rose-600" size={24} />
              </div>
              <h3 className="text-xl font-medium text-gray-900 mb-3">Personalized Learning Paths</h3>
              <p className="text-gray-600 font-light leading-relaxed">
                AI creates custom curricula based on your goals, current skills, and industry trends.
              </p>
            </Card>

            <Card className="p-8 bg-white border-0 shadow-sm hover:shadow-lg transition-all duration-300">
              <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center mb-6">
                <Video className="text-purple-600" size={24} />
              </div>
              <h3 className="text-xl font-medium text-gray-900 mb-3">AI Interview Practice</h3>
              <p className="text-gray-600 font-light leading-relaxed">
                Practice with AI interviewers that adapt to your industry and provide real-time feedback.
              </p>
            </Card>

            <Card className="p-8 bg-white border-0 shadow-sm hover:shadow-lg transition-all duration-300">
              <div className="w-12 h-12 bg-sky-100 rounded-xl flex items-center justify-center mb-6">
                <TrendingUp className="text-sky-600" size={24} />
              </div>
              <h3 className="text-xl font-medium text-gray-900 mb-3">Skill Assessment</h3>
              <p className="text-gray-600 font-light leading-relaxed">
                Comprehensive evaluations to identify strengths and areas for improvement.
              </p>
            </Card>

            <Card className="p-8 bg-white border-0 shadow-sm hover:shadow-lg transition-all duration-300">
              <div className="w-12 h-12 bg-amber-100 rounded-xl flex items-center justify-center mb-6">
                <Briefcase className="text-amber-600" size={24} />
              </div>
              <h3 className="text-xl font-medium text-gray-900 mb-3">Smart Job Matching</h3>
              <p className="text-gray-600 font-light leading-relaxed">
                AI-powered job recommendations based on your skills, goals, and market demand.
              </p>
            </Card>

            <Card className="p-8 bg-white border-0 shadow-sm hover:shadow-lg transition-all duration-300">
              <div className="w-12 h-12 bg-emerald-100 rounded-xl flex items-center justify-center mb-6">
                <BookOpen className="text-emerald-600" size={24} />
              </div>
              <h3 className="text-xl font-medium text-gray-900 mb-3">Curated Resources</h3>
              <p className="text-gray-600 font-light leading-relaxed">
                Access courses, papers, and guides from top platforms, all personalized for you.
              </p>
            </Card>

            <Card className="p-8 bg-white border-0 shadow-sm hover:shadow-lg transition-all duration-300">
              <div className="w-12 h-12 bg-orange-100 rounded-xl flex items-center justify-center mb-6">
                <FileText className="text-orange-600" size={24} />
              </div>
              <h3 className="text-xl font-medium text-gray-900 mb-3">Resume & Cover Letters</h3>
              <p className="text-gray-600 font-light leading-relaxed">
                AI-enhanced resume and cover letter optimization tailored to specific roles and industries.
              </p>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="px-6 py-20">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-light text-gray-900 mb-6">
            Ready to transform your career?
          </h2>
          <p className="text-xl text-gray-500 mb-8 font-light">
            Join thousands of professionals who are already accelerating their careers with AI
          </p>
          {!user && (
            <Button 
              size="lg" 
              onClick={handleGetStarted}
              className="bg-black hover:bg-gray-800 text-white px-8 py-4 h-12 text-base"
            >
              Start Your Journey Now - It's Free
              <ArrowRight className="ml-2" size={20} />
            </Button>
          )}
        </div>
      </section>

      {/* Subtle background pattern */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none opacity-5">
        <div className="absolute -top-40 -right-32 w-80 h-80 bg-blue-600 rounded-full blur-3xl"></div>
        <div className="absolute -bottom-40 -left-32 w-80 h-80 bg-purple-600 rounded-full blur-3xl"></div>
      </div>
    </div>
  );
};

export default Index;
