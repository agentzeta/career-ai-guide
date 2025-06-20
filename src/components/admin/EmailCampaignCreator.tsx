
import React, { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { Calendar, Send, Save, Users, Mail } from 'lucide-react';

interface EmailCampaignCreatorProps {
  onBack: () => void;
}

const EmailCampaignCreator: React.FC<EmailCampaignCreatorProps> = ({ onBack }) => {
  const [campaign, setCampaign] = useState({
    name: '',
    subject: '',
    content: '',
    mailingList: '',
    scheduleDate: '',
    scheduleTime: ''
  });

  const mailingLists = [
    { id: 'newsletter', name: 'Newsletter Subscribers', count: 1234 },
    { id: 'career', name: 'Career Updates', count: 892 },
    { id: 'courses', name: 'Course Announcements', count: 567 }
  ];

  const handleSave = () => {
    console.log('Saving campaign:', campaign);
    // Implement save functionality
  };

  const handleSend = () => {
    console.log('Sending campaign:', campaign);
    // Implement send functionality
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold">Create Email Campaign</h2>
        <div className="space-x-2">
          <Button variant="outline" onClick={onBack}>Back</Button>
          <Button variant="outline" onClick={handleSave}>
            <Save className="w-4 h-4 mr-2" />
            Save Draft
          </Button>
          <Button onClick={handleSend}>
            <Send className="w-4 h-4 mr-2" />
            Send Campaign
          </Button>
        </div>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        <div className="md:col-span-2 space-y-6">
          <Card className="p-6">
            <h3 className="text-lg font-semibold mb-4">Campaign Details</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-2">Campaign Name</label>
                <Input
                  value={campaign.name}
                  onChange={(e) => setCampaign({...campaign, name: e.target.value})}
                  placeholder="Enter campaign name..."
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Subject Line</label>
                <Input
                  value={campaign.subject}
                  onChange={(e) => setCampaign({...campaign, subject: e.target.value})}
                  placeholder="Enter email subject..."
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Email Content</label>
                <Textarea
                  value={campaign.content}
                  onChange={(e) => setCampaign({...campaign, content: e.target.value})}
                  placeholder="Write your email content here..."
                  className="min-h-[200px]"
                />
              </div>
            </div>
          </Card>

          <Card className="p-6">
            <h3 className="text-lg font-semibold mb-4">Schedule Campaign</h3>
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-2">Date</label>
                <Input
                  type="date"
                  value={campaign.scheduleDate}
                  onChange={(e) => setCampaign({...campaign, scheduleDate: e.target.value})}
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Time</label>
                <Input
                  type="time"
                  value={campaign.scheduleTime}
                  onChange={(e) => setCampaign({...campaign, scheduleTime: e.target.value})}
                />
              </div>
            </div>
          </Card>
        </div>

        <div className="space-y-6">
          <Card className="p-6">
            <h3 className="text-lg font-semibold mb-4 flex items-center">
              <Users className="w-5 h-5 mr-2" />
              Select Mailing List
            </h3>
            <div className="space-y-3">
              {mailingLists.map((list) => (
                <div
                  key={list.id}
                  className={`p-3 border rounded cursor-pointer transition-colors ${
                    campaign.mailingList === list.id 
                      ? 'border-blue-500 bg-blue-50' 
                      : 'border-gray-200 hover:border-blue-300'
                  }`}
                  onClick={() => setCampaign({...campaign, mailingList: list.id})}
                >
                  <div className="flex justify-between items-center">
                    <span className="font-medium">{list.name}</span>
                    <Badge variant="secondary">{list.count}</Badge>
                  </div>
                </div>
              ))}
            </div>
          </Card>

          <Card className="p-6">
            <h3 className="text-lg font-semibold mb-4">Campaign Preview</h3>
            <div className="space-y-3">
              <div>
                <span className="text-sm text-gray-600">Subject:</span>
                <p className="font-medium">{campaign.subject || 'No subject'}</p>
              </div>
              <div>
                <span className="text-sm text-gray-600">Recipients:</span>
                <p className="font-medium">
                  {campaign.mailingList 
                    ? mailingLists.find(l => l.id === campaign.mailingList)?.count || 0
                    : 0
                  } subscribers
                </p>
              </div>
              <div>
                <span className="text-sm text-gray-600">Schedule:</span>
                <p className="font-medium">
                  {campaign.scheduleDate && campaign.scheduleTime 
                    ? `${campaign.scheduleDate} at ${campaign.scheduleTime}`
                    : 'Send immediately'
                  }
                </p>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default EmailCampaignCreator;
