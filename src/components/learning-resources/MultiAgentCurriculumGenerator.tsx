
import React, { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  Brain, 
  Users, 
  CheckCircle, 
  Loader2, 
  ArrowRight,
  Eye,
  ThumbsUp,
  FileText,
  Lightbulb
} from 'lucide-react';

interface MultiAgentCurriculumGeneratorProps {
  curriculum: any;
  onComplete: (fullCourse: any) => void;
}

const MultiAgentCurriculumGenerator = ({ curriculum, onComplete }: MultiAgentCurriculumGeneratorProps) => {
  const [currentStep, setCurrentStep] = useState<'creation' | 'review' | 'approval' | 'content-generation' | 'completed'>('creation');
  const [isProcessing, setIsProcessing] = useState(false);
  const [agentOutputs, setAgentOutputs] = useState<any>({});
  const [fullCourseContent, setFullCourseContent] = useState<any>(null);

  const agents = [
    {
      id: 'creator',
      name: 'Curriculum Creator',
      role: 'Creates detailed curriculum structure',
      icon: Brain,
      color: 'blue'
    },
    {
      id: 'reviewer',
      name: 'Content Reviewer',
      role: 'Reviews and refines curriculum quality',
      icon: Eye,
      color: 'purple'
    },
    {
      id: 'approver',
      name: 'Quality Approver',
      role: 'Final approval and optimization',
      icon: ThumbsUp,
      color: 'green'
    }
  ];

  const contentAgents = [
    {
      id: 'content-creator',
      name: 'Content Creator',
      role: 'Generates detailed course materials',
      icon: FileText,
      color: 'orange'
    },
    {
      id: 'exercise-creator',
      name: 'Exercise Designer',
      role: 'Creates practical exercises and assessments',
      icon: Lightbulb,
      color: 'pink'
    },
    {
      id: 'content-reviewer',
      name: 'Content Quality Checker',
      role: 'Reviews and optimizes full course content',
      icon: CheckCircle,
      color: 'emerald'
    }
  ];

  const simulateAgentWork = async (agentId: string, input: any) => {
    // Simulate processing time
    await new Promise(resolve => setTimeout(resolve, 2000 + Math.random() * 3000));
    
    const responses = {
      creator: {
        output: `Enhanced curriculum structure with detailed learning objectives, prerequisites, and assessment criteria for: ${curriculum.topic}`,
        details: 'Created comprehensive module breakdown with learning paths and skill progression mapping.'
      },
      reviewer: {
        output: 'Reviewed curriculum for industry alignment and learning effectiveness',
        details: 'Validated content against current industry standards and added practical application components.'
      },
      approver: {
        output: 'Approved curriculum with final optimizations and quality assurance',
        details: 'Confirmed curriculum meets professional standards and learning objectives.'
      },
      'content-creator': {
        output: 'Generated detailed course materials including lectures, readings, and multimedia content',
        details: 'Created comprehensive learning materials with interactive elements and real-world examples.'
      },
      'exercise-creator': {
        output: 'Designed practical exercises, projects, and assessment frameworks',
        details: 'Developed hands-on activities that reinforce learning objectives and build practical skills.'
      },
      'content-reviewer': {
        output: 'Final quality review and content optimization completed',
        details: 'Ensured content consistency, accuracy, and optimal learning progression.'
      }
    };

    return responses[agentId as keyof typeof responses];
  };

  const runMultiAgentWorkflow = async () => {
    setIsProcessing(true);
    setCurrentStep('creation');

    try {
      // Step 1: Creation Agent
      const creatorOutput = await simulateAgentWork('creator', curriculum);
      setAgentOutputs(prev => ({ ...prev, creator: creatorOutput }));

      // Step 2: Review Agent
      setCurrentStep('review');
      const reviewerOutput = await simulateAgentWork('reviewer', creatorOutput);
      setAgentOutputs(prev => ({ ...prev, reviewer: reviewerOutput }));

      // Step 3: Approval Agent
      setCurrentStep('approval');
      const approverOutput = await simulateAgentWork('approver', reviewerOutput);
      setAgentOutputs(prev => ({ ...prev, approver: approverOutput }));

      setCurrentStep('completed');
    } catch (error) {
      console.error('Error in multi-agent workflow:', error);
    } finally {
      setIsProcessing(false);
    }
  };

  const generateFullCourseContent = async () => {
    setIsProcessing(true);
    setCurrentStep('content-generation');

    try {
      // Content Creation Agent
      const contentOutput = await simulateAgentWork('content-creator', agentOutputs);
      setAgentOutputs(prev => ({ ...prev, 'content-creator': contentOutput }));

      // Exercise Creation Agent
      const exerciseOutput = await simulateAgentWork('exercise-creator', contentOutput);
      setAgentOutputs(prev => ({ ...prev, 'exercise-creator': exerciseOutput }));

      // Content Review Agent
      const finalReviewOutput = await simulateAgentWork('content-reviewer', exerciseOutput);
      setAgentOutputs(prev => ({ ...prev, 'content-reviewer': finalReviewOutput }));

      // Generate mock full course content
      const mockFullCourse = {
        title: curriculum.topic,
        modules: [
          {
            id: 1,
            title: 'Foundation Module',
            lessons: ['Introduction', 'Core Concepts', 'Basic Principles'],
            exercises: ['Hands-on Lab 1', 'Quiz 1', 'Mini Project'],
            duration: '2 weeks'
          },
          {
            id: 2,
            title: 'Intermediate Module',
            lessons: ['Advanced Concepts', 'Practical Applications', 'Case Studies'],
            exercises: ['Project 1', 'Peer Review', 'Assessment'],
            duration: '3 weeks'
          },
          {
            id: 3,
            title: 'Advanced Module',
            lessons: ['Expert Techniques', 'Industry Practices', 'Innovation'],
            exercises: ['Capstone Project', 'Portfolio Development', 'Final Assessment'],
            duration: '3 weeks'
          }
        ],
        totalDuration: '8 weeks',
        generatedBy: 'Multi-Agent Workflow',
        timestamp: new Date().toISOString()
      };

      setFullCourseContent(mockFullCourse);
      onComplete(mockFullCourse);
      setCurrentStep('completed');
    } catch (error) {
      console.error('Error generating full course content:', error);
    } finally {
      setIsProcessing(false);
    }
  };

  const getStepAgents = () => {
    if (currentStep === 'content-generation') return contentAgents;
    return agents;
  };

  const getCurrentAgentIndex = () => {
    const stepAgents = getStepAgents();
    if (currentStep === 'creation') return 0;
    if (currentStep === 'review') return 1;
    if (currentStep === 'approval') return 2;
    if (currentStep === 'content-generation') {
      // Simulate progression through content agents
      return Math.min(2, Object.keys(agentOutputs).filter(key => 
        ['content-creator', 'exercise-creator', 'content-reviewer'].includes(key)
      ).length);
    }
    return -1;
  };

  if (currentStep === 'completed' && fullCourseContent) {
    return (
      <Card className="p-8 bg-gradient-to-br from-emerald-50 to-green-50 border-emerald-200">
        <div className="text-center space-y-6">
          <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mx-auto">
            <CheckCircle className="w-8 h-8 text-emerald-600" />
          </div>
          <h3 className="text-2xl font-light text-emerald-900">Full Course Content Generated!</h3>
          <p className="text-emerald-700 font-light">
            Your complete course with {fullCourseContent.modules.length} modules has been generated by our AI agents.
          </p>
          
          <div className="bg-white rounded-lg p-6 border border-emerald-200 text-left">
            <h4 className="font-semibold text-emerald-900 mb-4">Course Overview</h4>
            <div className="space-y-3">
              {fullCourseContent.modules.map((module: any, index: number) => (
                <div key={module.id} className="flex justify-between items-center">
                  <span className="text-emerald-800">Module {index + 1}: {module.title}</span>
                  <Badge variant="secondary" className="bg-emerald-100 text-emerald-700">
                    {module.duration}
                  </Badge>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Card>
    );
  }

  return (
    <Card className="p-8 space-y-6">
      <div className="text-center">
        <h3 className="text-2xl font-light text-gray-900 mb-2">Multi-Agent Curriculum Workflow</h3>
        <p className="text-gray-600 font-light">
          {currentStep === 'content-generation' 
            ? 'AI agents are generating your complete course content...' 
            : 'AI agents are collaborating to create your perfect curriculum...'
          }
        </p>
      </div>

      {/* Agent Progress */}
      <div className="space-y-4">
        {getStepAgents().map((agent, index) => {
          const Icon = agent.icon;
          const isActive = getCurrentAgentIndex() === index;
          const isCompleted = getCurrentAgentIndex() > index;
          const agentOutput = agentOutputs[agent.id];

          return (
            <div key={agent.id} className={`border rounded-lg p-4 transition-all ${
              isActive ? `border-${agent.color}-300 bg-${agent.color}-50` :
              isCompleted ? `border-${agent.color}-200 bg-${agent.color}-25` :
              'border-gray-200 bg-gray-50'
            }`}>
              <div className="flex items-center gap-4">
                <div className={`w-12 h-12 rounded-full flex items-center justify-center ${
                  isCompleted ? `bg-${agent.color}-500 text-white` :
                  isActive ? `bg-${agent.color}-400 text-white` :
                  'bg-gray-300 text-gray-600'
                }`}>
                  {isCompleted ? (
                    <CheckCircle className="w-6 h-6" />
                  ) : isActive && isProcessing ? (
                    <Loader2 className="w-6 h-6 animate-spin" />
                  ) : (
                    <Icon className="w-6 h-6" />
                  )}
                </div>
                
                <div className="flex-1">
                  <h4 className="font-medium text-gray-900">{agent.name}</h4>
                  <p className="text-sm text-gray-600">{agent.role}</p>
                  {agentOutput && (
                    <div className="mt-2 p-3 bg-white rounded border">
                      <p className="text-sm font-medium text-gray-800">{agentOutput.output}</p>
                      <p className="text-xs text-gray-600 mt-1">{agentOutput.details}</p>
                    </div>
                  )}
                </div>

                <div className="text-right">
                  {isCompleted && (
                    <Badge variant="secondary" className={`bg-${agent.color}-100 text-${agent.color}-700`}>
                      Completed
                    </Badge>
                  )}
                  {isActive && isProcessing && (
                    <Badge variant="secondary" className={`bg-${agent.color}-100 text-${agent.color}-700`}>
                      Working...
                    </Badge>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Action Buttons */}
      <div className="flex gap-4 justify-center">
        {currentStep === 'completed' && !fullCourseContent && (
          <Button
            onClick={generateFullCourseContent}
            disabled={isProcessing}
            className="bg-blue-500 hover:bg-blue-600 text-white"
          >
            {isProcessing ? (
              <>
                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                Generating Content...
              </>
            ) : (
              <>
                Generate Full Course Content
                <ArrowRight className="w-4 h-4 ml-2" />
              </>
            )}
          </Button>
        )}

        {currentStep !== 'completed' && !isProcessing && (
          <Button
            onClick={runMultiAgentWorkflow}
            className="bg-blue-500 hover:bg-blue-600 text-white"
          >
            <Users className="w-4 h-4 mr-2" />
            Start Multi-Agent Workflow
          </Button>
        )}
      </div>
    </Card>
  );
};

export default MultiAgentCurriculumGenerator;
