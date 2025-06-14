
import React, { useState } from 'react';
import DashboardStats from './DashboardStats';
import JobApplicationsSection from './JobApplicationsSection';
import GettingStartedGuide from './GettingStartedGuide';
import LearningProgressSection from './LearningProgressSection';
import NextStepsSection from './NextStepsSection';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  FileText, 
  Mail, 
  User, 
  Download, 
  Edit, 
  Plus,
  Calendar,
  Eye
} from 'lucide-react';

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

interface SavedDocument {
  id: string;
  type: 'resume' | 'cover-letter' | 'avatar';
  name: string;
  lastModified: string;
  size?: string;
}

const UserDashboard: React.FC = () => {
  // For now, we'll show empty states - in a real app this would come from the database
  const [jobApplications] = useState<JobApplication[]>([]);
  const [learningProgress] = useState<LearningProgress[]>([]);
  const [tasks] = useState<Task[]>([]);
  
  // Sample saved documents
  const [savedDocuments] = useState<SavedDocument[]>([
    {
      id: '1',
      type: 'resume',
      name: 'Software Engineer Resume',
      lastModified: '2 hours ago',
      size: '2.1 MB'
    },
    {
      id: '2',
      type: 'cover-letter',
      name: 'TechCorp Cover Letter',
      lastModified: '1 day ago',
      size: '1.5 MB'
    },
    {
      id: '3',
      type: 'avatar',
      name: 'Professional Headshot',
      lastModified: '3 days ago',
      size: '3.2 MB'
    }
  ]);

  const getDocumentIcon = (type: string) => {
    switch (type) {
      case 'resume':
        return FileText;
      case 'cover-letter':
        return Mail;
      case 'avatar':
        return User;
      default:
        return FileText;
    }
  };

  const getDocumentColor = (type: string) => {
    switch (type) {
      case 'resume':
        return 'text-blue-600 bg-blue-100';
      case 'cover-letter':
        return 'text-green-600 bg-green-100';
      case 'avatar':
        return 'text-purple-600 bg-purple-100';
      default:
        return 'text-gray-600 bg-gray-100';
    }
  };

  return (
    <div className="max-w-7xl mx-auto space-y-8">
      {/* Overview Stats - Always visible */}
      <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg p-6 border border-purple-100">
        <h2 className="text-2xl font-light text-gray-900 mb-6">Your Progress Overview</h2>
        <DashboardStats 
          jobApplications={jobApplications}
          learningProgress={learningProgress}
          tasks={tasks}
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Job Applications - Always visible */}
        <div className="lg:col-span-2 space-y-8">
          <JobApplicationsSection jobApplications={jobApplications} />
          
          {/* Saved Documents Section */}
          <Card className="p-6 border border-gray-200 shadow-sm">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-light text-gray-900">Saved Documents</h3>
              <Button variant="outline" size="sm">
                <Plus className="w-4 h-4 mr-2" />
                Create New
              </Button>
            </div>
            
            {savedDocuments.length === 0 ? (
              <div className="text-center py-8">
                <FileText className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                <h4 className="text-lg font-medium text-gray-900 mb-2">No documents yet</h4>
                <p className="text-gray-600 mb-4">Create your first resume or cover letter to get started</p>
                <Button className="bg-blue-600 hover:bg-blue-700 text-white">
                  <Plus className="w-4 h-4 mr-2" />
                  Create Document
                </Button>
              </div>
            ) : (
              <div className="space-y-3">
                {savedDocuments.map((doc) => {
                  const Icon = getDocumentIcon(doc.type);
                  const colorClasses = getDocumentColor(doc.type);
                  
                  return (
                    <div key={doc.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg border border-gray-200 hover:bg-gray-100 transition-colors">
                      <div className="flex items-center space-x-4">
                        <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${colorClasses}`}>
                          <Icon className="w-5 h-5" />
                        </div>
                        <div>
                          <h4 className="font-medium text-gray-900">{doc.name}</h4>
                          <div className="flex items-center space-x-3 text-sm text-gray-500">
                            <span className="flex items-center">
                              <Calendar className="w-3 h-3 mr-1" />
                              {doc.lastModified}
                            </span>
                            {doc.size && (
                              <span>{doc.size}</span>
                            )}
                          </div>
                        </div>
                      </div>
                      
                      <div className="flex items-center space-x-2">
                        <Badge variant="secondary" className="text-xs capitalize">
                          {doc.type.replace('-', ' ')}
                        </Badge>
                        <Button variant="ghost" size="sm">
                          <Eye className="w-4 h-4" />
                        </Button>
                        <Button variant="ghost" size="sm">
                          <Edit className="w-4 h-4" />
                        </Button>
                        <Button variant="ghost" size="sm">
                          <Download className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </Card>
        </div>

        {/* Getting Started Guide - Always visible */}
        <GettingStartedGuide />
      </div>

      {/* Learning Progress - Always visible */}
      <div className="bg-gradient-to-r from-blue-50 to-cyan-50 rounded-lg p-6 border border-blue-100">
        <LearningProgressSection learningProgress={learningProgress} />
      </div>

      {/* Next Steps - Always visible */}
      <div className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-lg p-6 border border-green-100">
        <NextStepsSection />
      </div>
    </div>
  );
};

export default UserDashboard;
