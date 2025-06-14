
import React, { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  Mail, 
  Sparkles, 
  Copy, 
  Send, 
  RefreshCw, 
  Edit3,
  Building2,
  User,
  Briefcase,
  MessageSquare
} from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

interface EmailData {
  type: 'application' | 'cold_outreach' | 'follow_up' | 'networking';
  recipientName: string;
  recipientTitle: string;
  companyName: string;
  jobTitle?: string;
  tone: 'professional' | 'friendly' | 'direct' | 'enthusiastic';
  purpose: string;
  additionalContext: string;
  subject: string;
  body: string;
}

const EmailGenerator: React.FC = () => {
  const [step, setStep] = useState<'setup' | 'generate' | 'edit'>('setup');
  const [isGenerating, setIsGenerating] = useState(false);
  const [emailData, setEmailData] = useState<EmailData>({
    type: 'application',
    recipientName: '',
    recipientTitle: '',
    companyName: '',
    jobTitle: '',
    tone: 'professional',
    purpose: '',
    additionalContext: '',
    subject: '',
    body: ''
  });

  const { toast } = useToast();

  const emailTypes = [
    {
      id: 'application' as const,
      title: 'Job Application',
      description: 'Apply for a specific job opening',
      icon: Briefcase
    },
    {
      id: 'cold_outreach' as const,
      title: 'Cold Outreach',
      description: 'Reach out to companies without specific openings',
      icon: Mail
    },
    {
      id: 'follow_up' as const,
      title: 'Follow Up',
      description: 'Follow up on previous applications or conversations',
      icon: MessageSquare
    },
    {
      id: 'networking' as const,
      title: 'Networking',
      description: 'Connect with industry professionals',
      icon: User
    }
  ];

  const tones = [
    { id: 'professional' as const, label: 'Professional', description: 'Formal and business-like' },
    { id: 'friendly' as const, label: 'Friendly', description: 'Warm and approachable' },
    { id: 'direct' as const, label: 'Direct', description: 'Straight to the point' },
    { id: 'enthusiastic' as const, label: 'Enthusiastic', description: 'Energetic and passionate' }
  ];

  const generateEmail = async () => {
    setIsGenerating(true);
    
    // Simulate AI generation
    setTimeout(() => {
      let subject = '';
      let body = '';

      switch (emailData.type) {
        case 'application':
          subject = `Application for ${emailData.jobTitle} Position at ${emailData.companyName}`;
          body = `Dear ${emailData.recipientName || 'Hiring Manager'},

I am writing to express my strong interest in the ${emailData.jobTitle} position at ${emailData.companyName}. Having researched your company's innovative approach and commitment to excellence, I am excited about the opportunity to contribute to your team.

${emailData.purpose}

My background includes relevant experience that aligns well with the requirements of this role. I am particularly drawn to ${emailData.companyName} because of your reputation for fostering growth and innovation in the industry.

${emailData.additionalContext}

I would welcome the opportunity to discuss how my skills and enthusiasm can contribute to ${emailData.companyName}'s continued success. I have attached my resume for your review and look forward to hearing from you.

Thank you for considering my application.

Best regards,
[Your Name]`;
          break;

        case 'cold_outreach':
          subject = `Exploring Opportunities at ${emailData.companyName}`;
          body = `Dear ${emailData.recipientName},

I hope this email finds you well. I'm reaching out because I'm genuinely impressed by ${emailData.companyName}'s work and would love to explore potential opportunities to contribute to your team.

${emailData.purpose}

I believe my background and skills could bring value to ${emailData.companyName}, particularly in areas where you might be looking to grow your team. I'd appreciate the opportunity to learn more about your current priorities and discuss how I might be able to help.

${emailData.additionalContext}

Would you be open to a brief conversation? I'm happy to work around your schedule.

Thank you for your time and consideration.

Best regards,
[Your Name]`;
          break;

        case 'follow_up':
          subject = `Following up on our conversation about ${emailData.jobTitle || 'opportunities'} at ${emailData.companyName}`;
          body = `Dear ${emailData.recipientName},

I hope you're doing well. I wanted to follow up on our previous conversation about ${emailData.purpose}.

${emailData.additionalContext}

I remain very interested in the opportunity to join ${emailData.companyName} and contribute to your team's success. If there are any additional materials or information you need from me, please let me know.

I'd be happy to answer any questions or provide clarification on any aspect of my background.

Thank you again for your time and consideration.

Best regards,
[Your Name]`;
          break;

        case 'networking':
          subject = `Connecting with a fellow professional at ${emailData.companyName}`;
          body = `Dear ${emailData.recipientName},

I hope this message finds you well. I came across your profile and was impressed by your work at ${emailData.companyName}. ${emailData.purpose}

I'd love to connect and learn more about your experience in the industry. As someone who is passionate about professional growth and networking, I believe we could have a valuable conversation.

${emailData.additionalContext}

Would you be open to a brief coffee chat or virtual meeting? I'm happy to work around your schedule.

Thank you for considering my request to connect.

Best regards,
[Your Name]`;
          break;
      }

      setEmailData(prev => ({ ...prev, subject, body }));
      setStep('edit');
      setIsGenerating(false);
    }, 2000);
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    toast({
      title: "Copied!",
      description: "Email content copied to clipboard"
    });
  };

  if (step === 'setup') {
    return (
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-8">
          <div className="flex items-center justify-center mb-4">
            <Sparkles className="w-12 h-12 text-blue-600 mr-3" />
            <h2 className="text-3xl font-light text-gray-900">AI Email Generator</h2>
          </div>
          <p className="text-lg text-gray-600">Create professional emails for job applications, networking, and outreach</p>
        </div>

        <Card className="p-8">
          <div className="space-y-8">
            {/* Email Type Selection */}
            <div>
              <h3 className="text-lg font-medium text-gray-900 mb-4">What type of email do you want to send?</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {emailTypes.map((type) => (
                  <Card
                    key={type.id}
                    className={`p-4 cursor-pointer transition-all ${
                      emailData.type === type.id 
                        ? 'border-blue-500 bg-blue-50' 
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                    onClick={() => setEmailData(prev => ({ ...prev, type: type.id }))}
                  >
                    <div className="flex items-center">
                      <type.icon className={`w-6 h-6 mr-3 ${emailData.type === type.id ? 'text-blue-600' : 'text-gray-400'}`} />
                      <div>
                        <h4 className="font-medium text-gray-900">{type.title}</h4>
                        <p className="text-sm text-gray-600">{type.description}</p>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            </div>

            {/* Recipient Information */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Recipient Name</label>
                <input
                  type="text"
                  className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="e.g., Sarah Johnson"
                  value={emailData.recipientName}
                  onChange={(e) => setEmailData(prev => ({ ...prev, recipientName: e.target.value }))}
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Recipient Title</label>
                <input
                  type="text"
                  className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="e.g., Hiring Manager"
                  value={emailData.recipientTitle}
                  onChange={(e) => setEmailData(prev => ({ ...prev, recipientTitle: e.target.value }))}
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Company Name</label>
                <input
                  type="text"
                  className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="e.g., TechCorp Inc."
                  value={emailData.companyName}
                  onChange={(e) => setEmailData(prev => ({ ...prev, companyName: e.target.value }))}
                />
              </div>
              
              {(emailData.type === 'application' || emailData.type === 'follow_up') && (
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Job Title</label>
                  <input
                    type="text"
                    className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="e.g., Senior Software Engineer"
                    value={emailData.jobTitle}
                    onChange={(e) => setEmailData(prev => ({ ...prev, jobTitle: e.target.value }))}
                  />
                </div>
              )}
            </div>

            {/* Purpose */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Purpose/Goal</label>
              <textarea
                className="w-full h-24 border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Briefly describe what you want to achieve with this email..."
                value={emailData.purpose}
                onChange={(e) => setEmailData(prev => ({ ...prev, purpose: e.target.value }))}
              />
            </div>

            {/* Additional Context */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Additional Context</label>
              <textarea
                className="w-full h-24 border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Any additional information you'd like to include..."
                value={emailData.additionalContext}
                onChange={(e) => setEmailData(prev => ({ ...prev, additionalContext: e.target.value }))}
              />
            </div>

            {/* Tone Selection */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Email Tone</label>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                {tones.map((tone) => (
                  <Button
                    key={tone.id}
                    variant={emailData.tone === tone.id ? 'default' : 'outline'}
                    onClick={() => setEmailData(prev => ({ ...prev, tone: tone.id }))}
                    className="h-auto p-3 flex flex-col items-center"
                  >
                    <span className="font-medium">{tone.label}</span>
                    <span className="text-xs text-gray-500 mt-1">{tone.description}</span>
                  </Button>
                ))}
              </div>
            </div>

            <div className="pt-6 border-t border-gray-200">
              <Button
                onClick={generateEmail}
                disabled={!emailData.companyName || !emailData.purpose || isGenerating}
                className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3"
              >
                {isGenerating ? (
                  <>
                    <RefreshCw className="w-4 h-4 mr-2 animate-spin" />
                    Generating Your Email...
                  </>
                ) : (
                  <>
                    <Sparkles className="w-4 h-4 mr-2" />
                    Generate AI Email
                  </>
                )}
              </Button>
            </div>
          </div>
        </Card>
      </div>
    );
  }

  if (step === 'edit') {
    return (
      <div className="max-w-6xl mx-auto">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-light text-gray-900">Edit Your Email</h2>
          <div className="flex gap-3">
            <Button variant="outline" onClick={() => setStep('setup')}>
              <Edit3 className="w-4 h-4 mr-2" />
              Edit Details
            </Button>
            <Button variant="outline" onClick={() => copyToClipboard(`${emailData.subject}\n\n${emailData.body}`)}>
              <Copy className="w-4 h-4 mr-2" />
              Copy All
            </Button>
            <Button className="bg-blue-600 hover:bg-blue-700 text-white">
              <Send className="w-4 h-4 mr-2" />
              Open in Email Client
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Editor */}
          <div className="space-y-6">
            <Card className="p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-medium text-gray-900">Subject Line</h3>
                <Button variant="ghost" size="sm" onClick={() => copyToClipboard(emailData.subject)}>
                  <Copy className="w-4 h-4" />
                </Button>
              </div>
              <input
                className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                value={emailData.subject}
                onChange={(e) => setEmailData(prev => ({ ...prev, subject: e.target.value }))}
              />
            </Card>

            <Card className="p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-medium text-gray-900">Email Body</h3>
                <Button variant="ghost" size="sm" onClick={() => copyToClipboard(emailData.body)}>
                  <Copy className="w-4 h-4" />
                </Button>
              </div>
              <textarea
                className="w-full h-96 border border-gray-300 rounded-lg p-4 focus:ring-2 focus:ring-blue-500 focus:border-transparent font-mono text-sm"
                value={emailData.body}
                onChange={(e) => setEmailData(prev => ({ ...prev, body: e.target.value }))}
              />
            </Card>
          </div>

          {/* Preview */}
          <div>
            <Card className="p-8 bg-white shadow-lg">
              <div className="border-b border-gray-200 pb-4 mb-6">
                <div className="text-sm text-gray-600 mb-2">
                  <span className="font-medium">To:</span> {emailData.recipientName} &lt;{emailData.recipientTitle}@{emailData.companyName.toLowerCase().replace(/\s+/g, '')}.com&gt;
                </div>
                <div className="text-sm text-gray-600 mb-2">
                  <span className="font-medium">From:</span> Your Name &lt;your.email@example.com&gt;
                </div>
                <div className="font-medium text-gray-900">
                  <span className="text-gray-600">Subject:</span> {emailData.subject}
                </div>
              </div>
              
              <div className="whitespace-pre-line text-gray-800 leading-relaxed">
                {emailData.body}
              </div>
            </Card>
          </div>
        </div>
      </div>
    );
  }

  return null;
};

export default EmailGenerator;
