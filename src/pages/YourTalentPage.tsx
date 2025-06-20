
import React, { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import BreadcrumbNav from '@/components/common/BreadcrumbNav';
import CallToAction from '@/components/common/CallToAction';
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
  ExternalLink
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
    { label: 'Career Tools', path: '/resume-builder' },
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
    return `https://yourtalent.com/${username}`;
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(generatePublicLink());
    // Toast notification would go here
  };

  return (
    <div className="space-y-6">
      <BreadcrumbNav items={breadcrumbItems} />
      
      <div className="text-center py-8">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">Your Talent Page</h1>
        <p className="text-xl text-gray-600 max-w-2xl mx-auto">
          Create a professional showcase of your best work that you can share with employers
        </p>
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
                    file.selected ? 'border-blue-500 bg-blue-50' : 'border-gray-200 hover:border-gray-300'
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
                        {file.selected && <Badge variant="secondary">Selected</Badge>}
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

        {/* Preview */}
        <div className="space-y-6">
          <Card className="p-6">
            <h3 className="text-lg font-semibold mb-4">Public Link</h3>
            <div className="space-y-4">
              <div className="p-3 bg-gray-50 rounded-lg">
                <code className="text-sm text-blue-600">{generatePublicLink()}</code>
              </div>
              <div className="flex space-x-2">
                <Button onClick={copyToClipboard} className="flex-1">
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
              <img 
                src={userData.profileImage} 
                alt="Profile" 
                className="w-20 h-20 rounded-full mx-auto object-cover"
              />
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
        <h2 className="text-2xl font-semibold mb-6 text-center">How Recruiters Will See Your Page</h2>
        
        <div className="max-w-4xl mx-auto space-y-8">
          {/* Header */}
          <div className="text-center">
            <img 
              src={userData.profileImage} 
              alt="Profile" 
              className="w-32 h-32 rounded-full mx-auto object-cover mb-4"
            />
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
                <Badge key={index} variant="secondary">{skill}</Badge>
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
                      <Button size="sm">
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
