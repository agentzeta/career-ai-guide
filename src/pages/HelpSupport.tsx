
import React from 'react';
import AppLayout from '@/components/AppLayout';
import BreadcrumbNav from '@/components/common/BreadcrumbNav';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { 
  MessageCircle, 
  Mail, 
  Phone, 
  HelpCircle,
  Search,
  Book,
  Video,
  Users
} from 'lucide-react';

const HelpSupport: React.FC = () => {
  const breadcrumbItems = [
    { label: 'Home', path: '/' },
    { label: 'Help & Support', current: true }
  ];

  const startLiveChat = () => {
    // AI-powered chat implementation would go here
    console.log('Starting AI-powered live chat...');
    alert('AI Support Chat is starting... This feature will connect you with our AI assistant.');
  };

  return (
    <AppLayout>
      <div className="space-y-8">
        <BreadcrumbNav items={breadcrumbItems} />
        
        {/* Header */}
        <div className="text-center space-y-4">
          <h1 className="text-4xl font-bold text-gray-900">Help & Support</h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            We're here to help you make the most of YourTalent. Find answers, get support, and connect with our community.
          </p>
        </div>

        {/* Quick Actions */}
        <div className="grid md:grid-cols-3 gap-6">
          <Card className="p-6 hover:shadow-lg transition-all cursor-pointer" onClick={startLiveChat}>
            <div className="text-center space-y-4">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto">
                <MessageCircle className="w-8 h-8 text-blue-600" />
              </div>
              <h3 className="text-xl font-semibold">Start Live Chat</h3>
              <p className="text-gray-600">Chat with our AI assistant for instant help</p>
              <Button className="w-full">Chat Now</Button>
            </div>
          </Card>

          <Card className="p-6 hover:shadow-lg transition-all">
            <div className="text-center space-y-4">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto">
                <Mail className="w-8 h-8 text-green-600" />
              </div>
              <h3 className="text-xl font-semibold">Email Support</h3>
              <p className="text-gray-600">Send us a detailed message and we'll get back to you</p>
              <Button variant="outline" className="w-full">Send Email</Button>
            </div>
          </Card>

          <Card className="p-6 hover:shadow-lg transition-all">
            <div className="text-center space-y-4">
              <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto">
                <Book className="w-8 h-8 text-purple-600" />
              </div>
              <h3 className="text-xl font-semibold">Browse FAQ</h3>
              <p className="text-gray-600">Find quick answers to common questions</p>
              <Button variant="outline" className="w-full">View FAQ</Button>
            </div>
          </Card>
        </div>

        {/* Search Help */}
        <Card className="p-8">
          <div className="text-center space-y-6">
            <h2 className="text-2xl font-semibold">Search for Help</h2>
            <div className="max-w-2xl mx-auto">
              <div className="relative">
                <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <Input
                  placeholder="What can we help you with today?"
                  className="pl-12 h-14 text-lg"
                />
              </div>
            </div>
          </div>
        </Card>

        {/* Popular Topics */}
        <div className="space-y-6">
          <h2 className="text-2xl font-semibold text-center">Popular Help Topics</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              'Getting Started',
              'Resume Builder',
              'Interview Practice',
              'Account Settings',
              'AI Features',
              'Payment & Billing',
              'Privacy & Security',
              'Mobile App'
            ].map((topic) => (
              <Card key={topic} className="p-4 hover:shadow-md transition-all cursor-pointer">
                <div className="flex items-center space-x-3">
                  <HelpCircle className="w-5 h-5 text-blue-600" />
                  <span className="font-medium">{topic}</span>
                </div>
              </Card>
            ))}
          </div>
        </div>

        {/* Contact Form */}
        <Card className="p-8">
          <h2 className="text-2xl font-semibold mb-6">Still Need Help?</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-lg font-medium mb-4">Send us a message</h3>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Subject</label>
                  <Input placeholder="How can we help you?" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Message</label>
                  <Textarea 
                    placeholder="Please describe your issue or question in detail..."
                    rows={4}
                  />
                </div>
                <Button className="w-full">Send Message</Button>
              </div>
            </div>
            
            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-medium mb-4">Other ways to reach us</h3>
                <div className="space-y-4">
                  <div className="flex items-center space-x-3">
                    <Mail className="w-5 h-5 text-gray-400" />
                    <span>support@yourtalent.com</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Phone className="w-5 h-5 text-gray-400" />
                    <span>+1 (555) 123-HELP</span>
                  </div>
                </div>
              </div>
              
              <div>
                <h3 className="text-lg font-medium mb-4">Resources</h3>
                <div className="space-y-3">
                  <Button variant="ghost" className="w-full justify-start">
                    <Video className="w-4 h-4 mr-2" />
                    Video Tutorials
                  </Button>
                  <Button variant="ghost" className="w-full justify-start">
                    <Users className="w-4 h-4 mr-2" />
                    Community Forum
                  </Button>
                  <Button variant="ghost" className="w-full justify-start">
                    <Book className="w-4 h-4 mr-2" />
                    User Guide
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </Card>
      </div>
    </AppLayout>
  );
};

export default HelpSupport;
