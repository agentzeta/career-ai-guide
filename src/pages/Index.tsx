
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowRight, Target, TrendingUp, Users, BookOpen, Video, Award, Brain, Briefcase, FileText } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";

const Index = () => {
  const { user } = useAuth();
  const navigate = useNavigate();

  const handleGetStarted = () => {
    if (user) {
      // If user is logged in, take them to their next step in the journey
      navigate('/dashboard');
    } else {
      // If not logged in, take them to sign up
      navigate('/auth');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      {/* Header */}
      <header className="relative z-10 px-4 py-6">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Brain className="text-openai-green" size={32} />
            <span className="text-xl font-bold text-white">CareerAI Pro</span>
          </div>
          <div className="flex items-center space-x-4">
            {user ? (
              <Button 
                onClick={() => navigate('/dashboard')}
                className="bg-openai-green hover:bg-openai-green/90 text-white"
              >
                Go to Dashboard
              </Button>
            ) : (
              <>
                <Button 
                  onClick={() => navigate('/auth')}
                  variant="ghost" 
                  className="text-white hover:bg-white/10"
                >
                  Sign In
                </Button>
                <Button 
                  onClick={handleGetStarted}
                  className="bg-openai-green hover:bg-openai-green/90 text-white"
                >
                  Start Your Journey
                </Button>
              </>
            )}
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative z-10 px-4 py-20">
        <div className="max-w-4xl mx-auto text-center">
          <Badge className="mb-6 bg-openai-green/20 text-openai-green border-openai-green/30">
            AI-Powered Career Development
          </Badge>
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-4 leading-tight">
            Accelerate Your Career with{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-openai-green to-blue-400">
              AI Intelligence
            </span>
          </h1>
          <div className="text-2xl text-purple-300 font-medium mb-6">
            Ace your career one step at a time
          </div>
          <p className="text-xl text-gray-300 mb-8 max-w-3xl mx-auto">
            Get personalized learning paths, practice interviews with AI, and discover opportunities 
            tailored to your career goals. Your AI-powered career coach is ready to guide you.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              size="lg" 
              onClick={handleGetStarted}
              className="bg-openai-green hover:bg-openai-green/90 text-white px-8 py-3"
            >
              {user ? 'Continue Your Journey' : 'Start Your Journey'}
              <ArrowRight className="ml-2" size={20} />
            </Button>
            <Button 
              size="lg" 
              variant="outline" 
              className="border-white text-white hover:bg-white hover:text-slate-900 px-8 py-3"
              onClick={() => {
                // Scroll to features section for demo
                document.getElementById('features')?.scrollIntoView({ behavior: 'smooth' });
              }}
            >
              See How It Works
            </Button>
          </div>
          
          {!user && (
            <p className="text-gray-400 text-sm mt-4">
              Free to start • No credit card required • Join 10,000+ professionals
            </p>
          )}
        </div>
      </section>

      {/* Features Grid */}
      <section id="features" className="relative z-10 px-4 py-20">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Everything You Need to Succeed
            </h2>
            <p className="text-gray-300 text-lg max-w-2xl mx-auto">
              Comprehensive AI-powered tools designed to accelerate your career growth
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card className="glass-card p-8 hover-lift border-white/10 bg-gradient-to-br from-rose-50 to-pink-100 border-rose-200">
              <Target className="text-rose-600 mb-4" size={32} />
              <h3 className="text-xl font-semibold text-rose-900 mb-3">Personalized Learning Paths</h3>
              <p className="text-rose-700">
                AI creates custom curricula based on your goals, current skills, and industry trends.
              </p>
            </Card>

            <Card className="glass-card p-8 hover-lift border-white/10 bg-gradient-to-br from-purple-50 to-violet-100 border-purple-200">
              <Video className="text-purple-600 mb-4" size={32} />
              <h3 className="text-xl font-semibold text-purple-900 mb-3">AI Interview Practice</h3>
              <p className="text-purple-700">
                Practice with AI interviewers that adapt to your industry and provide real-time feedback.
              </p>
            </Card>

            <Card className="glass-card p-8 hover-lift border-white/10 bg-gradient-to-br from-sky-50 to-blue-100 border-sky-200">
              <TrendingUp className="text-sky-600 mb-4" size={32} />
              <h3 className="text-xl font-semibold text-sky-900 mb-3">Skill Assessment</h3>
              <p className="text-sky-700">
                Comprehensive evaluations to identify strengths and areas for improvement.
              </p>
            </Card>

            <Card className="glass-card p-8 hover-lift border-white/10 bg-gradient-to-br from-amber-50 to-yellow-100 border-amber-200">
              <Briefcase className="text-amber-600 mb-4" size={32} />
              <h3 className="text-xl font-semibold text-amber-900 mb-3">Smart Job Matching</h3>
              <p className="text-amber-700">
                AI-powered job recommendations based on your skills, goals, and market demand.
              </p>
            </Card>

            <Card className="glass-card p-8 hover-lift border-white/10 bg-gradient-to-br from-emerald-50 to-green-100 border-emerald-200">
              <BookOpen className="text-emerald-600 mb-4" size={32} />
              <h3 className="text-xl font-semibold text-emerald-900 mb-3">Curated Resources</h3>
              <p className="text-emerald-700">
                Access courses, papers, and guides from top platforms, all personalized for you.
              </p>
            </Card>

            <Card className="glass-card p-8 hover-lift border-white/10 bg-gradient-to-br from-orange-50 to-amber-100 border-orange-200">
              <FileText className="text-orange-600 mb-4" size={32} />
              <h3 className="text-xl font-semibold text-orange-900 mb-3">Resume & Cover Letters</h3>
              <p className="text-orange-700">
                AI-enhanced resume and cover letter optimization tailored to specific roles and industries.
              </p>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative z-10 px-4 py-20">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Ready to Transform Your Career?
          </h2>
          <p className="text-xl text-gray-300 mb-8">
            Join thousands of professionals who are already accelerating their careers with AI
          </p>
          {!user && (
            <Button 
              size="lg" 
              onClick={handleGetStarted}
              className="bg-openai-green hover:bg-openai-green/90 text-white px-8 py-3"
            >
              Start Your Journey Now - It's Free
              <ArrowRight className="ml-2" size={20} />
            </Button>
          )}
        </div>
      </section>

      {/* Background Effects */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-32 w-80 h-80 bg-openai-green/20 rounded-full blur-3xl"></div>
        <div className="absolute -bottom-40 -left-32 w-80 h-80 bg-openai-purple/20 rounded-full blur-3xl"></div>
      </div>
    </div>
  );
};

export default Index;
