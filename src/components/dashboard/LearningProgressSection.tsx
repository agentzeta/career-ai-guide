
import React from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { BookOpen, Calendar, ArrowRight } from 'lucide-react';
import EmptyStateCard from './EmptyStateCard';

interface LearningProgress {
  id: string;
  title: string;
  category: string;
  progress: number;
  totalModules: number;
  completedModules: number;
  deadline?: string;
  priority: 'high' | 'medium' | 'low';
}

interface LearningProgressSectionProps {
  learningProgress: LearningProgress[];
}

const LearningProgressSection: React.FC<LearningProgressSectionProps> = ({
  learningProgress
}) => {
  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'bg-red-100 text-red-800';
      case 'medium': return 'bg-yellow-100 text-yellow-800';
      case 'low': return 'bg-green-100 text-green-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <Card className="p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-xl font-medium text-gray-900">Learning Progress</h3>
      </div>
      
      {learningProgress.length === 0 ? (
        <EmptyStateCard
          icon={BookOpen}
          title="Start Your Learning Journey"
          description="Take the skills assessment to get personalized learning recommendations"
          actionText="Take Assessment"
          actionHref="/skills"
          color="text-purple-500"
        />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {learningProgress.map((course) => (
            <div key={course.id} className="border border-gray-200 rounded-lg p-4">
              <div className="flex items-start justify-between mb-3">
                <div>
                  <h4 className="font-medium text-gray-900">{course.title}</h4>
                  <p className="text-sm text-gray-600">{course.category}</p>
                </div>
                <Badge className={getPriorityColor(course.priority)}>
                  {course.priority}
                </Badge>
              </div>
              
              <div className="mb-3">
                <div className="flex items-center justify-between text-sm text-gray-600 mb-1">
                  <span>{course.completedModules} of {course.totalModules} modules</span>
                  <span>{course.progress}%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div 
                    className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                    style={{ width: `${course.progress}%` }}
                  />
                </div>
              </div>
              
              {course.deadline && (
                <div className="flex items-center text-sm text-gray-600">
                  <Calendar className="w-4 h-4 mr-2" />
                  Deadline: {new Date(course.deadline).toLocaleDateString()}
                </div>
              )}
              
              <Button variant="outline" size="sm" className="w-full mt-3">
                Continue Learning
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </div>
          ))}
        </div>
      )}
    </Card>
  );
};

export default LearningProgressSection;
