import React, { useState } from 'react';
import LearningResourcesHeader from '@/components/learning-resources/LearningResourcesHeader';
import LearningResourcesContent from '@/components/learning-resources/LearningResourcesContent';
import PlatformDialog from '@/components/learning-resources/PlatformDialog';
import LearningPathDisplay from '@/components/learning-resources/LearningPathDisplay';
import CourseCurriculumGenerator from '@/components/learning-resources/CourseCurriculumGenerator';
import SkillsAssessmentSummary from '@/components/learning-resources/SkillsAssessmentSummary';
import ReviewSystem from '@/components/learning-resources/ReviewSystem';
import PageTagline from '@/components/common/PageTagline';
import CallToAction from '@/components/common/CallToAction';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { ExternalLink, Send } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const LearningResources = () => {
  const navigate = useNavigate();
  const [embeddedPlatform, setEmbeddedPlatform] = useState<{name: string, url: string} | null>(null);
  const [isMaximized, setIsMaximized] = useState(false);
  const [agentQuery, setAgentQuery] = useState('');
  const [agentResponse, setAgentResponse] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  // Mock learning path data - in real app, this would come from state/API
  const mockLearningPath = {
    title: 'Full Stack Development Path',
    modules: [
      {
        id: 1,
        title: 'JavaScript Fundamentals',
        status: 'completed' as const,
        duration: '4 weeks',
        progress: 100
      },
      {
        id: 2,
        title: 'React Development',
        status: 'in-progress' as const,
        duration: '6 weeks',
        progress: 65
      },
      {
        id: 3,
        title: 'Backend Development',
        status: 'locked' as const,
        duration: '8 weeks',
        progress: 0
      }
    ],
    overallProgress: 55
  };

  const resourceLinks = [
    { name: 'Coursera', url: 'https://coursera.org', color: 'bg-blue-25 hover:bg-blue-50 border-blue-100', embeddable: false },
    { name: 'edX', url: 'https://edx.org', color: 'bg-purple-25 hover:bg-purple-50 border-purple-100', embeddable: false },
    { name: 'Udemy', url: 'https://udemy.com', color: 'bg-orange-25 hover:bg-orange-50 border-orange-100', embeddable: false },
    { name: 'Khan Academy', url: 'https://khanacademy.org', color: 'bg-green-25 hover:bg-green-50 border-green-100', embeddable: true },
    { name: 'Pluralsight', url: 'https://pluralsight.com', color: 'bg-pink-25 hover:bg-pink-50 border-pink-100', embeddable: false },
    { name: 'LinkedIn Learning', url: 'https://linkedin.com/learning', color: 'bg-indigo-25 hover:bg-indigo-50 border-indigo-100', embeddable: false },
    { name: 'Skillshare', url: 'https://skillshare.com', color: 'bg-teal-25 hover:bg-teal-50 border-teal-100', embeddable: false },
    { name: 'MasterClass', url: 'https://masterclass.com', color: 'bg-red-25 hover:bg-red-50 border-red-100', embeddable: false },
    { name: 'FreeCodeCamp', url: 'https://freecodecamp.org', color: 'bg-gray-25 hover:bg-gray-50 border-gray-100', embeddable: true },
    { name: 'Codecademy', url: 'https://codecademy.com', color: 'bg-yellow-25 hover:bg-yellow-50 border-yellow-100', embeddable: false },
    { name: 'DataCamp', url: 'https://datacamp.com', color: 'bg-emerald-25 hover:bg-emerald-50 border-emerald-100', embeddable: false },
    { name: 'Udacity', url: 'https://udacity.com', color: 'bg-cyan-25 hover:bg-cyan-50 border-cyan-100', embeddable: false },
    { name: 'Treehouse', url: 'https://teamtreehouse.com', color: 'bg-lime-25 hover:bg-lime-50 border-lime-100', embeddable: false },
    { name: 'Brilliant', url: 'https://brilliant.org', color: 'bg-violet-25 hover:bg-violet-50 border-violet-100', embeddable: false },
    { name: 'MIT OpenCourseWare', url: 'https://ocw.mit.edu', color: 'bg-rose-25 hover:bg-rose-50 border-rose-100', embeddable: true },
    { name: 'IBM SkillsBuild', url: 'https://skillsbuild.org', color: 'bg-blue-25 hover:bg-blue-50 border-blue-100', embeddable: true },
    { name: 'DeepLearning.AI', url: 'https://deeplearning.ai', color: 'bg-purple-25 hover:bg-purple-50 border-purple-100', embeddable: false },
    { name: 'Google AI', url: 'https://ai.google/education', color: 'bg-green-25 hover:bg-green-50 border-green-100', embeddable: false },
    { name: 'OpenAI Learning', url: 'https://platform.openai.com/docs', color: 'bg-gray-25 hover:bg-gray-50 border-gray-100', embeddable: false },
    { name: 'NVIDIA Courses', url: 'https://www.nvidia.com/en-us/training', color: 'bg-green-25 hover:bg-green-50 border-green-100', embeddable: false },
    { name: 'Amazon Training', url: 'https://aws.amazon.com/training', color: 'bg-orange-25 hover:bg-orange-50 border-orange-100', embeddable: false },
    { name: 'Microsoft Learn', url: 'https://learn.microsoft.com', color: 'bg-blue-25 hover:bg-blue-50 border-blue-100', embeddable: true },
    { name: 'Anthropic', url: 'https://anthropic.com', color: 'bg-purple-25 hover:bg-purple-50 border-purple-100', embeddable: false },
    { name: 'Hugging Face', url: 'https://huggingface.co/learn', color: 'bg-yellow-25 hover:bg-yellow-50 border-yellow-100', embeddable: false },
    { name: 'HarvardX', url: 'https://www.edx.org/school/harvardx', color: 'bg-red-25 hover:bg-red-50 border-red-100', embeddable: true },
    { name: 'YouTube', url: 'https://youtube.com', color: 'bg-red-25 hover:bg-red-50 border-red-100', embeddable: true },
    { name: 'Zapier', url: 'https://zapier.com/learn', color: 'bg-orange-25 hover:bg-orange-50 border-orange-100', embeddable: true },
    { name: 'n8n', url: 'https://docs.n8n.io', color: 'bg-pink-25 hover:bg-pink-50 border-pink-100', embeddable: true }
  ];

  const agentPlatforms = [
    { name: 'Flowise', url: 'https://flowiseai.com', description: 'Drag-and-drop visual builder for LLM-powered workflows' },
    { name: 'Botpress', url: 'https://botpress.com', description: 'Visual workflow designer for chatbots and automation' },
    { name: 'Langflow', url: 'https://langflow.org', description: 'Visual IDE for LangChain with pre-built templates' },
    { name: 'n8n', url: 'https://n8n.io', description: 'Visual orchestration of AI agents' },
    { name: 'AutoGen', url: 'https://github.com/microsoft/autogen', description: 'Multi-agent orchestration framework' },
    { name: 'CrewAI', url: 'https://crewai.com', description: 'Multi-agent orchestration with role-based teams' },
    { name: 'LangChain', url: 'https://langchain.com', description: 'Framework for LLM-powered applications' },
    { name: 'Semantic Kernel', url: 'https://github.com/microsoft/semantic-kernel', description: 'Modular AI orchestration framework' }
  ];

  const handlePlatformClick = (platform: { name: string; url: string }) => {
    console.log('Clicked platform:', platform.name);
    
    const platformConfig = resourceLinks.find(link => link.name === platform.name);
    
    if (platformConfig?.embeddable) {
      setEmbeddedPlatform(platform);
    } else {
      window.open(platform.url, '_blank');
    }
  };

  const handleAgentQuery = async () => {
    if (!agentQuery.trim()) return;
    
    setIsLoading(true);
    // Simulate AI response
    setTimeout(() => {
      setAgentResponse(`Here's detailed information about "${agentQuery}":

AI agents are autonomous software programs that can perceive their environment, make decisions, and take actions to achieve specific goals. They are becoming increasingly important in automation, customer service, data analysis, and many other domains.

Key aspects of ${agentQuery}:
• Autonomous decision-making capabilities
• Integration with various tools and APIs
• Scalable deployment options
• Multi-modal interaction support
• Customizable behavior patterns

The platforms listed above offer different approaches to building and deploying agents, from no-code visual builders to sophisticated code-first frameworks. Each has its own strengths depending on your technical requirements and use case.`);
      setIsLoading(false);
    }, 2000);
  };

  const handleCloseEmbedded = () => {
    setEmbeddedPlatform(null);
    setIsMaximized(false);
  };

  const handleToggleMaximize = () => {
    setIsMaximized(!isMaximized);
  };

  const handleOpenInNewTab = (url: string) => {
    window.open(url, '_blank');
  };

  return (
    <div className="space-y-8">
      <PageTagline />
      <LearningResourcesHeader />
      
      {/* Skills Assessment Summary */}
      <div className="space-y-6">
        <SkillsAssessmentSummary />
      </div>

      {/* Your Learning Path Section */}
      <div className="space-y-6">
        <div className="space-y-4">
          <h2 className="text-2xl font-light text-gray-800">Your Learning Path</h2>
          <LearningPathDisplay learningPath={mockLearningPath} />
        </div>
      </div>

      {/* AI Course Curriculum Generator */}
      <div className="space-y-4">
        <h2 className="text-2xl font-light text-gray-800">AI Course Curriculum Generator</h2>
        <CourseCurriculumGenerator />
      </div>

      {/* Explore Agents Section */}
      <div className="space-y-4">
        <h2 className="text-2xl font-light text-gray-800">Explore Agents</h2>
        
        {/* Agent Platforms Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          {agentPlatforms.map((platform, index) => (
            <Card key={index} className="p-4 border border-gray-100 hover:shadow-md transition-shadow cursor-pointer" onClick={() => window.open(platform.url, '_blank')}>
              <div className="flex items-center justify-between mb-2">
                <h3 className="font-medium text-gray-800">{platform.name}</h3>
                <ExternalLink className="w-4 h-4 text-gray-400" />
              </div>
              <p className="text-sm text-gray-600">{platform.description}</p>
            </Card>
          ))}
        </div>

        {/* AI Agent Query Section */}
        <Card className="p-6 bg-gradient-to-r from-purple-25 to-indigo-25 border-purple-100">
          <h3 className="text-lg font-medium text-gray-800 mb-4">Ask AI About Agents</h3>
          <div className="space-y-4">
            <Textarea
              placeholder="Ask anything about AI agents, frameworks, or specific platforms..."
              value={agentQuery}
              onChange={(e) => setAgentQuery(e.target.value)}
              className="min-h-[100px]"
            />
            <Button 
              onClick={handleAgentQuery}
              disabled={isLoading || !agentQuery.trim()}
              className="bg-purple-50 hover:bg-purple-100 text-purple-700 border border-purple-200"
            >
              <Send className="w-4 h-4 mr-2" />
              {isLoading ? 'Generating...' : 'Ask AI'}
            </Button>
            
            {agentResponse && (
              <div className="mt-4 p-4 bg-white rounded-lg border border-purple-100">
                <h4 className="font-medium text-gray-800 mb-2">AI Response:</h4>
                <div className="text-gray-700 whitespace-pre-line">{agentResponse}</div>
              </div>
            )}
          </div>
        </Card>
      </div>

      {/* Learning Resources Section */}
      <div className="space-y-4">
        <h2 className="text-2xl font-light text-gray-800">Popular Learning Platforms</h2>
        <LearningResourcesContent 
          resourceLinks={resourceLinks}
          onPlatformClick={handlePlatformClick}
        />
      </div>

      {/* Review System for Featured Resource */}
      <div className="space-y-4">
        <h2 className="text-2xl font-light text-gray-800">Featured Resource Reviews</h2>
        <ReviewSystem 
          resourceId="ai-agents-course" 
          resourceTitle="AI Agents Complete Course - HuggingFace" 
        />
      </div>
      
      <PlatformDialog
        embeddedPlatform={embeddedPlatform}
        isMaximized={isMaximized}
        onClose={handleCloseEmbedded}
        onToggleMaximize={handleToggleMaximize}
        onOpenInNewTab={handleOpenInNewTab}
      />

      {/* Call to Action */}
      <CallToAction
        title="Ready to Accelerate Your Learning?"
        description="Take your skills to the next level with personalized learning paths and expert-curated resources."
        primaryAction={{
          label: "Create Learning Path",
          onClick: () => navigate('/learning-path')
        }}
        secondaryAction={{
          label: "Take Skills Assessment",
          onClick: () => navigate('/skill-assessment')
        }}
      />
    </div>
  );
};

export default LearningResources;
