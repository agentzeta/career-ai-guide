
import React from 'react';
import { Card } from '@/components/ui/card';
import { Camera, Mic, Headphones, Clock } from 'lucide-react';

const quickTips = [
  {
    icon: Camera,
    title: 'Camera',
    tip: 'Eye level, good lighting'
  },
  {
    icon: Mic,
    title: 'Audio',
    tip: 'Quiet space, clear sound'
  },
  {
    icon: Headphones,
    title: 'Tech Check',
    tip: 'Test equipment first'
  },
  {
    icon: Clock,
    title: 'Timing',
    tip: '2-3 minute answers'
  }
];

export default function QuickTips() {
  return (
    <Card className="p-6 bg-slate-50 border-slate-200 shadow-sm">
      <div className="space-y-6">
        <div className="text-center">
          <h2 className="text-2xl font-light text-slate-900 mb-2">Quick Setup Tips</h2>
          <p className="text-slate-600 font-light text-sm">Optimize your practice session</p>
        </div>
        
        <div className="grid md:grid-cols-4 gap-6">
          {quickTips.map((tip, index) => {
            const Icon = tip.icon;
            return (
              <div key={index} className="text-center space-y-3">
                <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center mx-auto shadow-sm">
                  <Icon className="w-5 h-5 text-slate-600" />
                </div>
                <div>
                  <h4 className="font-medium text-slate-900 mb-1 text-sm">{tip.title}</h4>
                  <p className="text-xs text-slate-600 font-light">{tip.tip}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </Card>
  );
}
