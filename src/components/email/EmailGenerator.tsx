
import React, { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { 
  Mail, 
  Send, 
  Save, 
  Eye, 
  Users, 
  Calendar,
  Upload,
  Download,
  Plus,
  X
} from 'lucide-react';
import { supabase } from '@/integrations/supabase/client';
import { useToast } from '@/hooks/use-toast';

interface EmailTemplate {
  id: string;
  name: string;
  subject: string;
  html_content: string;
  template_type: string;
}

interface MailingList {
  id: string;
  name: string;
  subscriber_count: number;
}

const EmailGenerator = () => {
  const { toast } = useToast();
  const [activeTab, setActiveTab] = useState<'compose' | 'templates' | 'lists'>('compose');
  const [emailData, setEmailData] = useState({
    subject: '',
    content: '',
    selectedTemplate: '',
    selectedList: '',
    scheduledAt: ''
  });
  const [templates, setTemplates] = useState<EmailTemplate[]>([]);
  const [mailingLists, setMailingLists] = useState<MailingList[]>([]);

  const handleSendCampaign = async () => {
    try {
      const { error } = await supabase
        .from('email_campaigns')
        .insert({
          name: `Campaign - ${emailData.subject}`,
          subject: emailData.subject,
          html_content: emailData.content,
          mailing_list_id: emailData.selectedList,
          scheduled_at: emailData.scheduledAt || null,
          status: emailData.scheduledAt ? 'scheduled' : 'draft'
        });

      if (error) throw error;

      toast({
        title: "Campaign Created",
        description: emailData.scheduledAt ? "Email campaign scheduled successfully!" : "Email campaign saved as draft."
      });
    } catch (error) {
      console.error('Error creating campaign:', error);
      toast({
        title: "Error",
        description: "Failed to create email campaign.",
        variant: "destructive"
      });
    }
  };

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      // Handle CSV/XLS file upload for mailing list
      console.log('Processing file:', file.name);
      toast({
        title: "File Uploaded",
        description: `Processing ${file.name} for mailing list import.`
      });
    }
  };

  const renderComposeTab = () => (
    <div className="space-y-6">
      <div className="grid md:grid-cols-2 gap-6">
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-2">Email Subject</label>
            <Input
              placeholder="Enter email subject..."
              value={emailData.subject}
              onChange={(e) => setEmailData({...emailData, subject: e.target.value})}
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium mb-2">Select Template</label>
            <select
              value={emailData.selectedTemplate}
              onChange={(e) => setEmailData({...emailData, selectedTemplate: e.target.value})}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="">Choose a template...</option>
              <option value="newsletter">Newsletter Template</option>
              <option value="announcement">Announcement Template</option>
              <option value="course">Course Launch Template</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Mailing List</label>
            <select
              value={emailData.selectedList}
              onChange={(e) => setEmailData({...emailData, selectedList: e.target.value})}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="">Select mailing list...</option>
              <option value="newsletter">Newsletter Subscribers (1,234)</option>
              <option value="career">Career Updates (892)</option>
              <option value="courses">Course Announcements (567)</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Schedule Send (Optional)</label>
            <Input
              type="datetime-local"
              value={emailData.scheduledAt}
              onChange={(e) => setEmailData({...emailData, scheduledAt: e.target.value})}
            />
          </div>
        </div>

        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-2">Email Content</label>
            <Textarea
              placeholder="Compose your email content here..."
              value={emailData.content}
              onChange={(e) => setEmailData({...emailData, content: e.target.value})}
              className="min-h-[300px]"
            />
          </div>
        </div>
      </div>

      <div className="flex gap-4">
        <Button onClick={handleSendCampaign} className="bg-blue-600 hover:bg-blue-700">
          <Send className="w-4 h-4 mr-2" />
          {emailData.scheduledAt ? 'Schedule Campaign' : 'Send Now'}
        </Button>
        <Button variant="outline">
          <Save className="w-4 h-4 mr-2" />
          Save Draft
        </Button>
        <Button variant="outline">
          <Eye className="w-4 h-4 mr-2" />
          Preview
        </Button>
      </div>
    </div>
  );

  const renderTemplatesTab = () => (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h3 className="text-lg font-semibold">Email Templates</h3>
        <Button>
          <Plus className="w-4 h-4 mr-2" />
          Create Template
        </Button>
      </div>

      <div className="grid gap-4">
        {[
          { name: 'Newsletter Template', type: 'Newsletter', usage: 12, lastUsed: '2 days ago' },
          { name: 'Course Announcement', type: 'Course', usage: 8, lastUsed: '1 week ago' },
          { name: 'Event Invitation', type: 'Event', usage: 15, lastUsed: '3 days ago' },
          { name: 'Welcome Email', type: 'General', usage: 45, lastUsed: '1 day ago' }
        ].map((template, index) => (
          <Card key={index} className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <h4 className="font-medium">{template.name}</h4>
                <p className="text-sm text-gray-600">
                  {template.type} • Used {template.usage} times • Last used {template.lastUsed}
                </p>
              </div>
              <div className="flex gap-2">
                <Button size="sm" variant="outline">Use Template</Button>
                <Button size="sm" variant="outline">Edit</Button>
                <Button size="sm" variant="outline">
                  <X className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );

  const renderListsTab = () => (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h3 className="text-lg font-semibold">Mailing Lists</h3>
        <div className="flex gap-2">
          <Button variant="outline">
            <Upload className="w-4 h-4 mr-2" />
            Import Contacts
            <input
              type="file"
              accept=".csv,.xlsx,.xls"
              onChange={handleFileUpload}
              className="absolute inset-0 opacity-0 cursor-pointer"
            />
          </Button>
          <Button>
            <Plus className="w-4 h-4 mr-2" />
            Create List
          </Button>
        </div>
      </div>

      <div className="grid gap-4">
        {[
          { name: 'Newsletter Subscribers', count: 1234, growth: '+12%', active: '89%' },
          { name: 'Career Updates', count: 892, growth: '+8%', active: '92%' },
          { name: 'Course Announcements', count: 567, growth: '+15%', active: '85%' },
          { name: 'Event Notifications', count: 445, growth: '+22%', active: '94%' }
        ].map((list, index) => (
          <Card key={index} className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <h4 className="font-medium">{list.name}</h4>
                <div className="flex items-center space-x-4 text-sm text-gray-600 mt-1">
                  <span>{list.count} subscribers</span>
                  <Badge variant="secondary" className="text-green-600">{list.growth}</Badge>
                  <span>{list.active} active</span>
                </div>
              </div>
              <div className="flex gap-2">
                <Button size="sm" variant="outline">
                  <Download className="w-4 h-4 mr-2" />
                  Export
                </Button>
                <Button size="sm" variant="outline">Manage</Button>
                <Button size="sm" variant="outline">
                  <Mail className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </Card>
        ))}
      </div>

      <Card className="p-6">
        <h4 className="font-medium mb-4">Upload Contacts</h4>
        <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center">
          <Upload className="w-12 h-12 text-gray-400 mx-auto mb-4" />
          <p className="text-gray-600 mb-2">Drop your CSV or Excel file here, or click to browse</p>
          <p className="text-sm text-gray-500 mb-4">
            Supported formats: .csv, .xlsx, .xls (Max 10MB)
          </p>
          <Button variant="outline">
            Choose File
            <input
              type="file"
              accept=".csv,.xlsx,.xls"
              onChange={handleFileUpload}
              className="absolute inset-0 opacity-0 cursor-pointer"
            />
          </Button>
        </div>
        <div className="mt-4 text-sm text-gray-600">
          <p><strong>Required columns:</strong> Email Address</p>
          <p><strong>Optional columns:</strong> First Name, Last Name, Company</p>
        </div>
      </Card>
    </div>
  );

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold">Email Marketing System</h2>
        <div className="flex gap-2">
          <Button
            variant={activeTab === 'compose' ? 'default' : 'outline'}
            onClick={() => setActiveTab('compose')}
          >
            <Mail className="w-4 h-4 mr-2" />
            Compose
          </Button>
          <Button
            variant={activeTab === 'templates' ? 'default' : 'outline'}
            onClick={() => setActiveTab('templates')}
          >
            Templates
          </Button>
          <Button
            variant={activeTab === 'lists' ? 'default' : 'outline'}
            onClick={() => setActiveTab('lists')}
          >
            <Users className="w-4 h-4 mr-2" />
            Lists
          </Button>
        </div>
      </div>

      {activeTab === 'compose' && renderComposeTab()}
      {activeTab === 'templates' && renderTemplatesTab()}
      {activeTab === 'lists' && renderListsTab()}
    </div>
  );
};

export default EmailGenerator;
