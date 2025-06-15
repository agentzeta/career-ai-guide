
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
      color: 'from-emerald-500 to-blue-500',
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
      color: 'bg-emerald-50 border-emerald-200 text-emerald-700'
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
    <div className="space-y-12">
      <PageTagline />
      
      {!selectedMode ? (
        <>
          {/* Header Section */}
          <div className="text-center space-y-6">
            <h1 className="text-5xl font-light text-slate-900">Interview Practice</h1>
            <p className="text-xl text-slate-600 font-light max-w-3xl mx-auto leading-relaxed">
              Master your interview skills with AI-powered practice sessions. Get real-time feedback and build confidence.
            </p>
          </div>

          {/* Interview Mode Selection */}
          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {interviewModes.map((mode) => {
              const Icon = mode.icon;
              return (
                <Card key={mode.id} className="p-8 border border-slate-200 hover:border-slate-300 transition-all cursor-pointer group relative overflow-hidden shadow-sm hover:shadow-md h-full">
                  {mode.badge && (
                    <div className="absolute top-6 right-6">
                      <Badge className="bg-gradient-to-r from-blue-500 to-purple-500 text-white shadow-sm">
                        {mode.badge === 'Most Popular' && <Star className="w-3 h-3 mr-1" />}
                        {mode.badge === 'AI-Powered' && <Zap className="w-3 h-3 mr-1" />}
                        {mode.badge}
                      </Badge>
                    </div>
                  )}
                  
                  <div className="space-y-8 h-full flex flex-col">
                    <div className="flex items-start space-x-6">
                      <div className={`w-16 h-16 rounded-2xl bg-gradient-to-r ${mode.color} flex items-center justify-center group-hover:scale-110 transition-transform flex-shrink-0`}>
                        <Icon className="w-8 h-8 text-white" />
                      </div>
                      <div className="flex-1">
                        <h3 className="text-2xl font-light text-slate-900 mb-3">{mode.title}</h3>
                        <p className="text-slate-600 font-light leading-relaxed">{mode.description}</p>
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-2 gap-3 flex-1">
                      {mode.features.map((feature, index) => (
                        <Badge key={index} variant="secondary" className="justify-center py-2 bg-slate-100 text-slate-700 font-light">
                          {feature}
                        </Badge>
                      ))}
                    </div>
                    
                    <Button 
                      onClick={() => setSelectedMode(mode.id as 'video' | 'chat')}
                      className="w-full bg-slate-900 hover:bg-slate-800 text-white py-4 font-light text-base mt-auto"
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
          <div className="space-y-8">
            <div className="text-center">
              <h2 className="text-3xl font-light text-slate-900 mb-4">Practice Topics</h2>
              <p className="text-slate-600 font-light">Choose from different interview scenarios based on your experience level</p>
            </div>
            
            <div className="grid md:grid-cols-3 gap-6">
              {practiceTopics.map((topic, index) => {
                const Icon = topic.icon;
                return (
                  <Card key={index} className={`p-6 border-2 ${topic.color} hover:shadow-md transition-all`}>
                    <div className="space-y-6">
                      <div className="flex items-center justify-between">
                        <Icon className="w-8 h-8" />
                        <Badge variant="outline" className="font-light">{topic.difficulty}</Badge>
                      </div>
                      <div>
                        <h3 className="text-xl font-light mb-3">{topic.title}</h3>
                        <p className="text-sm text-slate-600 font-light mb-4 leading-relaxed">{topic.description}</p>
                        <div className="flex items-center text-sm text-slate-500 font-light">
                          <Clock className="w-4 h-4 mr-2" />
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
          <Card className="p-10 bg-gradient-to-r from-slate-50 to-blue-50 border-slate-200 shadow-sm">
            <div className="space-y-8">
              <div className="text-center">
                <h2 className="text-3xl font-light text-slate-900 mb-4">Quick Setup Tips</h2>
                <p className="text-slate-600 font-light">Optimize your practice session for the best experience</p>
              </div>
              
              <div className="grid md:grid-cols-4 gap-8">
                {quickTips.map((tip, index) => {
                  const Icon = tip.icon;
                  return (
                    <div key={index} className="text-center space-y-4">
                      <div className="w-14 h-14 bg-white rounded-full flex items-center justify-center mx-auto shadow-sm">
                        <Icon className="w-6 h-6 text-slate-600" />
                      </div>
                      <div>
                        <h4 className="font-medium text-slate-900 mb-2">{tip.title}</h4>
                        <p className="text-sm text-slate-600 font-light leading-relaxed">{tip.tip}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </Card>

          {/* Demo Video Section */}
          <div className="space-y-8">
            <div className="text-center">
              <h2 className="text-3xl font-light text-slate-900 mb-4">See It In Action</h2>
              <p className="text-slate-600 font-light">Watch how our AI-powered interview practice works</p>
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
              className="mb-4 border-slate-300 text-slate-700 hover:bg-slate-50 font-light"
            >
              ← Back to Practice Modes
            </Button>
            <Badge variant="secondary" className="text-lg px-6 py-3 bg-slate-100 text-slate-700 font-light">
              {selectedMode === 'video' ? 'Video Interview Mode' : 'Chat Interview Mode'}
            </Badge>
          </div>
          
          {/* Interview Interface */}
          {selectedMode === 'video' && <VideoInterviewDemo />}
          
          {selectedMode === 'chat' && (
            <Card className="p-10 text-center shadow-sm border-slate-200">
              <div className="space-y-6">
                <MessageCircle className="w-16 h-16 text-slate-600 mx-auto" />
                <h3 className="text-3xl font-light text-slate-900">Chat Interview</h3>
                <p className="text-slate-600 font-light max-w-md mx-auto leading-relaxed">
                  Interactive chat-based interview practice is coming soon. This will provide instant feedback and detailed analysis.
                </p>
                <Button variant="outline" className="mt-6 border-slate-300 text-slate-700 hover:bg-slate-50 font-light">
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
