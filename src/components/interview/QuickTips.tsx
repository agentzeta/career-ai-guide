
import React from 'react';
import { Card } from '@/components/ui/card';
import { Camera, Mic, Headphones, Clock } from 'lucide-react';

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

export default function QuickTips() {
  return (
    <Card className="p-10 bg-slate-50 border-slate-200 shadow-sm">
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
  );
}
