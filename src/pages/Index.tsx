
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { 
  ArrowRight, 
  Target, 
  BookOpen, 
  Video, 
  TrendingUp,
  Zap,
  Shield,
  Globe
} from 'lucide-react';

const Index = () => {
  const features = [
    {
      icon: Target,
      title: 'AI-Powered Skill Assessment',
      description: 'Get personalized skill evaluations with real-time market demand analysis',
      color: 'text-openai-green'
    },
    {
      icon: BookOpen,
      title: 'Smart Learning Paths',
      description: 'Curated learning journeys tailored to your career goals and timeline',
      color: 'text-openai-purple'
    },
    {
      icon: Video,
      title: 'Interview Practice',
      description: 'AI-powered video analysis with instant feedback on your performance',
      color: 'text-blue-400'
    },
    {
      icon: TrendingUp,
      title: 'Market Intelligence',
      description: 'Real-time job market trends and salary projections for your field',
      color: 'text-emerald-400'
    }
  ];

  const stats = [
    { value: '50K+', label: 'Professionals Trained' },
    { value: '95%', label: 'Success Rate' },
    { value: '500+', label: 'Partner Companies' },
    { value: '24/7', label: 'AI Support' }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-background/50">
      {/* Hero Section */}
      <section className="relative overflow-hidden pt-20 pb-32">
        <div className="absolute inset-0 bg-grid-white/5 bg-grid-16 [mask-image:radial-gradient(white,transparent_70%)]" />
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-8">
            <div className="space-y-4">
              <Badge className="bg-openai-green/20 text-openai-green border-openai-green/30">
                <Zap size={12} className="mr-1" />
                Powered by Advanced AI
              </Badge>
              
              <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold">
                <span className="gradient-text">Transform Your Career</span>
                <br />
                <span className="text-foreground">with AI Intelligence</span>
              </h1>
              
              <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
                The most advanced AI-powered career development platform. Get personalized learning paths, 
                real-time skill assessments, and expert interview coaching.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Link to="/onboarding">
                <Button 
                  size="lg" 
                  className="bg-openai-green hover:bg-openai-green/90 text-white px-8 py-6 text-lg font-semibold animate-glow"
                >
                  Start Your Journey
                  <ArrowRight className="ml-2" size={20} />
                </Button>
              </Link>
              
              <Link to="/dashboard">
                <Button 
                  size="lg" 
                  variant="outline" 
                  className="px-8 py-6 text-lg border-white/20 hover:bg-white/5"
                >
                  View Dashboard
                </Button>
              </Link>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 pt-16">
              {stats.map((stat, index) => (
                <div key={index} className="text-center space-y-2 animate-fade-in" style={{ animationDelay: `${index * 0.1}s` }}>
                  <div className="text-3xl md:text-4xl font-bold gradient-text">
                    {stat.value}
                  </div>
                  <div className="text-muted-foreground">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-4 mb-16">
            <h2 className="text-3xl md:text-4xl font-bold">
              Everything You Need to <span className="gradient-text">Accelerate Your Career</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Our comprehensive platform combines cutting-edge AI with real-world career expertise
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-8">
            {features.map((feature, index) => (
              <Card 
                key={index} 
                className="glass-card p-8 hover-lift animate-fade-in"
                style={{ animationDelay: `${index * 0.2}s` }}
              >
                <div className="flex items-start space-x-4">
                  <div className={`p-3 rounded-xl bg-white/5 ${feature.color}`}>
                    <feature.icon size={24} />
                  </div>
                  <div className="space-y-2">
                    <h3 className="text-xl font-semibold">{feature.title}</h3>
                    <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Trust Section */}
      <section className="py-24 border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-12">
            <div className="space-y-4">
              <h2 className="text-3xl md:text-4xl font-bold">
                Trusted by <span className="gradient-text">Leading Companies</span>
              </h2>
              <p className="text-xl text-muted-foreground">
                Join thousands of professionals who've accelerated their careers with CareerAI Pro
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <Card className="glass-card p-6 text-center">
                <Shield className="mx-auto mb-4 text-openai-green" size={32} />
                <h3 className="text-lg font-semibold mb-2">Enterprise Security</h3>
                <p className="text-muted-foreground">Bank-level encryption and data protection</p>
              </Card>
              
              <Card className="glass-card p-6 text-center">
                <Globe className="mx-auto mb-4 text-openai-purple" size={32} />
                <h3 className="text-lg font-semibold mb-2">Global Reach</h3>
                <p className="text-muted-foreground">Supporting careers across 50+ countries</p>
              </Card>
              
              <Card className="glass-card p-6 text-center">
                <Zap className="mx-auto mb-4 text-blue-400" size={32} />
                <h3 className="text-lg font-semibold mb-2">AI-Powered</h3>
                <p className="text-muted-foreground">Latest GPT and Claude models for accuracy</p>
              </Card>
            </div>

            <div className="pt-8">
              <Link to="/onboarding">
                <Button 
                  size="lg" 
                  className="bg-gradient-to-r from-openai-green to-openai-purple hover:opacity-90 text-white px-12 py-6 text-lg font-semibold"
                >
                  Get Started Today
                  <ArrowRight className="ml-2" size={20} />
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Index;
