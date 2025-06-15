
import React, { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useToast } from '@/hooks/use-toast';
import { 
  Briefcase, 
  Clock, 
  CheckCircle, 
  XCircle, 
  Eye, 
  Calendar,
  Building2,
  MapPin,
  DollarSign
} from 'lucide-react';

interface Application {
  id: string;
  jobTitle: string;
  company: string;
  location: string;
  salary: string;
  appliedDate: string;
  status: 'applied' | 'viewed' | 'interview' | 'offer' | 'rejected';
  notes?: string;
}

const ApplicationTracker: React.FC = () => {
  const { toast } = useToast();
  const [applications, setApplications] = useState<Application[]>([
    {
      id: '1',
      jobTitle: 'Senior Frontend Developer',
      company: 'TechCorp',
      location: 'San Francisco, CA',
      salary: '$120,000 - $150,000',
      appliedDate: '2024-01-15',
      status: 'interview',
      notes: 'Second round interview scheduled'
    },
    {
      id: '2',
      jobTitle: 'Full Stack Engineer',
      company: 'StartupXYZ',
      location: 'Remote',
      salary: '$100,000 - $130,000',
      appliedDate: '2024-01-10',
      status: 'viewed',
      notes: 'Application under review'
    },
    {
      id: '3',
      jobTitle: 'React Developer',
      company: 'WebSolutions',
      location: 'New York, NY',
      salary: '$90,000 - $120,000',
      appliedDate: '2024-01-08',
      status: 'applied'
    }
  ]);

  const getStatusIcon = (status: Application['status']) => {
    switch (status) {
      case 'applied':
        return <Clock className="w-4 h-4 text-blue-600" />;
      case 'viewed':
        return <Eye className="w-4 h-4 text-orange-600" />;
      case 'interview':
        return <Calendar className="w-4 h-4 text-purple-600" />;
      case 'offer':
        return <CheckCircle className="w-4 h-4 text-green-600" />;
      case 'rejected':
        return <XCircle className="w-4 h-4 text-red-600" />;
      default:
        return <Clock className="w-4 h-4 text-gray-600" />;
    }
  };

  const getStatusColor = (status: Application['status']) => {
    switch (status) {
      case 'applied':
        return 'bg-blue-100 text-blue-700 border-blue-200';
      case 'viewed':
        return 'bg-orange-100 text-orange-700 border-orange-200';
      case 'interview':
        return 'bg-purple-100 text-purple-700 border-purple-200';
      case 'offer':
        return 'bg-green-100 text-green-700 border-green-200';
      case 'rejected':
        return 'bg-red-100 text-red-700 border-red-200';
      default:
        return 'bg-gray-100 text-gray-700 border-gray-200';
    }
  };

  const getOverallProgress = () => {
    const statuses = applications.map(app => app.status);
    const weights = {
      applied: 20,
      viewed: 40,
      interview: 70,
      offer: 100,
      rejected: 0
    };
    const avgProgress = statuses.reduce((sum, status) => sum + weights[status], 0) / statuses.length;
    return Math.round(avgProgress);
  };

  const filterApplicationsByStatus = (status?: Application['status']) => {
    if (!status) return applications;
    return applications.filter(app => app.status === status);
  };

  const updateApplicationStatus = (id: string, newStatus: Application['status']) => {
    setApplications(prev => 
      prev.map(app => 
        app.id === id ? { ...app, status: newStatus } : app
      )
    );
    toast({
      title: "Application Updated",
      description: `Status changed to ${newStatus}`,
    });
  };

  const ApplicationCard: React.FC<{ application: Application }> = ({ application }) => (
    <Card className="p-4 hover:shadow-md transition-shadow">
      <div className="flex justify-between items-start mb-3">
        <div className="flex-1">
          <h3 className="font-semibold text-lg text-gray-900">{application.jobTitle}</h3>
          <div className="flex items-center gap-2 text-gray-600 mt-1">
            <Building2 className="w-4 h-4" />
            <span className="text-sm">{application.company}</span>
          </div>
        </div>
        <Badge className={getStatusColor(application.status)}>
          <div className="flex items-center gap-1">
            {getStatusIcon(application.status)}
            <span className="capitalize">{application.status}</span>
          </div>
        </Badge>
      </div>

      <div className="space-y-2 text-sm text-gray-600">
        <div className="flex items-center gap-2">
          <MapPin className="w-4 h-4" />
          <span>{application.location}</span>
        </div>
        <div className="flex items-center gap-2">
          <DollarSign className="w-4 h-4" />
          <span>{application.salary}</span>
        </div>
        <div className="flex items-center gap-2">
          <Calendar className="w-4 h-4" />
          <span>Applied: {new Date(application.appliedDate).toLocaleDateString()}</span>
        </div>
      </div>

      {application.notes && (
        <div className="mt-3 p-2 bg-gray-50 rounded text-sm text-gray-700">
          <strong>Notes:</strong> {application.notes}
        </div>
      )}

      <div className="flex gap-2 mt-4">
        <Button
          size="sm"
          variant="outline"
          onClick={() => updateApplicationStatus(application.id, 'interview')}
          disabled={application.status === 'interview' || application.status === 'offer'}
        >
          Mark Interview
        </Button>
        <Button
          size="sm"
          variant="outline"
          onClick={() => updateApplicationStatus(application.id, 'offer')}
          disabled={application.status === 'offer'}
        >
          Mark Offer
        </Button>
      </div>
    </Card>
  );

  return (
    <div className="space-y-6">
      <Card className="p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-semibold flex items-center gap-2">
            <Briefcase className="w-6 h-6 text-cyan-600" />
            Application Tracker
          </h2>
          <Badge variant="secondary" className="bg-cyan-100 text-cyan-700">
            {applications.length} Applications
          </Badge>
        </div>

        <div className="mb-6">
          <div className="flex justify-between items-center mb-2">
            <span className="text-sm font-medium">Overall Progress</span>
            <span className="text-sm text-gray-600">{getOverallProgress()}%</span>
          </div>
          <Progress value={getOverallProgress()} className="h-2" />
        </div>

        <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-6">
          {[
            { status: 'applied', label: 'Applied', count: filterApplicationsByStatus('applied').length },
            { status: 'viewed', label: 'Viewed', count: filterApplicationsByStatus('viewed').length },
            { status: 'interview', label: 'Interview', count: filterApplicationsByStatus('interview').length },
            { status: 'offer', label: 'Offers', count: filterApplicationsByStatus('offer').length },
            { status: 'rejected', label: 'Rejected', count: filterApplicationsByStatus('rejected').length }
          ].map(({ status, label, count }) => (
            <div key={status} className="text-center p-3 bg-gray-50 rounded-lg">
              <div className="text-2xl font-bold text-gray-900">{count}</div>
              <div className="text-sm text-gray-600">{label}</div>
            </div>
          ))}
        </div>
      </Card>

      <Tabs defaultValue="all" className="w-full">
        <TabsList className="grid w-full grid-cols-6">
          <TabsTrigger value="all">All</TabsTrigger>
          <TabsTrigger value="applied">Applied</TabsTrigger>
          <TabsTrigger value="viewed">Viewed</TabsTrigger>
          <TabsTrigger value="interview">Interview</TabsTrigger>
          <TabsTrigger value="offer">Offers</TabsTrigger>
          <TabsTrigger value="rejected">Rejected</TabsTrigger>
        </TabsList>

        <TabsContent value="all" className="space-y-4 mt-6">
          {applications.map(application => (
            <ApplicationCard key={application.id} application={application} />
          ))}
        </TabsContent>

        {['applied', 'viewed', 'interview', 'offer', 'rejected'].map(status => (
          <TabsContent key={status} value={status} className="space-y-4 mt-6">
            {filterApplicationsByStatus(status as Application['status']).map(application => (
              <ApplicationCard key={application.id} application={application} />
            ))}
          </TabsContent>
        ))}
      </Tabs>
    </div>
  );
};

export default ApplicationTracker;
