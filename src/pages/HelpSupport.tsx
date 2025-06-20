
import React, { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import BreadcrumbNav from '@/components/common/BreadcrumbNav';
import CallToAction from '@/components/common/CallToAction';
import { 
  MessageSquare, 
  Mic, 
  Send, 
  Bot, 
  User, 
  Phone, 
  Mail, 
  Clock,
  Search,
  FileText,
  Video,
  MicOff
} from 'lucide-react';

const HelpSupport = () => {
  const [chatMessages, setChatMessages] = useState([
    { role: 'assistant', content: 'Hello! How can I help you today?' }
  ]);
  const [message, setMessage] = useState('');
  const [isVoiceMode, setIsVoiceMode] = useState(false);
  const [isRecording, setIsRecording] = useState(false);

  const breadcrumbItems = [
    { label: 'Home', path: '/dashboard' },
    { label: 'Help & Support', current: true }
  ];

  const faqItems = [
    {
      question: 'How do I create a resume?',
      answer: 'Navigate to Career Tools > Resume Builder and follow the step-by-step process.',
      category: 'Resume'
    },
    {
      question: 'How do I apply for internships?',
      answer: 'Go to the Internships page and fill out the comprehensive application form.',
      category: 'Internships'
    },
    {
      question: 'Can I practice interviews?',
      answer: 'Yes! Use the Interview Practice feature in Career Tools to practice with AI.',
      category: 'Interview'
    },
    {
      question: 'How do I track my applications?',
      answer: 'Use My Career Notebook to track all your applications and progress.',
      category: 'Applications'
    }
  ];

  const handleSendMessage = () => {
    if (!message.trim()) return;
    
    setChatMessages(prev => [...prev, { role: 'user', content: message }]);
    setMessage('');
    
    // Simulate AI response
    setTimeout(() => {
      setChatMessages(prev => [...prev, { 
        role: 'assistant', 
        content: 'Thank you for your question! I\'m here to help you with any issues or questions about using our platform.' 
      }]);
    }, 1000);
  };

  const toggleVoiceMode = () => {
    setIsVoiceMode(!isVoiceMode);
    if (!isVoiceMode) {
      // Initialize ElevenLabs voice conversation here
      console.log('Starting voice conversation...');
    }
  };

  const toggleRecording = () => {
    setIsRecording(!isRecording);
    if (!isRecording) {
      // Start recording
      console.log('Starting voice recording...');
    } else {
      // Stop recording and process
      console.log('Stopping voice recording...');
    }
  };

  return (
    <div className="space-y-6">
      <BreadcrumbNav items={breadcrumbItems} showBackButton={false} />
      
      <div className="text-center py-8">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">Help & Support</h1>
        <p className="text-xl text-gray-600 max-w-2xl mx-auto">
          Get help with our platform features, find answers to common questions, or chat with our AI assistant
        </p>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* AI Chat Section */}
        <div className="lg:col-span-2">
          <Card className="p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-semibold flex items-center">
                <Bot className="w-5 h-5 mr-2" />
                AI Assistant
              </h2>
              <div className="flex gap-2">
                <Button
                  variant={isVoiceMode ? "default" : "outline"}
                  size="sm"
                  onClick={toggleVoiceMode}
                >
                  {isVoiceMode ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
                  {isVoiceMode ? 'End Voice' : 'Voice Mode'}
                </Button>
              </div>
            </div>

            {/* Chat Messages */}
            <div className="bg-gray-50 rounded-lg p-4 h-96 overflow-y-auto mb-4">
              {chatMessages.map((msg, index) => (
                <div key={index} className={`flex mb-4 ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`flex items-start max-w-xs lg:max-w-md ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}>
                    <div className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center ${msg.role === 'user' ? 'bg-blue-500 ml-2' : 'bg-gray-400 mr-2'}`}>
                      {msg.role === 'user' ? <User className="w-4 h-4 text-white" /> : <Bot className="w-4 h-4 text-white" />}
                    </div>
                    <div className={`px-4 py-2 rounded-lg ${msg.role === 'user' ? 'bg-blue-500 text-white' : 'bg-white border'}`}>
                      {msg.content}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Voice Mode Interface */}
            {isVoiceMode ? (
              <div className="text-center py-8">
                <Button
                  size="lg"
                  onClick={toggleRecording}
                  className={`w-20 h-20 rounded-full ${isRecording ? 'bg-red-500 hover:bg-red-600' : 'bg-blue-500 hover:bg-blue-600'}`}
                >
                  <Mic className="w-8 h-8" />
                </Button>
                <p className="mt-4 text-gray-600">
                  {isRecording ? 'Recording... Click to stop' : 'Click to start speaking'}
                </p>
              </div>
            ) : (
              /* Text Chat Input */
              <div className="flex gap-2">
                <Input
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Type your question..."
                  onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                  className="flex-1"
                />
                <Button onClick={handleSendMessage}>
                  <Send className="w-4 h-4" />
                </Button>
              </div>
            )}
          </Card>
        </div>

        {/* Support Options */}
        <div className="space-y-6">
          <Card className="p-6">
            <h3 className="text-lg font-semibold mb-4">Contact Options</h3>
            <div className="space-y-4">
              <div className="flex items-center p-3 bg-blue-50 rounded-lg">
                <MessageSquare className="w-5 h-5 text-blue-600 mr-3" />
                <div>
                  <div className="font-medium">Live Chat</div>
                  <div className="text-sm text-gray-600">Available 24/7</div>
                </div>
              </div>
              <div className="flex items-center p-3 bg-green-50 rounded-lg">
                <Mail className="w-5 h-5 text-green-600 mr-3" />
                <div>
                  <div className="font-medium">Email Support</div>
                  <div className="text-sm text-gray-600">support@yourtalent.com</div>
                </div>
              </div>
              <div className="flex items-center p-3 bg-purple-50 rounded-lg">
                <Phone className="w-5 h-5 text-purple-600 mr-3" />
                <div>
                  <div className="font-medium">Phone Support</div>
                  <div className="text-sm text-gray-600">1-800-TALENT</div>
                </div>
              </div>
            </div>
          </Card>

          <Card className="p-6">
            <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
            <div className="space-y-2">
              <Button variant="outline" className="w-full justify-start">
                <FileText className="w-4 h-4 mr-2" />
                User Guide
              </Button>
              <Button variant="outline" className="w-full justify-start">
                <Video className="w-4 h-4 mr-2" />
                Video Tutorials
              </Button>
              <Button variant="outline" className="w-full justify-start">
                <Search className="w-4 h-4 mr-2" />
                Search FAQ
              </Button>
            </div>
          </Card>
        </div>
      </div>

      {/* FAQ Section */}
      <Card className="p-6">
        <h2 className="text-xl font-semibold mb-6">Frequently Asked Questions</h2>
        <div className="grid md:grid-cols-2 gap-6">
          {faqItems.map((faq, index) => (
            <div key={index} className="border-l-4 border-blue-500 pl-4">
              <div className="flex items-center mb-2">
                <h3 className="font-medium">{faq.question}</h3>
                <Badge variant="secondary" className="ml-2 text-xs">
                  {faq.category}
                </Badge>
              </div>
              <p className="text-gray-600 text-sm">{faq.answer}</p>
            </div>
          ))}
        </div>
      </Card>

      <CallToAction
        title="Still Need Help?"
        description="Our support team is here to help you succeed. Contact us directly for personalized assistance."
        primaryAction={{
          label: "Contact Support",
          onClick: () => console.log('Contact support')
        }}
        secondaryAction={{
          label: "Browse FAQ",
          onClick: () => console.log('Browse FAQ')
        }}
      />
    </div>
  );
};

export default HelpSupport;
