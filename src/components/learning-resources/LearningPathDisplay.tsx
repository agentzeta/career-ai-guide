
import React from 'react';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { BookOpen, Clock, Target, CheckCircle } from 'lucide-react';

interface LearningPathDisplayProps {
  learningPath?: {
    title: string;
    modules: Array<{
      id: number;
      title: string;
      status: 'completed' | 'in-progress' | 'locked';
      duration: string;
      progress: number;
    }>;
    overallProgress: number;
  };
}

const LearningPathDisplay = ({ learningPath }: LearningPathDisplayProps) => {
  if (!learningPath) {
    return (
      <Card className="p-6 bg-gray-50 border-dashed border-2 border-gray-300">
        <div className="text-center">
          <BookOpen className="w-12 h-12 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-600 mb-2">No Learning Path Created Yet</h3>
          <p className="text-gray-500">Complete your skill assessment to generate a personalized learning path.</p>
        </div>
      </Card>
    );
  }

  return (
    <Card className="p-6 bg-gradient-to-r from-blue-50 to-purple-50 border-blue-200">
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-blue-500 rounded-full flex items-center justify-center">
              <Target className="w-5 h-5 text-white" />
            </div>
            <div>
              <h3 className="text-xl font-semibold text-gray-900">{learningPath.title}</h3>
              <p className="text-gray-600">Your Personalized Learning Journey</p>
            </div>
          </div>
          <Badge variant="secondary" className="bg-blue-100 text-blue-800">
            {learningPath.overallProgress}% Complete
          </Badge>
        </div>

        <div className="grid md:grid-cols-3 gap-4">
          {learningPath.modules.map((module) => (
            <div key={module.id} className="bg-white/70 p-4 rounded-lg border border-blue-200">
              <div className="flex items-center justify-between mb-2">
                <h4 className="font-medium text-gray-900">{module.title}</h4>
                {module.status === 'completed' && (
                  <CheckCircle className="w-5 h-5 text-green-500" />
                )}
              </div>
              <div className="flex items-center gap-2 text-sm text-gray-600 mb-2">
                <Clock className="w-4 h-4" />
                {module.duration}
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div 
                  className={`h-2 rounded-full ${
                    module.status === 'completed' ? 'bg-green-500' : 
                    module.status === 'in-progress' ? 'bg-blue-500' : 'bg-gray-300'
                  }`}
                  style={{ width: `${module.progress}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </Card>
  );
};

export default LearningPathDisplay;
