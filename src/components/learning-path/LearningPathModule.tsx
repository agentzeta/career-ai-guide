
import React from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { CheckCircle, Play, Lock, Clock, BookOpen, ArrowRight } from 'lucide-react';

interface Module {
  id: number;
  title: string;
  description: string;
  status: 'completed' | 'in-progress' | 'locked';
  duration: string;
  lessons: number;
}

interface LearningPathModuleProps {
  module: Module;
}

const LearningPathModule: React.FC<LearningPathModuleProps> = ({ module }) => {
  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'completed':
        return <CheckCircle className="text-green-600" size={20} />;
      case 'in-progress':
        return <Play className="text-blue-600" size={20} />;
      default:
        return <Lock className="text-gray-400" size={20} />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed':
        return 'bg-green-50 text-green-700 border-green-200';
      case 'in-progress':
        return 'bg-blue-50 text-blue-700 border-blue-200';
      default:
        return 'bg-gray-50 text-gray-600 border-gray-200';
    }
  };

  return (
    <Card className="p-6 border border-gray-200 shadow-sm hover:shadow-md transition-shadow">
      <div className="flex items-start justify-between">
        <div className="flex items-start space-x-4">
          <div className="flex-shrink-0 mt-1">
            {getStatusIcon(module.status)}
          </div>
          <div className="flex-1">
            <div className="flex items-center space-x-3 mb-2">
              <h3 className="text-lg font-medium text-gray-900">{module.title}</h3>
              <Badge className={`border ${getStatusColor(module.status)}`}>
                {module.status.replace('-', ' ')}
              </Badge>
            </div>
            <p className="text-gray-600 mb-4 font-light">{module.description}</p>
            
            <div className="flex items-center space-x-6 text-sm text-gray-500">
              <div className="flex items-center space-x-2">
                <Clock size={14} />
                <span>{module.duration}</span>
              </div>
              <div className="flex items-center space-x-2">
                <BookOpen size={14} />
                <span>{module.lessons} lessons</span>
              </div>
            </div>
          </div>
        </div>
        
        <div className="flex-shrink-0">
          <Button 
            disabled={module.status === 'locked'}
            className={module.status === 'in-progress' ? 'bg-blue-600 hover:bg-blue-700 text-white' : 'bg-black hover:bg-gray-800 text-white'}
          >
            {module.status === 'completed' ? 'Review' : 
             module.status === 'in-progress' ? 'Continue' : 'Locked'}
            <ArrowRight size={16} className="ml-2" />
          </Button>
        </div>
      </div>
    </Card>
  );
};

export default LearningPathModule;
