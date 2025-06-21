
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
  Star
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import BreadcrumbNav from '@/components/common/BreadcrumbNav';
import CallToAction from '@/components/common/CallToAction';
import VideoIntroRecorder from '@/components/career-tools/VideoIntroRecorder';
import MultiAgentResumeSystem from '@/components/resume/MultiAgentResumeSystem';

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
      color: "bg-blue-500"
    },
    {
      title: "Interview Practice",
      description: "Practice interviews with AI-powered feedback",
      icon: Video,
      path: "/interview-practice",
      color: "bg-green-500"
    },
    {
      title: "Your Talent Page",
      description: "Create your professional showcase page",
      icon: User,
      path: "/your-talent",
      color: "bg-purple-500"
    }
  ];

  const handleSuggestionApply = (suggestion: any) => {
    console.log('Applying suggestion:', suggestion);
  };

  const mockResumeData = {
    personalInfo: {},
    experience: [],
    education: [],
    skills: [],
    projects: [],
    certifications: [],
    summary: '',
    achievements: []
  };

  return (
    <div className="space-y-8">
      <BreadcrumbNav items={breadcrumbItems} showBackButton={false} />
      
      <div className="text-center space-y-4">
        <h1 className="text-4xl font-bold text-gray-900">Career Tools</h1>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
          Complete toolkit to accelerate your career growth with AI-powered features
        </p>
      </div>

      {/* Quick Tools Grid */}
      <div className="grid md:grid-cols-3 gap-6">
        {tools.map((tool) => {
          const Icon = tool.icon;
          return (
            <Card key={tool.title} className="p-6 hover:shadow-lg transition-all cursor-pointer group" onClick={() => navigate(tool.path)}>
              <div className="text-center space-y-4">
                <div className={`w-16 h-16 ${tool.color} rounded-lg flex items-center justify-center mx-auto group-hover:scale-110 transition-transform`}>
                  <Icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900">{tool.title}</h3>
                <p className="text-gray-600">{tool.description}</p>
                <Button className="w-full">
                  <ExternalLink className="w-4 h-4 mr-2" />
                  Open Tool
                </Button>
              </div>
            </Card>
          );
        })}
      </div>

      {/* Video Introduction Recorder */}
      <VideoIntroRecorder />

      {/* Multi-Agent Resume System */}
      <MultiAgentResumeSystem 
        resumeData={mockResumeData}
        onSuggestionApply={handleSuggestionApply}
      />

      {/* Call to Action */}
      <CallToAction
        title="Ready to Build Your Career?"
        description="Use our comprehensive career tools to create professional materials and practice your skills."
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
