
import React from 'react';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Target, Brain, BarChart3, Clock } from 'lucide-react';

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
    color: 'bg-green-50 border-green-200 text-green-700'
  }
];

export default function PracticeTopics() {
  return (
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
  );
}
