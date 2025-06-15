import React from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  FileText, 
  Sparkles, 
  Download, 
  Eye, 
  Zap,
  CheckCircle,
  Target,
  Users,
  TrendingUp
} from 'lucide-react';

interface ResumeBuilderWelcomeProps {
  onNext: () => void;
}

const ResumeBuilderWelcome: React.FC<ResumeBuilderWelcomeProps> = ({ onNext }) => {
  const features = [
    {
      icon: Sparkles,
      title: "AI-Powered Content",
      description: "Smart suggestions and content optimization"
    },
    {
      icon: Eye,
      title: "ATS-Optimized",
      description: "Ensures your resume passes applicant tracking systems"
    },
    {
      icon: Download,
      title: "Multiple Formats",
      description: "Export as PDF, Word, or share online"
    },
    {
      icon: Zap,
      title: "Real-time Preview",
      description: "See changes instantly as you edit"
    }
  ];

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

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      {/* Hero Section */}
      <div className="text-center mb-12">
        <div className="flex items-center justify-center mb-6">
          <FileText className="w-16 h-16 text-blue-600 mr-4" />
          <div>
            <h1 className="text-4xl font-light text-gray-900 mb-2">Create Your Perfect Resume</h1>
            <p className="text-xl text-gray-600">Build a professional resume that gets you hired</p>
          </div>
        </div>
        
        <div className="flex justify-center gap-2 mb-8">
          <Badge className="bg-green-100 text-green-800">Free Templates</Badge>
          <Badge className="bg-blue-100 text-blue-800">AI-Powered</Badge>
          <Badge className="bg-purple-100 text-purple-800">ATS-Optimized</Badge>
        </div>
      </div>

      {/* Stats Section */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <Card key={index} className="text-center p-6 border border-gray-200 hover:shadow-md transition-shadow">
              <Icon className="w-8 h-8 text-blue-600 mx-auto mb-3" />
              <div className="text-2xl font-bold text-gray-900 mb-1">{stat.value}</div>
              <div className="text-sm text-gray-600">{stat.label}</div>
            </Card>
          );
        })}
      </div>

      {/* Why Choose Our Resume Builder */}
      <div className="mb-12">
        <h2 className="text-3xl font-light text-gray-900 text-center mb-8">Why Choose Our Resume Builder</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <Card key={index} className="p-6 text-center border border-gray-200 hover:shadow-md transition-shadow">
                <Icon className="w-10 h-10 text-blue-600 mx-auto mb-4" />
                <h3 className="font-semibold text-gray-900 mb-2">{feature.title}</h3>
                <p className="text-sm text-gray-600 leading-relaxed">{feature.description}</p>
              </Card>
            );
          })}
        </div>
      </div>

      {/* How It Works */}
      <div className="mb-12">
        <h2 className="text-3xl font-light text-gray-900 text-center mb-8">How It Works</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            {
              step: "1",
              title: "Choose Template",
              description: "Select from our professional templates"
            },
            {
              step: "2", 
              title: "Add Your Info",
              description: "Fill in your details with AI assistance"
            },
            {
              step: "3",
              title: "Download & Apply",
              description: "Export your resume and start applying"
            }
          ].map((step, index) => (
            <div key={index} className="text-center">
              <div className="w-12 h-12 bg-blue-600 text-white rounded-full flex items-center justify-center mx-auto mb-4 text-lg font-semibold">
                {step.step}
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">{step.title}</h3>
              <p className="text-gray-600">{step.description}</p>
            </div>
          ))}
        </div>
      </div>

      {/* CTA Section */}
      <Card className="bg-gradient-to-r from-blue-50 to-purple-50 border border-blue-200 p-8 text-center">
        <div className="max-w-2xl mx-auto">
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">
            Ready to Build Your Resume?
          </h2>
          <p className="text-gray-600 mb-6">
            Join thousands of professionals who have landed their dream jobs with our resume builder.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-blue-600 hover:bg-blue-700 text-white px-8" onClick={onNext}>
              <Sparkles className="w-5 h-5 mr-2" />
              Start Building Now
            </Button>
            <Button variant="outline" size="lg" className="border-gray-300">
              View Templates
            </Button>
          </div>
        </div>
      </Card>
    </div>
  );
};

export default ResumeBuilderWelcome;
