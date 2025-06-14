
import React, { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  Briefcase, 
  BookOpen, 
  Target, 
  Calendar, 
  TrendingUp,
  Clock,
  CheckCircle,
  AlertCircle,
  Users,
  Award,
  Mail,
  Eye,
  ArrowRight,
  Plus
} from 'lucide-react';
import { Link } from 'react-router-dom';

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

const UserDashboard: React.FC = () => {
  const [jobApplications] = useState<JobApplication[]>([
    {
      id: '1',
      company: 'TechNova',
      position: 'Frontend Developer',
      status: 'interview',
      appliedDate: '2024-01-15',
      lastUpdate: '2024-01-20',
      nextStep: 'Technical interview on Jan 25'
    },
    {
      id: '2',
      company: 'CloudTech',
      position: 'Product Manager',
      status: 'screening',
      appliedDate: '2024-01-18',
      lastUpdate: '2024-01-22'
    },
    {
      id: '3',
      company: 'DataFlow',
      position: 'Data Analyst',
      status: 'applied',
      appliedDate: '2024-01-20',
      lastUpdate: '2024-01-20'
    }
  ]);

  const [learningProgress] = useState<LearningProgress[]>([
    {
      id: '1',
      title: 'Full Stack Development',
      category: 'Programming',
      progress: 75,
      totalModules: 12,
      completedModules: 9,
      deadline: '2024-02-15',
      priority: 'high'
    },
    {
      id: '2',
      title: 'Product Management Fundamentals',
      category: 'Business',
      progress: 45,
      totalModules: 8,
      completedModules: 4,
      deadline: '2024-03-01',
      priority: 'medium'
    }
  ]);

  const [tasks] = useState<Task[]>([
    {
      id: '1',
      title: 'Prepare for TechNova technical interview',
      type: 'interview',
      dueDate: '2024-01-25',
      priority: 'high',
      completed: false
    },
    {
      id: '2',
      title: 'Complete React module assessment',
      type: 'learning',
      dueDate: '2024-01-27',
      priority: 'medium',
      completed: false
    },
    {
      id: '3',
      title: 'Follow up with CloudTech recruiter',
      type: 'application',
      dueDate: '2024-01-28',
      priority: 'medium',
      completed: false
    },
    {
      id: '4',
      title: 'Attend tech networking event',
      type: 'networking',
      dueDate: '2024-01-30',
      priority: 'low',
      completed: false
    }
  ]);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'interview': case 'offer': return 'bg-green-100 text-green-800 border-green-200';
      case 'screening': return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'applied': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'rejected': return 'bg-red-100 text-red-800 border-red-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'bg-red-100 text-red-800';
      case 'medium': return 'bg-yellow-100 text-yellow-800';
      case 'low': return 'bg-green-100 text-green-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getTaskIcon = (type: string) => {
    switch (type) {
      case 'interview': return Users;
      case 'application': return Briefcase;
      case 'learning': return BookOpen;
      case 'networking': return Users;
      default: return Target;
    }
  };

  return (
    <div className="max-w-7xl mx-auto space-y-8">
      {/* Overview Stats */}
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

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Job Applications */}
        <Card className="lg:col-span-2 p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-xl font-medium text-gray-900">Job Applications</h3>
            <Link to="/jobs">
              <Button variant="outline" size="sm">
                <Plus className="w-4 h-4 mr-2" />
                Apply to Jobs
              </Button>
            </Link>
          </div>
          
          <div className="space-y-4">
            {jobApplications.map((application) => (
              <div key={application.id} className="border border-gray-200 rounded-lg p-4">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <h4 className="font-medium text-gray-900">{application.position}</h4>
                    <p className="text-gray-600">{application.company}</p>
                  </div>
                  <Badge className={getStatusColor(application.status)}>
                    {application.status}
                  </Badge>
                </div>
                
                <div className="grid grid-cols-2 gap-4 text-sm text-gray-600 mb-3">
                  <div>Applied: {new Date(application.appliedDate).toLocaleDateString()}</div>
                  <div>Last Update: {new Date(application.lastUpdate).toLocaleDateString()}</div>
                </div>
                
                {application.nextStep && (
                  <div className="flex items-center text-sm text-blue-600">
                    <AlertCircle className="w-4 h-4 mr-2" />
                    {application.nextStep}
                  </div>
                )}
              </div>
            ))}
          </div>
        </Card>

        {/* Upcoming Tasks */}
        <Card className="p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-xl font-medium text-gray-900">Upcoming Tasks</h3>
            <Button variant="outline" size="sm">
              <Plus className="w-4 h-4 mr-2" />
              Add Task
            </Button>
          </div>
          
          <div className="space-y-3">
            {tasks.filter(task => !task.completed).slice(0, 5).map((task) => {
              const TaskIcon = getTaskIcon(task.type);
              return (
                <div key={task.id} className="flex items-start gap-3 p-3 border border-gray-200 rounded-lg">
                  <TaskIcon className="w-4 h-4 text-gray-400 mt-1 flex-shrink-0" />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <h4 className="text-sm font-medium text-gray-900 truncate">{task.title}</h4>
                      <Badge size="sm" className={getPriorityColor(task.priority)}>
                        {task.priority}
                      </Badge>
                    </div>
                    <p className="text-xs text-gray-600">
                      Due: {new Date(task.dueDate).toLocaleDateString()}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </Card>
      </div>

      {/* Learning Progress */}
      <Card className="p-6">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-xl font-medium text-gray-900">Learning Progress</h3>
          <Link to="/learning-path">
            <Button variant="outline" size="sm">
              <Eye className="w-4 h-4 mr-2" />
              View All Courses
            </Button>
          </Link>
        </div>
        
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
      </Card>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Link to="/skills">
          <Card className="p-6 hover:shadow-md transition-shadow cursor-pointer">
            <Award className="w-8 h-8 text-purple-600 mb-3" />
            <h4 className="font-medium text-gray-900 mb-2">Take Assessment</h4>
            <p className="text-sm text-gray-600">Evaluate your current skills</p>
          </Card>
        </Link>
        
        <Link to="/interview">
          <Card className="p-6 hover:shadow-md transition-shadow cursor-pointer">
            <Users className="w-8 h-8 text-blue-600 mb-3" />
            <h4 className="font-medium text-gray-900 mb-2">Practice Interview</h4>
            <p className="text-sm text-gray-600">Prepare with AI interviewer</p>
          </Card>
        </Link>
        
        <Link to="/resume-builder">
          <Card className="p-6 hover:shadow-md transition-shadow cursor-pointer">
            <Mail className="w-8 h-8 text-green-600 mb-3" />
            <h4 className="font-medium text-gray-900 mb-2">Resume Builder</h4>
            <p className="text-sm text-gray-600">Create professional resumes</p>
          </Card>
        </Link>
        
        <Card className="p-6 hover:shadow-md transition-shadow cursor-pointer">
          <TrendingUp className="w-8 h-8 text-orange-600 mb-3" />
          <h4 className="font-medium text-gray-900 mb-2">Analytics</h4>
          <p className="text-sm text-gray-600">View your progress metrics</p>
        </Card>
      </div>
    </div>
  );
};

export default UserDashboard;
