
import React from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Video, MessageCircle, Play, Star, Zap } from 'lucide-react';

interface InterviewMode {
  id: 'video' | 'chat';
  title: string;
  description: string;
  icon: React.ComponentType<any>;
  features: string[];
  color: string;
  badge?: string;
}

const interviewModes: InterviewMode[] = [
  {
    id: 'video',
    title: 'Video Interview',
    description: 'Practice with AI-powered video interviews that analyze your body language, speech patterns, and responses',
    icon: Video,
    features: ['Real-time feedback', 'Body language analysis', 'Speech pattern evaluation', 'Confidence scoring'],
    color: 'bg-blue-50',
    badge: 'Most Popular'
  },
  {
    id: 'chat',
    title: 'Chat Interview',
    description: 'Interactive text-based interview practice with instant feedback and detailed analysis',
    icon: MessageCircle,
    features: ['Instant responses', 'Grammar analysis', 'Content evaluation', 'Question variety'],
    color: 'bg-green-50',
    badge: 'AI-Powered'
  }
];

interface InterviewModeSelectionProps {
  onModeSelect: (mode: 'video' | 'chat') => void;
}

export default function InterviewModeSelection({ onModeSelect }: InterviewModeSelectionProps) {
  return (
    <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
      {interviewModes.map((mode) => {
        const Icon = mode.icon;
        return (
          <Card key={mode.id} className="p-8 border border-slate-200 hover:border-slate-300 transition-all cursor-pointer group relative overflow-hidden shadow-sm hover:shadow-md h-full">
            {mode.badge && (
              <div className="absolute top-6 right-6">
                <Badge className="bg-blue-500 text-white shadow-sm">
                  {mode.badge === 'Most Popular' && <Star className="w-3 h-3 mr-1" />}
                  {mode.badge === 'AI-Powered' && <Zap className="w-3 h-3 mr-1" />}
                  {mode.badge}
                </Badge>
              </div>
            )}
            
            <div className="space-y-8 h-full flex flex-col">
              <div className="flex items-start space-x-6">
                <div className={`w-16 h-16 rounded-2xl ${mode.color} flex items-center justify-center group-hover:scale-110 transition-transform flex-shrink-0`}>
                  <Icon className="w-8 h-8 text-gray-600" />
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
                onClick={() => onModeSelect(mode.id)}
                className="w-full bg-blue-500 hover:bg-blue-600 text-white py-4 font-light text-base mt-auto"
              >
                <Play className="w-4 h-4 mr-2" />
                Start {mode.title}
              </Button>
            </div>
          </Card>
        );
      })}
    </div>
  );
}
