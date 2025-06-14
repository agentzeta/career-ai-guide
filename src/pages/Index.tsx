
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowRight, Target, TrendingUp, Users, BookOpen, Video, Award, Brain, Briefcase, FileText } from "lucide-react";
import { Link } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";

const Index = () => {
  const { user } = useAuth();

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
              <Link to="/dashboard">
                <Button className="bg-openai-green hover:bg-openai-green/90 text-white">
                  Go to Dashboard
                </Button>
              </Link>
            ) : (
              <>
                <Link to="/auth">
                  <Button variant="ghost" className="text-white hover:bg-white/10">
                    Sign In
                  </Button>
                </Link>
                <Link to="/auth">
                  <Button className="bg-openai-green hover:bg-openai-green/90 text-white">
                    Get Started
                  </Button>
                </Link>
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
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-6 leading-tight">
            Accelerate Your Career with{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-openai-green to-blue-400">
              AI Intelligence
            </span>
          </h1>
          <p className="text-xl text-gray-300 mb-8 max-w-3xl mx-auto">
            Get personalized learning paths, practice interviews with AI, and discover opportunities 
            tailored to your career goals. Your AI-powered career coach is ready to guide you.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            {user ? (
              <Link to="/dashboard">
                <Button size="lg" className="bg-openai-green hover:bg-openai-green/90 text-white px-8 py-3">
                  Continue Your Journey
                  <ArrowRight className="ml-2" size={20} />
                </Button>
              </Link>
            ) : (
              <>
                <Link to="/auth">
                  <Button size="lg" className="bg-openai-green hover:bg-openai-green/90 text-white px-8 py-3">
                    Start Free Today
                    <ArrowRight className="ml-2" size={20} />
                  </Button>
                </Link>
                <Link to="/auth">
                  <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-slate-900 px-8 py-3">
                    Watch Demo
                  </Button>
                </Link>
              </>
            )}
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="relative z-10 px-4 py-20">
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
            <Card className="glass-card p-8 hover-lift border-white/10">
              <Target className="text-openai-green mb-4" size={32} />
              <h3 className="text-xl font-semibold text-white mb-3">Personalized Learning Paths</h3>
              <p className="text-gray-300">
                AI creates custom curricula based on your goals, current skills, and industry trends.
              </p>
            </Card>

            <Card className="glass-card p-8 hover-lift border-white/10">
              <Video className="text-openai-purple mb-4" size={32} />
              <h3 className="text-xl font-semibold text-white mb-3">AI Interview Practice</h3>
              <p className="text-gray-300">
                Practice with AI interviewers that adapt to your industry and provide real-time feedback.
              </p>
            </Card>

            <Card className="glass-card p-8 hover-lift border-white/10">
              <TrendingUp className="text-blue-400 mb-4" size={32} />
              <h3 className="text-xl font-semibold text-white mb-3">Skill Assessment</h3>
              <p className="text-gray-300">
                Comprehensive evaluations to identify strengths and areas for improvement.
              </p>
            </Card>

            <Card className="glass-card p-8 hover-lift border-white/10">
              <Briefcase className="text-yellow-400 mb-4" size={32} />
              <h3 className="text-xl font-semibold text-white mb-3">Smart Job Matching</h3>
              <p className="text-gray-300">
                AI-powered job recommendations based on your skills, goals, and market demand.
              </p>
            </Card>

            <Card className="glass-card p-8 hover-lift border-white/10">
              <BookOpen className="text-emerald-400 mb-4" size={32} />
              <h3 className="text-xl font-semibold text-white mb-3">Curated Resources</h3>
              <p className="text-gray-300">
                Access courses, papers, and guides from top platforms, all personalized for you.
              </p>
            </Card>

            <Card className="glass-card p-8 hover-lift border-white/10">
              <FileText className="text-orange-400 mb-4" size={32} />
              <h3 className="text-xl font-semibold text-white mb-3">Resume Builder</h3>
              <p className="text-gray-300">
                AI-enhanced resume optimization tailored to specific roles and industries.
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
            <Link to="/auth">
              <Button size="lg" className="bg-openai-green hover:bg-openai-green/90 text-white px-8 py-3">
                Get Started Now - It's Free
                <ArrowRight className="ml-2" size={20} />
              </Button>
            </Link>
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
