
import React from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { useNavigate } from 'react-router-dom';
import { 
  Target, 
  Award, 
  Video, 
  FileText, 
  CheckCircle2,
  ArrowRight
} from 'lucide-react';

const GettingStartedGuide = () => {
  const navigate = useNavigate();

  const steps = [
    {
      id: 1,
      title: "Take Skills Assessment",
      description: "Evaluate your current abilities",
      icon: Award,
      completed: false,
      action: () => navigate('/skills')
    },
    {
      id: 2,
      title: "Set Career Goals",
      description: "Define your professional objectives",
      icon: Target,
      completed: false,
      action: () => navigate('/goal-selection')
    },
    {
      id: 3,
      title: "Practice Interviews",
      description: "Perfect your interview skills",
      icon: Video,
      completed: false,
      action: () => navigate('/interview')
    },
    {
      id: 4,
      title: "Build Your Resume",
      description: "Create a winning resume",
      icon: FileText,
      completed: false,
      action: () => navigate('/resume-builder')
    }
  ];

  return (
    <Card className="border border-gray-200 shadow-sm bg-white p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-2xl font-light text-gray-900">Quickstart Guide</h3>
        <Badge variant="outline" className="text-xs">
          4 steps
        </Badge>
      </div>
      
      <div className="space-y-4">
        {steps.map((step, index) => {
          const Icon = step.icon;
          return (
            <div 
              key={step.id} 
              className="flex items-center justify-between p-4 rounded-lg border border-gray-100 hover:border-gray-200 transition-colors"
            >
              <div className="flex items-center space-x-4">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                  step.completed 
                    ? 'bg-green-100 text-green-600' 
                    : 'bg-gray-100 text-gray-600'
                }`}>
                  {step.completed ? (
                    <CheckCircle2 size={20} />
                  ) : (
                    <Icon size={20} />
                  )}
                </div>
                <div>
                  <h4 className="font-medium text-gray-900">{step.title}</h4>
                  <p className="text-sm text-gray-500">{step.description}</p>
                </div>
              </div>
              <Button
                variant="ghost"
                size="sm"
                onClick={step.action}
                className="flex items-center space-x-2 text-blue-600 hover:text-blue-700 hover:bg-blue-50"
              >
                <span className="text-sm">Start</span>
                <ArrowRight size={14} />
              </Button>
            </div>
          );
        })}
      </div>
    </Card>
  );
};

export default GettingStartedGuide;
