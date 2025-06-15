
import React, { useState } from 'react';
import VideoInterviewDemo from '@/components/interview/VideoInterviewDemo';
import PageTagline from '@/components/common/PageTagline';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  Video, 
  MessageCircle, 
  Brain, 
  Target, 
  Clock, 
  BarChart3,
  Play,
  Mic,
  Camera,
  Headphones,
  Star,
  Zap
} from 'lucide-react';

const InterviewPractice = () => {
  const [selectedMode, setSelectedMode] = useState<'video' | 'chat' | null>(null);

  const interviewModes = [
    {
      id: 'video',
      title: 'Video Interview',
      description: 'Practice with AI-powered video interviews that analyze your body language, speech patterns, and responses',
      icon: Video,
      features: ['Real-time feedback', 'Body language analysis', 'Speech pattern evaluation', 'Confidence scoring'],
      color: 'from-blue-500 to-purple-600',
      badge: 'Most Popular'
    },
    {
      id: 'chat',
      title: 'Chat Interview',
      description: 'Interactive text-based interview practice with instant feedback and detailed analysis',
      icon: MessageCircle,
      features: ['Instant responses', 'Grammar analysis', 'Content evaluation', 'Question variety'],
      color: 'from-green-500 to-blue-500',
      badge: 'AI-Powered'
    }
  ];

  const practiceTopics = [
    {
      title: 'Behavioral Questions',
      description: 'STAR method practice for common behavioral interview questions',
      duration: '15-20 min',
      difficulty: 'Beginner',
      icon: Target,
      color: 'bg-blue-50 border-blue-200 text-blue-700'
    },
    {
      title: 'Technical Assessment',
      description: 'Role-specific technical questions and problem-solving scenarios',
      duration: '30-45 min',
      difficulty: 'Intermediate',
      icon: Brain,
      color: 'bg-purple-50 border-purple-200 text-purple-700'
    },
    {
      title: 'Leadership Scenarios',
      description: 'Executive-level questions focusing on leadership and strategic thinking',
      duration: '20-30 min',
      difficulty: 'Advanced',
      icon: BarChart3,
      color: 'bg-orange-50 border-orange-200 text-orange-700'
    }
  ];

  const quickTips = [
    {
      icon: Camera,
      title: 'Camera Setup',
      tip: 'Position camera at eye level, ensure good lighting'
    },
    {
      icon: Mic,
      title: 'Audio Quality',
      tip: 'Use a quiet space with minimal background noise'
    },
    {
      icon: Headphones,
      title: 'Technical Check',
      tip: 'Test your equipment before starting the practice'
    },
    {
      icon: Clock,
      title: 'Time Management',
      tip: 'Practice answering questions within 2-3 minutes'
    }
  ];

  return (
    <div className="space-y-8">
      <PageTagline />
      
      {!selectedMode ? (
        <>
          {/* Header Section */}
          <div className="text-center space-y-4">
            <h1 className="text-4xl font-light text-gray-900">Interview Practice</h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Master your interview skills with AI-powered practice sessions. Get real-time feedback and build confidence.
            </p>
          </div>

          {/* Interview Mode Selection */}
          <div className="grid md:grid-cols-2 gap-6">
            {interviewModes.map((mode) => {
              const Icon = mode.icon;
              return (
                <Card key={mode.id} className="p-8 border-2 border-gray-200 hover:border-blue-300 transition-all cursor-pointer group relative overflow-hidden">
                  {mode.badge && (
                    <div className="absolute top-4 right-4">
                      <Badge className="bg-gradient-to-r from-blue-500 to-purple-500 text-white">
                        {mode.badge === 'Most Popular' && <Star className="w-3 h-3 mr-1" />}
                        {mode.badge === 'AI-Powered' && <Zap className="w-3 h-3 mr-1" />}
                        {mode.badge}
                      </Badge>
                    </div>
                  )}
                  
                  <div className="space-y-6">
                    <div className="flex items-center space-x-4">
                      <div className={`w-16 h-16 rounded-2xl bg-gradient-to-r ${mode.color} flex items-center justify-center group-hover:scale-110 transition-transform`}>
                        <Icon className="w-8 h-8 text-white" />
                      </div>
                      <div>
                        <h3 className="text-2xl font-semibold text-gray-900">{mode.title}</h3>
                        <p className="text-gray-600">{mode.description}</p>
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-2 gap-3">
                      {mode.features.map((feature, index) => (
                        <Badge key={index} variant="secondary" className="justify-center py-2">
                          {feature}
                        </Badge>
                      ))}
                    </div>
                    
                    <Button 
                      onClick={() => setSelectedMode(mode.id as 'video' | 'chat')}
                      className="w-full bg-gray-900 hover:bg-gray-800 text-white py-3"
                    >
                      <Play className="w-4 h-4 mr-2" />
                      Start {mode.title}
                    </Button>
                  </div>
                </Card>
              );
            })}
          </div>

          {/* Practice Topics */}
          <div className="space-y-6">
            <div className="text-center">
              <h2 className="text-2xl font-light text-gray-900 mb-2">Practice Topics</h2>
              <p className="text-gray-600">Choose from different interview scenarios based on your experience level</p>
            </div>
            
            <div className="grid md:grid-cols-3 gap-6">
              {practiceTopics.map((topic, index) => {
                const Icon = topic.icon;
                return (
                  <Card key={index} className={`p-6 border-2 ${topic.color.includes('bg-') ? topic.color : 'bg-white'} hover:shadow-lg transition-shadow`}>
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <Icon className="w-8 h-8" />
                        <Badge variant="outline">{topic.difficulty}</Badge>
                      </div>
                      <div>
                        <h3 className="text-lg font-semibold mb-2">{topic.title}</h3>
                        <p className="text-sm text-gray-600 mb-3">{topic.description}</p>
                        <div className="flex items-center text-sm text-gray-500">
                          <Clock className="w-4 h-4 mr-1" />
                          {topic.duration}
                        </div>
                      </div>
                    </div>
                  </Card>
                );
              })}
            </div>
          </div>

          {/* Quick Tips */}
          <Card className="p-8 bg-gradient-to-r from-blue-50 to-purple-50 border-blue-200">
            <div className="space-y-6">
              <div className="text-center">
                <h2 className="text-2xl font-semibold text-gray-900 mb-2">Quick Setup Tips</h2>
                <p className="text-gray-600">Optimize your practice session for the best experience</p>
              </div>
              
              <div className="grid md:grid-cols-4 gap-6">
                {quickTips.map((tip, index) => {
                  const Icon = tip.icon;
                  return (
                    <div key={index} className="text-center space-y-3">
                      <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto">
                        <Icon className="w-6 h-6 text-blue-600" />
                      </div>
                      <div>
                        <h4 className="font-medium text-gray-900">{tip.title}</h4>
                        <p className="text-sm text-gray-600">{tip.tip}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </Card>

          {/* Demo Video Section */}
          <div className="space-y-6">
            <div className="text-center">
              <h2 className="text-2xl font-light text-gray-900 mb-2">See It In Action</h2>
              <p className="text-gray-600">Watch how our AI-powered interview practice works</p>
            </div>
            <VideoInterviewDemo />
          </div>
        </>
      ) : (
        <>
          {/* Back Button */}
          <div className="flex items-center justify-between">
            <Button 
              variant="outline" 
              onClick={() => setSelectedMode(null)}
              className="mb-4"
            >
              ← Back to Practice Modes
            </Button>
            <Badge variant="secondary" className="text-lg px-4 py-2">
              {selectedMode === 'video' ? 'Video Interview Mode' : 'Chat Interview Mode'}
            </Badge>
          </div>
          
          {/* Interview Interface */}
          {selectedMode === 'video' && <VideoInterviewDemo />}
          
          {selectedMode === 'chat' && (
            <Card className="p-8 text-center">
              <div className="space-y-4">
                <MessageCircle className="w-16 h-16 text-blue-600 mx-auto" />
                <h3 className="text-2xl font-semibold text-gray-900">Chat Interview</h3>
                <p className="text-gray-600 max-w-md mx-auto">
                  Interactive chat-based interview practice is coming soon. This will provide instant feedback and detailed analysis.
                </p>
                <Button variant="outline" className="mt-4">
                  Get Notified When Available
                </Button>
              </div>
            </Card>
          )}
        </>
      )}
    </div>
  );
};

export default InterviewPractice;
