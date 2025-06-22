
import React, { useState } from 'react';
import AppLayout from '@/components/AppLayout';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import SubNavigation from '@/components/common/SubNavigation';
import ContentManager from '@/components/admin/ContentManager';
import UserManager from '@/components/admin/UserManager';
import LiveEventsManager from '@/components/admin/LiveEventsManager';
import AdvancedEmailCampaignCreator from '@/components/admin/AdvancedEmailCampaignCreator';
import MarketingResources from '@/components/admin/MarketingResources';
import CallToAction from '@/components/common/CallToAction';
import BreadcrumbNav from '@/components/common/BreadcrumbNav';
import { 
  Users, 
  FileText, 
  Mail, 
  Calendar, 
  BarChart3, 
  Settings,
  Palette,
  Newspaper,
  TrendingUp
} from 'lucide-react';

type AdminSection = 'overview' | 'content' | 'users' | 'email' | 'events' | 'analytics' | 'marketing' | 'newsletter';

const AdminDashboard = () => {
  const [activeSection, setActiveSection] = useState<AdminSection>('overview');

  const breadcrumbItems = [
    { label: 'Home', path: '/' },
    { label: 'Admin Dashboard', current: true }
  ];

  const adminItems = [
    { id: 'overview', label: 'Overview', completed: false },
    { id: 'content', label: 'Content Management', completed: false },
    { id: 'users', label: 'User Management', completed: false },
    { id: 'email', label: 'Email System', completed: false },
    { id: 'marketing', label: 'Marketing Resources', completed: false },
    { id: 'newsletter', label: 'Newsletter Creator', completed: false },
    { id: 'events', label: 'Live Events', completed: false },
    { id: 'analytics', label: 'Analytics', completed: false }
  ];

  const stats = [
    { label: 'Total Users', value: '12,459', change: '+12%', icon: Users },
    { label: 'Active Campaigns', value: '23', change: '+5%', icon: Mail },
    { label: 'Content Published', value: '156', change: '+18%', icon: FileText },
    { label: 'Live Events', value: '8', change: '+2%', icon: Calendar }
  ];

  if (activeSection !== 'overview') {
    const sectionComponents = {
      content: <ContentManager onBack={() => setActiveSection('overview')} />,
      users: <UserManager onBack={() => setActiveSection('overview')} />,
      email: <AdvancedEmailCampaignCreator onBack={() => setActiveSection('overview')} />,
      marketing: <MarketingResources />,
      newsletter: <AdvancedEmailCampaignCreator onBack={() => setActiveSection('overview')} />,
      events: <LiveEventsManager onBack={() => setActiveSection('overview')} />,
      analytics: (
        <div className="text-center py-12">
          <BarChart3 className="w-16 h-16 mx-auto text-gray-400 mb-4" />
          <h3 className="text-xl font-semibold mb-2">Analytics Dashboard</h3>
          <p className="text-gray-600">Advanced analytics features coming soon</p>
        </div>
      )
    };

    return (
      <AppLayout>
        <div className="space-y-6">
          <BreadcrumbNav items={breadcrumbItems} />
          <SubNavigation 
            items={adminItems}
            activeItem={activeSection}
            onItemSelect={(itemId) => setActiveSection(itemId as AdminSection)}
          />
          {sectionComponents[activeSection]}
        </div>
      </AppLayout>
    );
  }

  return (
    <AppLayout>
      <div className="space-y-6">
        <BreadcrumbNav items={breadcrumbItems} />
        
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Admin Dashboard</h1>
            <p className="text-gray-600">Manage your platform and users</p>
          </div>
        </div>

        <SubNavigation 
          items={adminItems}
          activeItem={activeSection}
          onItemSelect={(itemId) => setActiveSection(itemId as AdminSection)}
        />

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <Card key={index} className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600">{stat.label}</p>
                    <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                    <Badge variant="secondary" className="mt-1 text-green-600">
                      {stat.change}
                    </Badge>
                  </div>
                  <Icon className="w-8 h-8 text-gray-400" />
                </div>
              </Card>
            );
          })}
        </div>

        {/* Quick Actions Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card className="p-6 hover:shadow-lg transition-all cursor-pointer group" onClick={() => setActiveSection('content')}>
            <div className="text-center space-y-4">
              <div className="w-16 h-16 bg-blue-100 rounded-lg flex items-center justify-center mx-auto group-hover:bg-blue-200 transition-colors">
                <FileText className="w-8 h-8 text-blue-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900">Content Management</h3>
              <p className="text-gray-600">Create and manage blog posts, resources, and learning materials</p>
              <Button className="w-full">
                Manage Content
              </Button>
            </div>
          </Card>

          <Card className="p-6 hover:shadow-lg transition-all cursor-pointer group" onClick={() => setActiveSection('email')}>
            <div className="text-center space-y-4">
              <div className="w-16 h-16 bg-green-100 rounded-lg flex items-center justify-center mx-auto group-hover:bg-green-200 transition-colors">
                <Mail className="w-8 h-8 text-green-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900">Email Campaigns</h3>
              <p className="text-gray-600">Create advanced email campaigns with drag-and-drop design and AI assistance</p>
              <Button variant="outline" className="w-full">
                Create Campaign
              </Button>
            </div>
          </Card>

          <Card className="p-6 hover:shadow-lg transition-all cursor-pointer group" onClick={() => setActiveSection('marketing')}>
            <div className="text-center space-y-4">
              <div className="w-16 h-16 bg-purple-100 rounded-lg flex items-center justify-center mx-auto group-hover:bg-purple-200 transition-colors">
                <TrendingUp className="w-8 h-8 text-purple-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900">Marketing Resources</h3>
              <p className="text-gray-600">Access HubSpot guides, Canva templates, and AI marketing tools</p>
              <Button variant="outline" className="w-full">
                View Resources
              </Button>
            </div>
          </Card>

          <Card className="p-6 hover:shadow-lg transition-all cursor-pointer group" onClick={() => setActiveSection('newsletter')}>
            <div className="text-center space-y-4">
              <div className="w-16 h-16 bg-orange-100 rounded-lg flex items-center justify-center mx-auto group-hover:bg-orange-200 transition-colors">
                <Newspaper className="w-8 h-8 text-orange-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900">Newsletter Creator</h3>
              <p className="text-gray-600">Design beautiful newsletters with advanced visual editor and AI assistance</p>
              <Button variant="outline" className="w-full">
                Create Newsletter
              </Button>
            </div>
          </Card>
        </div>

        {/* Call to Action */}
        <CallToAction
          title="Take Your Platform to the Next Level"
          description="Use our comprehensive admin tools to manage content, engage users, and grow your community with AI-powered features."
          primaryAction={{
            label: "Create Email Campaign",
            onClick: () => setActiveSection('email')
          }}
          secondaryAction={{
            label: "Manage Content",
            onClick: () => setActiveSection('content')
          }}
        />
      </div>
    </AppLayout>
  );
};

export default AdminDashboard;
