
import React, { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import BreadcrumbNav from '@/components/common/BreadcrumbNav';
import CallToAction from '@/components/common/CallToAction';
import YourTalentLogo from '@/components/common/YourTalentLogo';
import { 
  FileText, 
  Video, 
  Briefcase, 
  Download, 
  Share2, 
  Eye, 
  Calendar,
  Mail,
  Phone,
  MapPin,
  ExternalLink,
  Crown,
  Sparkles,
  Link as LinkIcon
} from 'lucide-react';

const YourTalentPage = () => {
  const [selectedFiles, setSelectedFiles] = useState({
    resume: null,
    coverLetter: null,
    portfolio: null,
    videoIntro: null
  });

  const breadcrumbItems = [
    { label: 'Home', path: '/dashboard' },
    { label: 'Career Tools', path: '/career-tools' },
    { label: 'Your Talent Page', current: true }
  ];

  // Mock user data - in real app this would come from user profile
  const userData = {
    name: 'John Doe',
    title: 'Full Stack Developer',
    email: 'john.doe@email.com',
    phone: '+1 (555) 123-4567',
    location: 'San Francisco, CA',
    profileImage: '/api/placeholder/150/150',
    bio: 'Passionate full-stack developer with 3+ years of experience building scalable web applications. Skilled in React, Node.js, and cloud technologies.',
    skills: ['React', 'Node.js', 'Python', 'AWS', 'MongoDB', 'TypeScript']
  };

  const availableFiles = [
    {
      type: 'resume',
      name: 'Software_Developer_Resume.pdf',
      icon: FileText,
      color: 'bg-blue-100 text-blue-600',
      selected: true
    },
    {
      type: 'coverLetter',
      name: 'Cover_Letter_Template.pdf',
      icon: FileText,
      color: 'bg-green-100 text-green-600',
      selected: true
    },
    {
      type: 'portfolio',
      name: 'Project_Showcase_Portfolio.pdf',
      icon: Briefcase,
      color: 'bg-purple-100 text-purple-600',
      selected: false
    },
    {
      type: 'videoIntro',
      name: 'Video_Introduction.mp4',
      icon: Video,
      color: 'bg-red-100 text-red-600',
      selected: true
    }
  ];

  const generatePublicLink = () => {
    const username = userData.name.toLowerCase().replace(' ', '');
    return `https://yourtalent.com/showcase/${username}`;
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(generatePublicLink());
    // Toast notification would go here
  };

  return (
    <div className="space-y-8">
      <BreadcrumbNav items={breadcrumbItems} />
      
      {/* Beautiful Header */}
      <div className="relative overflow-hidden bg-gradient-to-br from-slate-50 via-white to-purple-50/40 rounded-2xl p-8 shadow-xl border border-slate-100/50">
        <div className="absolute inset-0 bg-gradient-to-r from-purple-50/20 via-blue-50/20 to-cyan-50/20"></div>
        
        <div className="relative text-center space-y-6">
          <div className="flex justify-center items-center mb-4">
            <div className="relative p-3 bg-gradient-to-r from-purple-600 to-blue-700 rounded-xl shadow-lg">
              <Crown className="text-white text-3xl" />
              <div className="absolute -top-1 -right-1 w-3 h-3 bg-gradient-to-r from-purple-400 to-blue-400 rounded-full animate-pulse"></div>
            </div>
          </div>
          
          <div className="flex justify-center items-center space-x-3 mb-4">
            <YourTalentLogo variant="icon" size="lg" linkTo="" />
            <h1 className="text-4xl font-bold bg-gradient-to-r from-slate-800 via-purple-700 to-blue-800 bg-clip-text text-transparent leading-tight tracking-tight">
              Your Talent Page
            </h1>
          </div>
          
          <p className="text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed">
            Create a professional showcase of your best work with a <span className="bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent font-semibold">custom public link</span>
          </p>

          <div className="flex justify-center space-x-4">
            <div className="bg-gradient-to-r from-purple-100 to-blue-100 px-4 py-2 rounded-full border border-purple-200">
              <span className="text-sm font-medium text-purple-700 flex items-center">
                <Sparkles className="w-4 h-4 mr-2" />
                AI-Powered
              </span>
            </div>
            <div className="bg-gradient-to-r from-green-100 to-cyan-100 px-4 py-2 rounded-full border border-green-200">
              <span className="text-sm font-medium text-green-700 flex items-center">
                <LinkIcon className="w-4 h-4 mr-2" />
                Public Profile
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* File Selection */}
        <div className="lg:col-span-2">
          <Card className="p-6">
            <h2 className="text-xl font-semibold mb-4">Select Files to Include</h2>
            <div className="space-y-4">
              {availableFiles.map((file) => {
                const Icon = file.icon;
                return (
                  <div key={file.type} className={`p-4 border-2 rounded-lg cursor-pointer transition-all ${
                    file.selected ? 'border-purple-500 bg-purple-50' : 'border-gray-200 hover:border-gray-300'
                  }`}>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-3">
                        <div className={`p-2 rounded-lg ${file.color}`}>
                          <Icon className="w-5 h-5" />
                        </div>
                        <div>
                          <h4 className="font-medium">{file.name}</h4>
                          <p className="text-sm text-gray-600 capitalize">{file.type.replace(/([A-Z])/g, ' $1')}</p>
                        </div>
                      </div>
                      <div className="flex items-center space-x-2">
                        {file.selected && <Badge variant="secondary" className="bg-purple-100 text-purple-700">Selected</Badge>}
                        <Button variant="outline" size="sm">
                          <Download className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </Card>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          <Card className="p-6">
            <h3 className="text-lg font-semibold mb-4 flex items-center">
              <LinkIcon className="w-5 h-5 mr-2 text-purple-600" />
              Public Link
            </h3>
            <div className="space-y-4">
              <div className="p-3 bg-gray-50 rounded-lg border">
                <code className="text-sm text-purple-600 break-all">{generatePublicLink()}</code>
              </div>
              <div className="flex space-x-2">
                <Button onClick={copyToClipboard} className="flex-1 bg-gradient-to-r from-purple-600 to-blue-600">
                  <Share2 className="w-4 h-4 mr-2" />
                  Copy Link
                </Button>
                <Button variant="outline">
                  <Eye className="w-4 h-4 mr-2" />
                  Preview
                </Button>
              </div>
            </div>
          </Card>

          <Card className="p-6">
            <h3 className="text-lg font-semibold mb-4">Profile Preview</h3>
            <div className="text-center space-y-4">
              <div className="w-20 h-20 bg-gradient-to-r from-purple-400 to-blue-500 rounded-full mx-auto flex items-center justify-center">
                <span className="text-white font-bold text-xl">{userData.name.split(' ').map(n => n[0]).join('')}</span>
              </div>
              <div>
                <h4 className="font-semibold">{userData.name}</h4>
                <p className="text-gray-600">{userData.title}</p>
              </div>
              <div className="text-sm text-gray-500 space-y-1">
                <div className="flex items-center justify-center">
                  <Mail className="w-3 h-3 mr-1" />
                  {userData.email}
                </div>
                <div className="flex items-center justify-center">
                  <MapPin className="w-3 h-3 mr-1" />
                  {userData.location}
                </div>
              </div>
            </div>
          </Card>
        </div>
      </div>

      {/* Public Page Preview */}
      <Card className="p-8">
        <h2 className="text-2xl font-semibold mb-6 text-center flex items-center justify-center">
          <Eye className="w-6 h-6 mr-2 text-purple-600" />
          How Recruiters Will See Your Page
        </h2>
        
        <div className="max-w-4xl mx-auto space-y-8">
          {/* Header */}
          <div className="text-center bg-gradient-to-r from-purple-50 to-blue-50 p-8 rounded-lg">
            <div className="w-32 h-32 bg-gradient-to-r from-purple-400 to-blue-500 rounded-full mx-auto flex items-center justify-center mb-4">
              <span className="text-white font-bold text-3xl">{userData.name.split(' ').map(n => n[0]).join('')}</span>
            </div>
            <h1 className="text-3xl font-bold text-gray-900">{userData.name}</h1>
            <p className="text-xl text-gray-600 mb-4">{userData.title}</p>
            <p className="text-gray-700 max-w-2xl mx-auto">{userData.bio}</p>
          </div>

          {/* Contact Info */}
          <div className="flex justify-center space-x-8 text-sm text-gray-600">
            <div className="flex items-center">
              <Mail className="w-4 h-4 mr-2" />
              {userData.email}
            </div>
            <div className="flex items-center">
              <Phone className="w-4 h-4 mr-2" />
              {userData.phone}
            </div>
            <div className="flex items-center">
              <MapPin className="w-4 h-4 mr-2" />
              {userData.location}
            </div>
          </div>

          {/* Skills */}
          <div className="text-center">
            <h3 className="text-lg font-semibold mb-3">Skills</h3>
            <div className="flex flex-wrap justify-center gap-2">
              {userData.skills.map((skill, index) => (
                <Badge key={index} variant="secondary" className="bg-purple-100 text-purple-700">{skill}</Badge>
              ))}
            </div>
          </div>

          {/* Files */}
          <div className="grid md:grid-cols-2 gap-4">
            {availableFiles.filter(file => file.selected).map((file) => {
              const Icon = file.icon;
              return (
                <Card key={file.type} className="p-4 hover:shadow-lg transition-shadow">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div className={`p-2 rounded-lg ${file.color}`}>
                        <Icon className="w-5 h-5" />
                      </div>
                      <div>
                        <h4 className="font-medium">{file.name}</h4>
                        <p className="text-sm text-gray-600 capitalize">
                          {file.type.replace(/([A-Z])/g, ' $1')}
                        </p>
                      </div>
                    </div>
                    <div className="flex space-x-2">
                      <Button size="sm" variant="outline">
                        <Eye className="w-4 h-4 mr-1" />
                        View
                      </Button>
                      <Button size="sm" className="bg-gradient-to-r from-purple-600 to-blue-600">
                        <Download className="w-4 h-4 mr-1" />
                        Download
                      </Button>
                    </div>
                  </div>
                </Card>
              );
            })}
          </div>
        </div>
      </Card>

      <CallToAction
        title="Share Your Talent with the World"
        description="Your professional showcase is ready! Share your unique link with employers and watch opportunities come to you."
        primaryAction={{
          label: "Copy Public Link",
          onClick: copyToClipboard
        }}
        secondaryAction={{
          label: "Preview Page",
          onClick: () => window.open(generatePublicLink(), '_blank')
        }}
      />
    </div>
  );
};

export default YourTalentPage;
