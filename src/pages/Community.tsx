
import React, { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { MessageSquare, Users } from 'lucide-react';
import CommunityHeader from '@/components/community/CommunityHeader';
import CommunityChat from '@/components/community/CommunityChat';
import CommunityChannel from '@/components/community/CommunityChannel';
import PageTagline from '@/components/common/PageTagline';
import BreadcrumbNav from '@/components/common/BreadcrumbNav';
import CallToAction from '@/components/common/CallToAction';
import { useNavigate } from 'react-router-dom';

const Community = () => {
  const navigate = useNavigate();
  // Mock admin mode state - in real app this would come from auth context
  const [isAdminMode] = useState(false);

  const breadcrumbItems = [
    { label: 'Home', path: '/' },
    { label: 'Community', current: true }
  ];

  return (
    <div className="space-y-6">
      <PageTagline />
      <CommunityHeader />

      <BreadcrumbNav items={breadcrumbItems} showBackButton={false} />

      <div className="space-y-6">
        {/* Main Community Chat - Full Width */}
        <Card className="p-6 bg-gradient-to-br from-blue-25 to-indigo-25 border-blue-50">
          <div className="flex items-center mb-4">
            <Users className="w-5 h-5 text-blue-500 mr-2" />
            <h2 className="text-xl font-semibold text-gray-800">Community Discussion</h2>
            <Badge className="ml-2 bg-blue-25 text-blue-600 border-blue-100">Active</Badge>
          </div>
          <div className="h-[500px]">
            <CommunityChat isAdminMode={isAdminMode} />
          </div>
        </Card>

        {/* Admin Channel - Full Width Bottom */}
        <Card className="p-6 bg-gradient-to-br from-green-25 to-emerald-25 border-green-50">
          <div className="flex items-center mb-4">
            <MessageSquare className="w-5 h-5 text-green-500 mr-2" />
            <h2 className="text-xl font-semibold text-gray-800">Admin Channel</h2>
            <Badge className="ml-2 bg-green-25 text-green-600 border-green-100">Official</Badge>
            {isAdminMode && (
              <Badge className="ml-2 bg-red-100 text-red-700 border-red-200">
                Admin Mode
              </Badge>
            )}
          </div>
          <div className="h-[300px]">
            <CommunityChannel isAdminMode={isAdminMode} />
          </div>
        </Card>
      </div>

      {/* Call to Action */}
      <CallToAction
        title="Join Our Growing Community"
        description="Connect with peers, share experiences, and get support from fellow professionals on their career journey."
        primaryAction={{
          label: "Share Your Story",
          onClick: () => console.log('Opening story sharing')
        }}
        secondaryAction={{
          label: "View Community Guidelines",
          onClick: () => console.log('Opening guidelines')
        }}
      />
    </div>
  );
};

export default Community;
