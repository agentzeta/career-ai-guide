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
  Plus,
  PlayCircle,
  FileText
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
  // For now, we'll show empty states - in a real app this would come from the database
  const [jobApplications] = useState<JobApplication[]>([]);
  const [learningProgress] = useState<LearningProgress[]>([]);
  const [tasks] = useState<Task[]>([]);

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

  const EmptyStateCard = ({ 
    icon: Icon, 
    title, 
    description, 
    actionText, 
    actionHref,
    color = "text-gray-400"
  }: {
    icon: any;
    title: string;
    description: string;
    actionText: string;
    actionHref: string;
    color?: string;
  }) => (
    <div className="text-center py-12">
      <Icon className={`w-16 h-16 ${color} mx-auto mb-4`} />
      <h3 className="text-lg font-medium text-gray-900 mb-2">{title}</h3>
      <p className="text-gray-600 mb-6 max-w-sm mx-auto">{description}</p>
      <Link to={actionHref}>
        <Button className="bg-blue-600 hover:bg-blue-700">
          {actionText}
          <ArrowRight className="w-4 h-4 ml-2" />
        </Button>
      </Link>
    </div>
  );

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
          </div>
          
          {jobApplications.length === 0 ? (
            <EmptyStateCard
              icon={Briefcase}
              title="No Applications Yet"
              description="Start your job search by taking a skills assessment and building your profile"
              actionText="Take Skills Assessment"
              actionHref="/skills"
              color="text-blue-500"
            />
          ) : (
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
          )}
        </Card>

        {/* Getting Started Guide */}
        <Card className="p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-xl font-medium text-gray-900">Get Started</h3>
          </div>
          
          <div className="space-y-4">
            <div className="border border-gray-200 rounded-lg p-4">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center">
                  <Award className="w-4 h-4 text-purple-600" />
                </div>
                <div>
                  <h4 className="font-medium text-gray-900">1. Skills Assessment</h4>
                  <p className="text-sm text-gray-600">Discover your strengths</p>
                </div>
              </div>
              <Link to="/skills">
                <Button variant="outline" size="sm" className="w-full">
                  <PlayCircle className="w-4 h-4 mr-2" />
                  Start Assessment
                </Button>
              </Link>
            </div>

            <div className="border border-gray-200 rounded-lg p-4">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                  <BookOpen className="w-4 h-4 text-blue-600" />
                </div>
                <div>
                  <h4 className="font-medium text-gray-900">2. Learning Path</h4>
                  <p className="text-sm text-gray-600">Build relevant skills</p>
                </div>
              </div>
              <Link to="/learning-path">
                <Button variant="outline" size="sm" className="w-full">
                  <Target className="w-4 h-4 mr-2" />
                  View Courses
                </Button>
              </Link>
            </div>

            <div className="border border-gray-200 rounded-lg p-4">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-8 h-8 bg-orange-100 rounded-full flex items-center justify-center">
                  <FileText className="w-4 h-4 text-orange-600" />
                </div>
                <div>
                  <h4 className="font-medium text-gray-900">3. Build Resume</h4>
                  <p className="text-sm text-gray-600">Create your profile</p>
                </div>
              </div>
              <Link to="/resume-builder">
                <Button variant="outline" size="sm" className="w-full">
                  <FileText className="w-4 h-4 mr-2" />
                  Start Building
                </Button>
              </Link>
            </div>

            <div className="border border-gray-200 rounded-lg p-4">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                  <Users className="w-4 h-4 text-green-600" />
                </div>
                <div>
                  <h4 className="font-medium text-gray-900">4. Practice Interview</h4>
                  <p className="text-sm text-gray-600">Prepare for success</p>
                </div>
              </div>
              <Link to="/interview">
                <Button variant="outline" size="sm" className="w-full">
                  <PlayCircle className="w-4 h-4 mr-2" />
                  Start Practice
                </Button>
              </Link>
            </div>
          </div>
        </Card>
      </div>

      {/* Learning Progress */}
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

      {/* Next Steps */}
      <Card className="p-6 bg-gradient-to-r from-blue-50 to-purple-50 border-blue-200">
        <div className="text-center">
          <Target className="w-12 h-12 text-blue-600 mx-auto mb-4" />
          <h3 className="text-xl font-medium text-gray-900 mb-2">Ready to Take the Next Step?</h3>
          <p className="text-gray-600 mb-6">
            Complete your skills assessment to unlock personalized recommendations and start your career transformation.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link to="/skills">
              <Button className="bg-blue-600 hover:bg-blue-700">
                <Award className="w-4 h-4 mr-2" />
                Take Skills Assessment
              </Button>
            </Link>
            <Link to="/learning-path">
              <Button variant="outline">
                <BookOpen className="w-4 h-4 mr-2" />
                Browse Learning Paths
              </Button>
            </Link>
          </div>
        </div>
      </Card>
    </div>
  );
};

export default UserDashboard;
