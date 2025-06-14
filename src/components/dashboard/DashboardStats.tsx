
import React from 'react';
import { Card } from '@/components/ui/card';
import { Briefcase, TrendingUp, BookOpen, Clock } from 'lucide-react';

interface JobApplication {
  id: string;
  company: string;
  position: string;
  status: 'applied' | 'screening' | 'interview' | 'offer' | 'rejected';
  appliedDate: string;
  lastUpdate: string;
  nextStep?: string;
}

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

interface Task {
  id: string;
  title: string;
  type: 'interview' | 'application' | 'learning' | 'networking';
  dueDate: string;
  priority: 'high' | 'medium' | 'low';
  completed: boolean;
}

interface DashboardStatsProps {
  jobApplications: JobApplication[];
  learningProgress: LearningProgress[];
  tasks: Task[];
}

const DashboardStats: React.FC<DashboardStatsProps> = ({
  jobApplications,
  learningProgress,
  tasks
}) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
      <Card className="p-6">
        <div className="flex items-center justify-between">
          <div>
            <div className="text-2xl font-light text-gray-900">{jobApplications.length}</div>
            <div className="text-sm text-gray-600">Active Applications</div>
          </div>
          <Briefcase className="w-8 h-8 text-blue-600" />
        </div>
      </Card>
      
      <Card className="p-6">
        <div className="flex items-center justify-between">
          <div>
            <div className="text-2xl font-light text-gray-900">
              {jobApplications.filter(app => app.status === 'interview' || app.status === 'offer').length}
            </div>
            <div className="text-sm text-gray-600">In Progress</div>
          </div>
          <TrendingUp className="w-8 h-8 text-green-600" />
        </div>
      </Card>
      
      <Card className="p-6">
        <div className="flex items-center justify-between">
          <div>
            <div className="text-2xl font-light text-gray-900">{learningProgress.length}</div>
            <div className="text-sm text-gray-600">Learning Paths</div>
          </div>
          <BookOpen className="w-8 h-8 text-purple-600" />
        </div>
      </Card>
      
      <Card className="p-6">
        <div className="flex items-center justify-between">
          <div>
            <div className="text-2xl font-light text-gray-900">
              {tasks.filter(task => !task.completed).length}
            </div>
            <div className="text-sm text-gray-600">Pending Tasks</div>
          </div>
          <Clock className="w-8 h-8 text-orange-600" />
        </div>
      </Card>
    </div>
  );
};

export default DashboardStats;
