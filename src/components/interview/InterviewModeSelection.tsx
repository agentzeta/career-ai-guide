
import React from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Video, MessageSquare, Sparkles, Brain, Clock, Award } from 'lucide-react';

interface InterviewModeSelectionProps {
  onModeSelect: (mode: 'video' | 'chat') => void;
}

const InterviewModeSelection: React.FC<InterviewModeSelectionProps> = ({ onModeSelect }) => {
  const modes = [
    {
      id: 'video' as const,
      title: 'Video Interview',
      description: 'Practice with real video recording and AI-powered facial expression analysis',
      icon: Video,
      features: [
        'Real-time video recording',
        'Facial expression analysis',
        'Body language feedback',
        'Professional setup guidance'
      ],
      bgGradient: 'from-purple-100 via-pink-50 to-rose-100',
      borderColor: 'border-purple-300',
      iconGradient: 'from-purple-500 to-pink-500',
      badge: 'Advanced AI',
      badgeColor: 'bg-purple-200 text-purple-700'
    },
    {
      id: 'chat' as const,
      title: 'Chat Interview',
      description: 'Text-based interview practice with instant AI feedback and suggestions',
      icon: MessageSquare,
      features: [
        'Instant text responses',
        'Real-time feedback',
        'Question progression',
        'Performance scoring'
      ],
      bgGradient: 'from-blue-100 via-cyan-50 to-teal-100',
      borderColor: 'border-cyan-300',
      iconGradient: 'from-cyan-500 to-teal-500',
      badge: 'Quick Start',
      badgeColor: 'bg-cyan-200 text-cyan-700'
    }
  ];

  return (
    <div className="space-y-8">
      <div className="text-center">
        <h2 className="text-3xl font-light text-slate-900 mb-4">Choose Your Practice Mode</h2>
        <p className="text-slate-600 font-light max-w-2xl mx-auto">
          Select the interview format that best suits your preparation goals
        </p>
      </div>
      
      <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
        {modes.map((mode) => {
          const Icon = mode.icon;
          return (
            <Card 
              key={mode.id} 
              className={`p-8 border-2 ${mode.borderColor} bg-gradient-to-br ${mode.bgGradient} hover:shadow-2xl transition-all duration-300 cursor-pointer group relative overflow-hidden backdrop-blur-sm`}
              onClick={() => onModeSelect(mode.id)}
            >
              <div className="absolute top-4 right-4">
                <Badge className={`${mode.badgeColor} font-semibold`}>
                  {mode.badge === 'Advanced AI' && <Brain className="w-3 h-3 mr-1" />}
                  {mode.badge === 'Quick Start' && <Clock className="w-3 h-3 mr-1" />}
                  {mode.badge}
                </Badge>
              </div>
              
              <div className="space-y-6">
                <div className="flex items-center space-x-4">
                  <div className={`w-16 h-16 rounded-2xl bg-gradient-to-r ${mode.iconGradient} flex items-center justify-center group-hover:scale-110 transition-transform shadow-lg`}>
                    <Icon className="w-8 h-8 text-white" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-2xl font-semibold text-slate-900 mb-2">{mode.title}</h3>
                    <p className="text-slate-600 leading-relaxed">{mode.description}</p>
                  </div>
                </div>
                
                <div className="grid grid-cols-1 gap-3">
                  {mode.features.map((feature, index) => (
                    <div key={index} className="flex items-center space-x-3">
                      <div className="w-2 h-2 bg-slate-600 rounded-full"></div>
                      <span className="text-sm text-slate-600 font-medium">{feature}</span>
                    </div>
                  ))}
                </div>
                
                <Button 
                  className="w-full bg-gradient-to-r from-slate-700 to-slate-800 hover:from-slate-800 hover:to-slate-900 text-white py-4 text-lg font-semibold shadow-lg transition-all group-hover:shadow-xl"
                  onClick={(e) => {
                    e.stopPropagation();
                    onModeSelect(mode.id);
                  }}
                >
                  <Sparkles className="w-5 h-5 mr-2" />
                  Start {mode.title}
                </Button>
              </div>
            </Card>
          );
        })}
      </div>
    </div>
  );
};

export default InterviewModeSelection;
