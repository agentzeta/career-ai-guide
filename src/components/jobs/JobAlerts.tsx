
import React, { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useToast } from '@/hooks/use-toast';
import { 
  Bell, 
  Plus, 
  Trash2, 
  Edit2, 
  Search,
  MapPin,
  DollarSign,
  Clock,
  Mail,
  Smartphone
} from 'lucide-react';

interface JobAlert {
  id: string;
  title: string;
  keywords: string[];
  location: string;
  salaryMin: number;
  jobType: string;
  frequency: 'daily' | 'weekly' | 'instant';
  emailEnabled: boolean;
  pushEnabled: boolean;
  isActive: boolean;
  createdAt: string;
  lastNotified?: string;
}

const JobAlerts: React.FC = () => {
  const { toast } = useToast();
  const [alerts, setAlerts] = useState<JobAlert[]>([
    {
      id: '1',
      title: 'Frontend Developer Jobs',
      keywords: ['React', 'JavaScript', 'Frontend'],
      location: 'San Francisco, CA',
      salaryMin: 100000,
      jobType: 'Full-time',
      frequency: 'daily',
      emailEnabled: true,
      pushEnabled: false,
      isActive: true,
      createdAt: '2024-01-15',
      lastNotified: '2024-01-20'
    },
    {
      id: '2',
      title: 'Remote React Jobs',
      keywords: ['React', 'Remote', 'TypeScript'],
      location: 'Remote',
      salaryMin: 80000,
      jobType: 'Full-time',
      frequency: 'weekly',
      emailEnabled: true,
      pushEnabled: true,
      isActive: true,
      createdAt: '2024-01-10'
    }
  ]);

  const [showCreateForm, setShowCreateForm] = useState(false);
  const [newAlert, setNewAlert] = useState<{
    title: string;
    keywords: string;
    location: string;
    salaryMin: number;
    jobType: string;
    frequency: 'daily' | 'weekly' | 'instant';
    emailEnabled: boolean;
    pushEnabled: boolean;
  }>({
    title: '',
    keywords: '',
    location: '',
    salaryMin: 50000,
    jobType: 'Full-time',
    frequency: 'daily',
    emailEnabled: true,
    pushEnabled: false
  });

  const handleCreateAlert = () => {
    if (!newAlert.title || !newAlert.keywords) {
      toast({
        title: "Missing Information",
        description: "Please fill in title and keywords",
        variant: "destructive"
      });
      return;
    }

    const alert: JobAlert = {
      id: Date.now().toString(),
      title: newAlert.title,
      keywords: newAlert.keywords.split(',').map(k => k.trim()),
      location: newAlert.location || 'Any',
      salaryMin: newAlert.salaryMin,
      jobType: newAlert.jobType,
      frequency: newAlert.frequency,
      emailEnabled: newAlert.emailEnabled,
      pushEnabled: newAlert.pushEnabled,
      isActive: true,
      createdAt: new Date().toISOString().split('T')[0]
    };

    setAlerts(prev => [...prev, alert]);
    setNewAlert({
      title: '',
      keywords: '',
      location: '',
      salaryMin: 50000,
      jobType: 'Full-time',
      frequency: 'daily',
      emailEnabled: true,
      pushEnabled: false
    });
    setShowCreateForm(false);

    toast({
      title: "Alert Created",
      description: "Your job alert has been set up successfully",
    });
  };

  const toggleAlert = (id: string) => {
    setAlerts(prev => 
      prev.map(alert => 
        alert.id === id ? { ...alert, isActive: !alert.isActive } : alert
      )
    );
  };

  const deleteAlert = (id: string) => {
    setAlerts(prev => prev.filter(alert => alert.id !== id));
    toast({
      title: "Alert Deleted",
      description: "Job alert has been removed",
    });
  };

  const getFrequencyColor = (frequency: string) => {
    switch (frequency) {
      case 'instant':
        return 'bg-red-100 text-red-700';
      case 'daily':
        return 'bg-blue-100 text-blue-700';
      case 'weekly':
        return 'bg-green-100 text-green-700';
      default:
        return 'bg-gray-100 text-gray-700';
    }
  };

  return (
    <div className="space-y-6">
      <Card className="p-6">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-lg font-semibold flex items-center gap-2">
            <Bell className="w-5 h-5 text-cyan-600" />
            Job Alerts & Notifications
          </h2>
          <Button onClick={() => setShowCreateForm(true)} className="bg-cyan-600 hover:bg-cyan-700">
            <Plus className="w-4 h-4 mr-2" />
            Create Alert
          </Button>
        </div>

        {showCreateForm && (
          <Card className="p-4 mb-6 border-2 border-cyan-200">
            <h3 className="font-semibold mb-4">Create New Job Alert</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="alert-title">Alert Title</Label>
                <Input
                  id="alert-title"
                  placeholder="e.g., Frontend Developer Jobs"
                  value={newAlert.title}
                  onChange={(e) => setNewAlert(prev => ({ ...prev, title: e.target.value }))}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="keywords">Keywords (comma-separated)</Label>
                <Input
                  id="keywords"
                  placeholder="e.g., React, JavaScript, Frontend"
                  value={newAlert.keywords}
                  onChange={(e) => setNewAlert(prev => ({ ...prev, keywords: e.target.value }))}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="location">Location</Label>
                <Input
                  id="location"
                  placeholder="e.g., San Francisco, CA or Remote"
                  value={newAlert.location}
                  onChange={(e) => setNewAlert(prev => ({ ...prev, location: e.target.value }))}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="salary">Minimum Salary</Label>
                <Input
                  id="salary"
                  type="number"
                  value={newAlert.salaryMin}
                  onChange={(e) => setNewAlert(prev => ({ ...prev, salaryMin: parseInt(e.target.value) }))}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="job-type">Job Type</Label>
                <Select
                  value={newAlert.jobType}
                  onValueChange={(value) => setNewAlert(prev => ({ ...prev, jobType: value }))}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Full-time">Full-time</SelectItem>
                    <SelectItem value="Part-time">Part-time</SelectItem>
                    <SelectItem value="Contract">Contract</SelectItem>
                    <SelectItem value="Freelance">Freelance</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="frequency">Notification Frequency</Label>
                <Select
                  value={newAlert.frequency}
                  onValueChange={(value: 'daily' | 'weekly' | 'instant') => setNewAlert(prev => ({ ...prev, frequency: value }))}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="instant">Instant</SelectItem>
                    <SelectItem value="daily">Daily</SelectItem>
                    <SelectItem value="weekly">Weekly</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="flex items-center gap-6 mt-4">
              <div className="flex items-center space-x-2">
                <Switch
                  id="email-notifications"
                  checked={newAlert.emailEnabled}
                  onCheckedChange={(checked) => setNewAlert(prev => ({ ...prev, emailEnabled: checked }))}
                />
                <Label htmlFor="email-notifications" className="flex items-center gap-2">
                  <Mail className="w-4 h-4" />
                  Email Notifications
                </Label>
              </div>

              <div className="flex items-center space-x-2">
                <Switch
                  id="push-notifications"
                  checked={newAlert.pushEnabled}
                  onCheckedChange={(checked) => setNewAlert(prev => ({ ...prev, pushEnabled: checked }))}
                />
                <Label htmlFor="push-notifications" className="flex items-center gap-2">
                  <Smartphone className="w-4 h-4" />
                  Push Notifications
                </Label>
              </div>
            </div>

            <div className="flex gap-2 mt-6">
              <Button onClick={handleCreateAlert} className="bg-cyan-600 hover:bg-cyan-700">
                Create Alert
              </Button>
              <Button variant="outline" onClick={() => setShowCreateForm(false)}>
                Cancel
              </Button>
            </div>
          </Card>
        )}

        <div className="space-y-4">
          {alerts.map(alert => (
            <Card key={alert.id} className={`p-4 ${!alert.isActive ? 'opacity-60' : ''}`}>
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-3">
                  <h3 className="font-semibold text-lg">{alert.title}</h3>
                  <Badge className={getFrequencyColor(alert.frequency)}>
                    {alert.frequency}
                  </Badge>
                  {!alert.isActive && (
                    <Badge variant="secondary" className="bg-gray-100 text-gray-600">
                      Inactive
                    </Badge>
                  )}
                </div>
                <div className="flex items-center gap-2">
                  <Switch
                    checked={alert.isActive}
                    onCheckedChange={() => toggleAlert(alert.id)}
                  />
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => deleteAlert(alert.id)}
                    className="text-red-600 hover:text-red-700 hover:bg-red-50"
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
              </div>

              <div className="space-y-2 text-sm text-gray-600">
                <div className="flex items-center gap-2">
                  <Search className="w-4 h-4" />
                  <span>Keywords: {alert.keywords.join(', ')}</span>
                </div>
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4" />
                  <span>Location: {alert.location}</span>
                </div>
                <div className="flex items-center gap-2">
                  <DollarSign className="w-4 h-4" />
                  <span>Min Salary: ${alert.salaryMin.toLocaleString()}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4" />
                  <span>Job Type: {alert.jobType}</span>
                </div>
              </div>

              <div className="flex items-center gap-4 mt-3 text-xs text-gray-500">
                <span>Created: {new Date(alert.createdAt).toLocaleDateString()}</span>
                {alert.lastNotified && (
                  <span>Last notification: {new Date(alert.lastNotified).toLocaleDateString()}</span>
                )}
                <div className="flex items-center gap-3">
                  {alert.emailEnabled && (
                    <span className="flex items-center gap-1">
                      <Mail className="w-3 h-3" />
                      Email
                    </span>
                  )}
                  {alert.pushEnabled && (
                    <span className="flex items-center gap-1">
                      <Smartphone className="w-3 h-3" />
                      Push
                    </span>
                  )}
                </div>
              </div>
            </Card>
          ))}
        </div>

        {alerts.length === 0 && (
          <div className="text-center py-8 text-gray-500">
            <Bell className="w-12 h-12 mx-auto mb-4 text-gray-300" />
            <p>No job alerts created yet</p>
            <p className="text-sm">Create your first alert to get notified about relevant jobs</p>
          </div>
        )}
      </Card>
    </div>
  );
};

export default JobAlerts;
