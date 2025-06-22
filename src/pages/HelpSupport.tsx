
import React, { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  HelpCircle, 
  MessageSquare, 
  Book, 
  Video, 
  Search,
  Send,
  Phone,
  Mail,
  Clock,
  Star,
  Sparkles
} from 'lucide-react';
import BreadcrumbNav from '@/components/common/BreadcrumbNav';
import CallToAction from '@/components/common/CallToAction';

const HelpSupport = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [supportTicket, setSupportTicket] = useState({
    subject: '',
    message: '',
    category: ''
  });

  const breadcrumbItems = [
    { label: 'Home', path: '/dashboard' },
    { label: 'Help & Support', current: true }
  ];

  const faqs = [
    {
      question: "How do I create a professional resume?",
      answer: "Use our AI-powered Resume Builder to create professional resumes. Navigate to Career Tools > Resume Builder and follow the step-by-step guide."
    },
    {
      question: "What AI features are available?",
      answer: "Our platform includes AI resume analysis, job matching, interview practice, and personalized career insights powered by advanced AI models."
    },
    {
      question: "How do I apply for jobs through the platform?",
      answer: "Browse jobs in the Jobs Browser, use our AI matching system, and apply directly through the platform or with your Your Talent Page."
    },
    {
      question: "Can I create a public profile?",
      answer: "Yes! Use the Your Talent Page feature to create a professional showcase with a custom public link that you can share with employers."
    }
  ];

  const videoTutorials = [
    {
      title: "Getting Started with YourTalent",
      duration: "5:30",
      thumbnail: "/api/placeholder/300/200"
    },
    {
      title: "Building Your First Resume",
      duration: "8:45",
      thumbnail: "/api/placeholder/300/200"
    },
    {
      title: "Using AI Career Tools",
      duration: "6:20",
      thumbnail: "/api/placeholder/300/200"
    },
    {
      title: "Creating Your Talent Page",
      duration: "4:15",
      thumbnail: "/api/placeholder/300/200"
    }
  ];

  return (
    <div className="space-y-8">
      <BreadcrumbNav items={breadcrumbItems} showBackButton={false} />
      
      {/* Beautiful Header */}
      <div className="relative overflow-hidden bg-gradient-to-br from-slate-50 via-white to-blue-50/40 rounded-2xl p-8 shadow-xl border border-slate-100/50">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-50/20 via-purple-50/20 to-cyan-50/20"></div>
        
        <div className="relative text-center space-y-6">
          <div className="flex justify-center items-center mb-4">
            <div className="relative p-3 bg-gradient-to-r from-blue-600 to-purple-700 rounded-xl shadow-lg">
              <HelpCircle className="text-white text-3xl" />
              <div className="absolute -top-1 -right-1 w-3 h-3 bg-gradient-to-r from-blue-400 to-purple-400 rounded-full animate-pulse"></div>
            </div>
          </div>
          
          <h1 className="text-4xl font-bold bg-gradient-to-r from-slate-800 via-blue-700 to-purple-800 bg-clip-text text-transparent leading-tight tracking-tight">
            Help & Support
          </h1>
          
          <p className="text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed">
            Get help with our <span className="bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent font-semibold">AI-powered</span> career platform
          </p>

          <div className="flex justify-center">
            <div className="bg-gradient-to-r from-purple-100 to-blue-100 px-4 py-2 rounded-full border border-purple-200">
              <span className="text-sm font-medium text-purple-700 flex items-center">
                <Sparkles className="w-4 h-4 mr-2" />
                24/7 AI Support
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Search Bar */}
      <Card className="p-6">
        <div className="relative max-w-2xl mx-auto">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
          <Input
            placeholder="Search for help articles, tutorials, or FAQs..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-12 pr-4 py-3 text-lg"
          />
        </div>
      </Card>

      <Tabs defaultValue="faq" className="w-full">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="faq">
            <HelpCircle className="w-4 h-4 mr-2" />
            FAQ
          </TabsTrigger>
          <TabsTrigger value="tutorials">
            <Video className="w-4 h-4 mr-2" />
            Tutorials
          </TabsTrigger>
          <TabsTrigger value="contact">
            <MessageSquare className="w-4 h-4 mr-2" />
            Contact
          </TabsTrigger>
          <TabsTrigger value="docs">
            <Book className="w-4 h-4 mr-2" />
            Documentation
          </TabsTrigger>
        </TabsList>

        <TabsContent value="faq" className="space-y-6">
          <div className="grid gap-4">
            {faqs.map((faq, index) => (
              <Card key={index} className="p-6">
                <h3 className="font-semibold text-lg mb-2">{faq.question}</h3>
                <p className="text-gray-600">{faq.answer}</p>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="tutorials" className="space-y-6">
          <div className="grid md:grid-cols-2 gap-6">
            {videoTutorials.map((video, index) => (
              <Card key={index} className="overflow-hidden hover:shadow-lg transition-shadow">
                <div className="aspect-video bg-gray-200 flex items-center justify-center">
                  <Video className="w-12 h-12 text-gray-400" />
                </div>
                <div className="p-4">
                  <h3 className="font-semibold mb-2">{video.title}</h3>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600 flex items-center">
                      <Clock className="w-4 h-4 mr-1" />
                      {video.duration}
                    </span>
                    <Button size="sm">Watch</Button>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="contact" className="space-y-6">
          <div className="grid md:grid-cols-2 gap-8">
            <Card className="p-6">
              <h3 className="text-lg font-semibold mb-4">Contact Information</h3>
              <div className="space-y-4">
                <div className="flex items-center">
                  <Mail className="w-5 h-5 text-blue-600 mr-3" />
                  <div>
                    <p className="font-medium">Email Support</p>
                    <p className="text-gray-600">support@yourtalent.com</p>
                  </div>
                </div>
                <div className="flex items-center">
                  <Phone className="w-5 h-5 text-green-600 mr-3" />
                  <div>
                    <p className="font-medium">Phone Support</p>
                    <p className="text-gray-600">+1 (555) 123-HELP</p>
                  </div>
                </div>
                <div className="flex items-center">
                  <Clock className="w-5 h-5 text-orange-600 mr-3" />
                  <div>
                    <p className="font-medium">Business Hours</p>
                    <p className="text-gray-600">Mon-Fri 9AM-6PM EST</p>
                  </div>
                </div>
              </div>
            </Card>

            <Card className="p-6">
              <h3 className="text-lg font-semibold mb-4">Send us a Message</h3>
              <form className="space-y-4">
                <div>
                  <label className="block text-sm font-medium mb-1">Subject</label>
                  <Input
                    value={supportTicket.subject}
                    onChange={(e) => setSupportTicket({...supportTicket, subject: e.target.value})}
                    placeholder="What can we help you with?"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Category</label>
                  <select
                    value={supportTicket.category}
                    onChange={(e) => setSupportTicket({...supportTicket, category: e.target.value})}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md"
                  >
                    <option value="">Select a category</option>
                    <option value="technical">Technical Issue</option>
                    <option value="billing">Billing Question</option>
                    <option value="feature">Feature Request</option>
                    <option value="other">Other</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Message</label>
                  <Textarea
                    value={supportTicket.message}
                    onChange={(e) => setSupportTicket({...supportTicket, message: e.target.value})}
                    placeholder="Describe your issue or question..."
                    rows={4}
                  />
                </div>
                <Button className="w-full">
                  <Send className="w-4 h-4 mr-2" />
                  Send Message
                </Button>
              </form>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="docs" className="space-y-6">
          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                title: "Getting Started Guide",
                description: "Learn the basics of using YourTalent platform",
                icon: Star
              },
              {
                title: "Resume Builder Documentation",
                description: "Complete guide to creating professional resumes",
                icon: HelpCircle
              },
              {
                title: "AI Features Guide",
                description: "Understanding and using AI-powered tools",
                icon: Sparkles
              },
              {
                title: "Job Search Best Practices",
                description: "Tips for successful job searching",
                icon: Search
              },
              {
                title: "API Documentation",
                description: "For developers integrating with our platform",
                icon: Book
              },
              {
                title: "Troubleshooting Guide",
                description: "Solutions to common issues",
                icon: HelpCircle
              }
            ].map((doc, index) => {
              const Icon = doc.icon;
              return (
                <Card key={index} className="p-6 hover:shadow-lg transition-shadow cursor-pointer">
                  <Icon className="w-8 h-8 text-blue-600 mb-4" />
                  <h3 className="font-semibold mb-2">{doc.title}</h3>
                  <p className="text-gray-600 text-sm">{doc.description}</p>
                </Card>
              );
            })}
          </div>
        </TabsContent>
      </Tabs>

      <CallToAction
        title="Still Need Help?"
        description="Our support team is standing by to help you succeed with your career goals."
        primaryAction={{
          label: "Start Live Chat",
          onClick: () => console.log('Start chat')
        }}
        secondaryAction={{
          label: "Schedule Call",
          onClick: () => console.log('Schedule call')
        }}
      />
    </div>
  );
};

export default HelpSupport;
