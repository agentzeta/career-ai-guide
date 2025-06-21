
import React from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { 
  FileText, 
  Video, 
  User, 
  Download,
  ExternalLink,
  PenTool,
  Target,
  Star,
  Sparkles,
  Crown
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import BreadcrumbNav from '@/components/common/BreadcrumbNav';
import CallToAction from '@/components/common/CallToAction';
import YourTalentLogo from '@/components/common/YourTalentLogo';

const CareerTools = () => {
  const navigate = useNavigate();

  const breadcrumbItems = [
    { label: 'Home', path: '/dashboard' },
    { label: 'Career Tools', current: true }
  ];

  const tools = [
    {
      title: "Resume Builder",
      description: "Create professional resumes with AI assistance",
      icon: FileText,
      path: "/resume-builder",
      color: "bg-blue-500",
      features: ["AI-Powered", "Multiple Templates", "ATS Optimized"]
    },
    {
      title: "Cover Letter Builder", 
      description: "Generate personalized cover letters instantly",
      icon: PenTool,
      path: "/cover-letter-builder",
      color: "bg-purple-500",
      features: ["AI-Generated", "Role-Specific", "Professional"]
    },
    {
      title: "Interview Practice",
      description: "Practice interviews with AI-powered feedback",
      icon: Video,
      path: "/interview-practice", 
      color: "bg-green-500",
      features: ["Real-time Feedback", "Video Recording", "Industry-Specific"]
    },
    {
      title: "Portfolio Showcase",
      description: "Create your professional showcase page",
      icon: User,
      path: "/your-talent",
      color: "bg-orange-500",
      features: ["Public Profile", "Custom Domain", "Analytics"]
    }
  ];

  return (
    <div className="space-y-8">
      <BreadcrumbNav items={breadcrumbItems} showBackButton={false} />
      
      {/* Beautiful Header */}
      <div className="relative overflow-hidden bg-gradient-to-br from-slate-50 via-white to-cyan-50/40 rounded-2xl p-8 shadow-xl border border-slate-100/50">
        <div className="absolute inset-0 bg-gradient-to-r from-cyan-50/20 via-blue-50/20 to-purple-50/20"></div>
        <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-cyan-100/10 to-transparent rounded-full -translate-y-1/2 translate-x-1/2"></div>
        <div className="absolute bottom-0 left-0 w-28 h-28 bg-gradient-to-tr from-blue-100/10 to-transparent rounded-full translate-y-1/2 -translate-x-1/2"></div>
        
        <div className="relative text-center space-y-6">
          <div className="flex justify-center items-center mb-4">
            <div className="relative p-3 bg-gradient-to-r from-cyan-600 to-blue-700 rounded-xl shadow-lg">
              <PenTool className="text-white text-3xl" />
              <div className="absolute -top-1 -right-1 w-3 h-3 bg-gradient-to-r from-cyan-400 to-blue-400 rounded-full animate-pulse"></div>
            </div>
          </div>
          
          <h1 className="text-4xl font-bold bg-gradient-to-r from-slate-800 via-cyan-700 to-blue-800 bg-clip-text text-transparent leading-tight tracking-tight">
            Career Tools
          </h1>
          
          <p className="text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed">
            Complete toolkit to accelerate your career growth with <span className="bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent font-semibold">AI-powered features</span>
          </p>

          <div className="flex justify-center">
            <div className="bg-gradient-to-r from-purple-100 to-blue-100 px-4 py-2 rounded-full border border-purple-200">
              <span className="text-sm font-medium text-purple-700 flex items-center">
                <Sparkles className="w-4 h-4 mr-2" />
                Powered by AI
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Career Tools Grid */}
      <div className="grid md:grid-cols-2 gap-8">
        {tools.map((tool) => {
          const Icon = tool.icon;
          return (
            <Card key={tool.title} className="p-8 hover:shadow-2xl transition-all duration-300 cursor-pointer group border-2 hover:border-cyan-200" onClick={() => navigate(tool.path)}>
              <div className="space-y-6">
                <div className="flex items-start justify-between">
                  <div className={`w-16 h-16 ${tool.color} rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform shadow-lg`}>
                    <Icon className="w-8 h-8 text-white" />
                  </div>
                  <div className="bg-gradient-to-r from-purple-100 to-blue-100 px-3 py-1 rounded-full">
                    <span className="text-xs font-medium text-purple-700 flex items-center">
                      <Sparkles className="w-3 h-3 mr-1" />
                      AI Powered
                    </span>
                  </div>
                </div>
                
                <div className="space-y-3">
                  <h3 className="text-2xl font-bold text-gray-900">{tool.title}</h3>
                  <p className="text-gray-600 text-lg">{tool.description}</p>
                  
                  <div className="flex flex-wrap gap-2">
                    {tool.features.map((feature, index) => (
                      <span key={index} className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-sm font-medium">
                        {feature}
                      </span>
                    ))}
                  </div>
                </div>
                
                <Button className="w-full bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-700 hover:to-blue-700 text-white">
                  <ExternalLink className="w-4 h-4 mr-2" />
                  Launch Tool
                </Button>
              </div>
            </Card>
          );
        })}
      </div>

      {/* Your Talent Page Highlight */}
      <Card className="p-8 bg-gradient-to-r from-purple-50 to-blue-50 border-2 border-purple-200">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <div className="p-3 bg-gradient-to-r from-purple-600 to-blue-600 rounded-xl">
              <Crown className="w-8 h-8 text-white" />
            </div>
            <div>
              <div className="flex items-center space-x-2 mb-2">
                <YourTalentLogo variant="minimal" size="sm" linkTo="" />
                <h3 className="text-2xl font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
                  Your Talent Page
                </h3>
              </div>
              <p className="text-gray-600">Create your professional showcase with a custom public link</p>
            </div>
          </div>
          <Button onClick={() => navigate('/your-talent')} className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700">
            Create Your Page
          </Button>
        </div>
      </Card>

      {/* Call to Action */}
      <CallToAction
        title="Ready to Build Your Career?"
        description="Use our comprehensive AI-powered career tools to create professional materials and practice your skills."
        primaryAction={{
          label: "Start Building Resume",
          onClick: () => navigate('/resume-builder')
        }}
        secondaryAction={{
          label: "View Your Talent Page",
          onClick: () => navigate('/your-talent')
        }}
      />
    </div>
  );
};

export default CareerTools;
