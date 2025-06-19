
import React, { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  Users, 
  FileText, 
  BookOpen, 
  Mail, 
  Calendar,
  Settings,
  Plus,
  TrendingUp,
  Eye,
  Download
} from 'lucide-react';
import BreadcrumbNav from '@/components/common/BreadcrumbNav';
import SubNavigation from '@/components/common/SubNavigation';
import { useNavigate } from 'react-router-dom';

const AdminDashboard = () => {
  const navigate = useNavigate();
  const [activeSection, setActiveSection] = useState('overview');

  const breadcrumbItems = [
    { label: 'Home', path: '/' },
    { label: 'Admin Dashboard', current: true }
  ];

  const subNavItems = [
    { id: 'overview', label: 'Overview' },
    { id: 'content', label: 'Content Management' },
    { id: 'users', label: 'User Management' },
    { id: 'email', label: 'Email System' },
    { id: 'events', label: 'Live Events' },
    { id: 'analytics', label: 'Analytics' }
  ];

  const stats = [
    { label: 'Total Users', value: '1,234', icon: Users, change: '+12%' },
    { label: 'Blog Posts', value: '56', icon: FileText, change: '+5%' },
    { label: 'Resources', value: '89', icon: BookOpen, change: '+18%' },
    { label: 'Email Campaigns', value: '23', icon: Mail, change: '+7%' },
    { label: 'Live Events', value: '12', icon: Calendar, change: '+25%' },
    { label: 'Page Views', value: '45.6K', icon: Eye, change: '+15%' }
  ];

  const renderOverview = () => (
    <div className="space-y-6">
      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {stats.map((stat) => (
          <Card key={stat.label} className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">{stat.label}</p>
                <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
              </div>
              <div className="flex flex-col items-end">
                <stat.icon className="w-8 h-8 text-blue-600 mb-2" />
                <Badge variant="secondary" className="text-green-600">
                  {stat.change}
                </Badge>
              </div>
            </div>
          </Card>
        ))}
      </div>

      {/* Quick Actions */}
      <Card className="p-6">
        <h3 className="text-lg font-semibold mb-4">Quick Actions</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <Button onClick={() => setActiveSection('content')} className="h-20 flex-col">
            <Plus className="w-6 h-6 mb-2" />
            New Blog Post
          </Button>
          <Button onClick={() => setActiveSection('content')} variant="outline" className="h-20 flex-col">
            <BookOpen className="w-6 h-6 mb-2" />
            Add Resource
          </Button>
          <Button onClick={() => setActiveSection('email')} variant="outline" className="h-20 flex-col">
            <Mail className="w-6 h-6 mb-2" />
            Send Campaign
          </Button>
          <Button onClick={() => setActiveSection('events')} variant="outline" className="h-20 flex-col">
            <Calendar className="w-6 h-6 mb-2" />
            Schedule Event
          </Button>
        </div>
      </Card>

      {/* Recent Activity */}
      <Card className="p-6">
        <h3 className="text-lg font-semibold mb-4">Recent Activity</h3>
        <div className="space-y-4">
          {[
            { action: 'New user registered', time: '2 minutes ago', type: 'user' },
            { action: 'Blog post published', time: '1 hour ago', type: 'content' },
            { action: 'Email campaign sent', time: '3 hours ago', type: 'email' },
            { action: 'Resource downloaded 25 times', time: '5 hours ago', type: 'resource' }
          ].map((activity, index) => (
            <div key={index} className="flex items-center justify-between py-2 border-b last:border-b-0">
              <span className="text-sm text-gray-600">{activity.action}</span>
              <span className="text-xs text-gray-400">{activity.time}</span>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );

  const renderContentManagement = () => (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold">Content Management</h2>
        <div className="space-x-2">
          <Button>
            <Plus className="w-4 h-4 mr-2" />
            New Blog Post
          </Button>
          <Button variant="outline">
            <Plus className="w-4 h-4 mr-2" />
            Add Resource
          </Button>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <Card className="p-6">
          <h3 className="text-lg font-semibold mb-4">Blog Posts</h3>
          <div className="space-y-3">
            <div className="flex items-center justify-between p-3 border rounded">
              <div>
                <p className="font-medium">AI Career Trends 2024</p>
                <p className="text-sm text-gray-600">Published • 1,234 views</p>
              </div>
              <Button size="sm" variant="outline">Edit</Button>
            </div>
            <div className="flex items-center justify-between p-3 border rounded">
              <div>
                <p className="font-medium">Interview Preparation Guide</p>
                <p className="text-sm text-gray-600">Draft • Last edited 2 days ago</p>
              </div>
              <Button size="sm" variant="outline">Edit</Button>
            </div>
          </div>
          <Button variant="link" className="mt-4 p-0">View All Posts →</Button>
        </Card>

        <Card className="p-6">
          <h3 className="text-lg font-semibold mb-4">Resources</h3>
          <div className="space-y-3">
            <div className="flex items-center justify-between p-3 border rounded">
              <div>
                <p className="font-medium">AI Agents Course - HuggingFace</p>
                <p className="text-sm text-gray-600">Course • 89 downloads</p>
              </div>
              <Button size="sm" variant="outline">Edit</Button>
            </div>
            <div className="flex items-center justify-between p-3 border rounded">
              <div>
                <p className="font-medium">Resume Template Pack</p>
                <p className="text-sm text-gray-600">Template • 234 downloads</p>
              </div>
              <Button size="sm" variant="outline">Edit</Button>
            </div>
          </div>
          <Button variant="link" className="mt-4 p-0">View All Resources →</Button>
        </Card>
      </div>
    </div>
  );

  const renderUserManagement = () => (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold">User Management</h2>
        <Button>
          <Plus className="w-4 h-4 mr-2" />
          Add Admin
        </Button>
      </div>

      <Card className="p-6">
        <h3 className="text-lg font-semibold mb-4">User Statistics</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="text-center p-4 border rounded">
            <p className="text-2xl font-bold text-blue-600">1,234</p>
            <p className="text-sm text-gray-600">Total Users</p>
          </div>
          <div className="text-center p-4 border rounded">
            <p className="text-2xl font-bold text-green-600">89</p>
            <p className="text-sm text-gray-600">Active Today</p>
          </div>
          <div className="text-center p-4 border rounded">
            <p className="text-2xl font-bold text-purple-600">456</p>
            <p className="text-sm text-gray-600">This Week</p>
          </div>
          <div className="text-center p-4 border rounded">
            <p className="text-2xl font-bold text-orange-600">12</p>
            <p className="text-sm text-gray-600">New Today</p>
          </div>
        </div>
      </Card>

      <Card className="p-6">
        <h3 className="text-lg font-semibold mb-4">Recent Registrations</h3>
        <div className="space-y-3">
          {[
            { name: 'John Doe', email: 'john@example.com', role: 'User', joined: '2 hours ago' },
            { name: 'Jane Smith', email: 'jane@example.com', role: 'User', joined: '5 hours ago' },
            { name: 'Mike Johnson', email: 'mike@example.com', role: 'User', joined: '1 day ago' }
          ].map((user, index) => (
            <div key={index} className="flex items-center justify-between p-3 border rounded">
              <div>
                <p className="font-medium">{user.name}</p>
                <p className="text-sm text-gray-600">{user.email}</p>
              </div>
              <div className="text-right">
                <Badge variant="outline">{user.role}</Badge>
                <p className="text-xs text-gray-400 mt-1">{user.joined}</p>
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );

  const renderEmailSystem = () => (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold">Email Marketing System</h2>
        <div className="space-x-2">
          <Button>
            <Plus className="w-4 h-4 mr-2" />
            New Campaign
          </Button>
          <Button variant="outline">
            <Plus className="w-4 h-4 mr-2" />
            Create Template
          </Button>
        </div>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        <Card className="p-6">
          <h3 className="text-lg font-semibold mb-4">Mailing Lists</h3>
          <div className="space-y-3">
            <div className="flex justify-between items-center">
              <span>Newsletter Subscribers</span>
              <Badge>1,234</Badge>
            </div>
            <div className="flex justify-between items-center">
              <span>Career Updates</span>
              <Badge>892</Badge>
            </div>
            <div className="flex justify-between items-center">
              <span>Course Announcements</span>
              <Badge>567</Badge>
            </div>
          </div>
          <Button variant="link" className="mt-4 p-0">Manage Lists →</Button>
        </Card>

        <Card className="p-6">
          <h3 className="text-lg font-semibold mb-4">Recent Campaigns</h3>
          <div className="space-y-3">
            <div className="p-3 border rounded">
              <p className="font-medium">Weekly Career Tips #12</p>
              <p className="text-sm text-gray-600">Sent • 89% open rate</p>
            </div>
            <div className="p-3 border rounded">
              <p className="font-medium">New AI Course Launch</p>
              <p className="text-sm text-gray-600">Scheduled • Tomorrow 9 AM</p>
            </div>
          </div>
          <Button variant="link" className="mt-4 p-0">View All Campaigns →</Button>
        </Card>

        <Card className="p-6">
          <h3 className="text-lg font-semibold mb-4">Email Templates</h3>
          <div className="space-y-3">
            <div className="p-3 border rounded">
              <p className="font-medium">Newsletter Template</p>
              <p className="text-sm text-gray-600">Used 12 times</p>
            </div>
            <div className="p-3 border rounded">
              <p className="font-medium">Event Announcement</p>
              <p className="text-sm text-gray-600">Used 8 times</p>
            </div>
          </div>
          <Button variant="link" className="mt-4 p-0">Manage Templates →</Button>
        </Card>
      </div>
    </div>
  );

  const renderEventsManagement = () => (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold">Live Events Management</h2>
        <Button>
          <Plus className="w-4 h-4 mr-2" />
          Schedule Event
        </Button>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <Card className="p-6">
          <h3 className="text-lg font-semibold mb-4">Upcoming Events</h3>
          <div className="space-y-3">
            <div className="p-3 border rounded">
              <p className="font-medium">AI Career Webinar</p>
              <p className="text-sm text-gray-600">Dec 25, 2024 • 156 registered</p>
              <div className="flex gap-2 mt-2">
                <Button size="sm" variant="outline">Edit</Button>
                <Button size="sm" variant="outline">View</Button>
              </div>
            </div>
            <div className="p-3 border rounded">
              <p className="font-medium">Resume Building Workshop</p>
              <p className="text-sm text-gray-600">Dec 30, 2024 • 89 registered</p>
              <div className="flex gap-2 mt-2">
                <Button size="sm" variant="outline">Edit</Button>
                <Button size="sm" variant="outline">View</Button>
              </div>
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <h3 className="text-lg font-semibold mb-4">Event Analytics</h3>
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <span>Total Events This Month</span>
              <Badge>12</Badge>
            </div>
            <div className="flex justify-between items-center">
              <span>Average Attendance</span>
              <Badge>78%</Badge>
            </div>
            <div className="flex justify-between items-center">
              <span>Total Registrations</span>
              <Badge>1,456</Badge>
            </div>
            <div className="flex justify-between items-center">
              <span>Satisfaction Score</span>
              <Badge>4.8/5</Badge>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );

  const renderAnalytics = () => (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold">Analytics & Insights</h2>
      
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="p-6 text-center">
          <TrendingUp className="w-8 h-8 text-blue-600 mx-auto mb-2" />
          <p className="text-2xl font-bold">45.6K</p>
          <p className="text-sm text-gray-600">Page Views</p>
          <p className="text-xs text-green-600 mt-1">+15% this month</p>
        </Card>
        <Card className="p-6 text-center">
          <Download className="w-8 h-8 text-green-600 mx-auto mb-2" />
          <p className="text-2xl font-bold">3.2K</p>
          <p className="text-sm text-gray-600">Downloads</p>
          <p className="text-xs text-green-600 mt-1">+22% this month</p>
        </Card>
        <Card className="p-6 text-center">
          <Users className="w-8 h-8 text-purple-600 mx-auto mb-2" />
          <p className="text-2xl font-bold">89%</p>
          <p className="text-sm text-gray-600">User Engagement</p>
          <p className="text-xs text-green-600 mt-1">+8% this month</p>
        </Card>
        <Card className="p-6 text-center">
          <Mail className="w-8 h-8 text-orange-600 mx-auto mb-2" />
          <p className="text-2xl font-bold">92%</p>
          <p className="text-sm text-gray-600">Email Open Rate</p>
          <p className="text-xs text-green-600 mt-1">+5% this month</p>
        </Card>
      </div>

      <Card className="p-6">
        <h3 className="text-lg font-semibold mb-4">Popular Content</h3>
        <div className="space-y-3">
          {[
            { title: 'AI Agents Complete Course - HuggingFace', type: 'Resource', views: '2.3K' },
            { title: 'How to Land Your Dream Job in AI', type: 'Blog Post', views: '1.8K' },
            { title: 'Professional Resume Templates', type: 'Resource', views: '1.5K' },
            { title: 'Interview Preparation Masterclass', type: 'Video', views: '1.2K' }
          ].map((item, index) => (
            <div key={index} className="flex items-center justify-between p-3 border rounded">
              <div>
                <p className="font-medium">{item.title}</p>
                <p className="text-sm text-gray-600">{item.type}</p>
              </div>
              <Badge variant="outline">{item.views} views</Badge>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );

  const renderContent = () => {
    switch (activeSection) {
      case 'content': return renderContentManagement();
      case 'users': return renderUserManagement();
      case 'email': return renderEmailSystem();
      case 'events': return renderEventsManagement();
      case 'analytics': return renderAnalytics();
      default: return renderOverview();
    }
  };

  return (
    <div className="space-y-6">
      <BreadcrumbNav items={breadcrumbItems} showBackButton={false} />
      
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold text-gray-900">Admin Dashboard</h1>
        <Button variant="outline">
          <Settings className="w-4 h-4 mr-2" />
          Settings
        </Button>
      </div>

      <SubNavigation
        items={subNavItems}
        activeItem={activeSection}
        onItemSelect={setActiveSection}
      />

      {renderContent()}
    </div>
  );
};

export default AdminDashboard;
