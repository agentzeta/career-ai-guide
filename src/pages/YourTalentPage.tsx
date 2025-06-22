
import React from 'react';
import AppLayout from '@/components/AppLayout';
import BreadcrumbNav from '@/components/common/BreadcrumbNav';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  User, 
  MapPin, 
  Mail, 
  Phone, 
  Linkedin, 
  Github, 
  Globe,
  Download,
  Share2,
  Star,
  Briefcase
} from 'lucide-react';

const YourTalentPage: React.FC = () => {
  const breadcrumbItems = [
    { label: 'Home', path: '/' },
    { label: 'Career Tools', path: '/career-tools' },
    { label: 'Your Talent Page', current: true }
  ];

  // Mock user data - in real app this would come from user profile
  const userProfile = {
    name: 'John Doe',
    title: 'Full Stack Developer',
    location: 'San Francisco, CA',
    email: 'john.doe@example.com',
    phone: '+1 (555) 123-4567',
    linkedin: 'linkedin.com/in/johndoe',
    github: 'github.com/johndoe',
    website: 'johndoe.dev',
    bio: 'Passionate full-stack developer with 3+ years of experience building scalable web applications. Specializing in React, Node.js, and cloud technologies.',
    skills: ['React', 'Node.js', 'TypeScript', 'Python', 'AWS', 'Docker'],
    experience: [
      {
        company: 'Tech Corp',
        role: 'Senior Developer',
        duration: '2022 - Present',
        description: 'Leading development of enterprise applications serving 100K+ users'
      },
      {
        company: 'StartupXYZ',
        role: 'Full Stack Developer',
        duration: '2021 - 2022',
        description: 'Built core features for fintech platform from ground up'
      }
    ],
    projects: [
      {
        name: 'E-commerce Platform',
        description: 'Full-featured e-commerce solution with payment integration',
        tech: ['React', 'Node.js', 'MongoDB'],
        link: 'github.com/johndoe/ecommerce'
      }
    ]
  };

  return (
    <AppLayout>
      <div className="space-y-6">
        <BreadcrumbNav items={breadcrumbItems} />
        
        {/* Header */}
        <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg p-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold mb-2">Your Talent Page</h1>
              <p className="text-blue-100">Your professional profile showcase</p>
            </div>
            <div className="flex space-x-3">
              <Button variant="secondary">
                <Share2 className="w-4 h-4 mr-2" />
                Share Profile
              </Button>
              <Button variant="secondary">
                <Download className="w-4 h-4 mr-2" />
                Download CV
              </Button>
            </div>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Left Column - Profile Info */}
          <div className="lg:col-span-1 space-y-6">
            {/* Profile Card */}
            <Card className="p-6">
              <div className="text-center mb-6">
                <div className="w-24 h-24 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-4">
                  <User className="w-12 h-12 text-white" />
                </div>
                <h2 className="text-2xl font-bold text-gray-900">{userProfile.name}</h2>
                <p className="text-gray-600 mb-4">{userProfile.title}</p>
                <div className="flex items-center justify-center text-gray-500 mb-4">
                  <MapPin className="w-4 h-4 mr-1" />
                  {userProfile.location}
                </div>
              </div>

              {/* Contact Info */}
              <div className="space-y-3">
                <div className="flex items-center text-gray-600">
                  <Mail className="w-4 h-4 mr-3" />
                  <span className="text-sm">{userProfile.email}</span>
                </div>
                <div className="flex items-center text-gray-600">
                  <Phone className="w-4 h-4 mr-3" />
                  <span className="text-sm">{userProfile.phone}</span>
                </div>
                <div className="flex items-center text-gray-600">
                  <Linkedin className="w-4 h-4 mr-3" />
                  <span className="text-sm">{userProfile.linkedin}</span>
                </div>
                <div className="flex items-center text-gray-600">
                  <Github className="w-4 h-4 mr-3" />
                  <span className="text-sm">{userProfile.github}</span>
                </div>
                <div className="flex items-center text-gray-600">
                  <Globe className="w-4 h-4 mr-3" />
                  <span className="text-sm">{userProfile.website}</span>
                </div>
              </div>
            </Card>

            {/* Skills */}
            <Card className="p-6">
              <h3 className="text-lg font-semibold mb-4">Skills</h3>
              <div className="flex flex-wrap gap-2">
                {userProfile.skills.map((skill, index) => (
                  <Badge key={index} variant="secondary">{skill}</Badge>
                ))}
              </div>
            </Card>
          </div>

          {/* Right Column - Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* About */}
            <Card className="p-6">
              <h3 className="text-lg font-semibold mb-4">About</h3>
              <p className="text-gray-600 leading-relaxed">{userProfile.bio}</p>
            </Card>

            {/* Experience */}
            <Card className="p-6">
              <h3 className="text-lg font-semibold mb-4">Experience</h3>
              <div className="space-y-4">
                {userProfile.experience.map((exp, index) => (
                  <div key={index} className="border-l-2 border-blue-200 pl-4">
                    <div className="flex items-center mb-2">
                      <Briefcase className="w-4 h-4 text-blue-600 mr-2" />
                      <h4 className="font-medium">{exp.role}</h4>
                    </div>
                    <div className="text-sm text-gray-600 mb-2">
                      {exp.company} • {exp.duration}
                    </div>
                    <p className="text-gray-600 text-sm">{exp.description}</p>
                  </div>
                ))}
              </div>
            </Card>

            {/* Projects */}
            <Card className="p-6">
              <h3 className="text-lg font-semibold mb-4">Featured Projects</h3>
              <div className="space-y-4">
                {userProfile.projects.map((project, index) => (
                  <div key={index} className="border border-gray-200 rounded-lg p-4">
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="font-medium">{project.name}</h4>
                      <Button variant="ghost" size="sm">
                        <Star className="w-4 h-4" />
                      </Button>
                    </div>
                    <p className="text-gray-600 text-sm mb-3">{project.description}</p>
                    <div className="flex items-center justify-between">
                      <div className="flex flex-wrap gap-1">
                        {project.tech.map((tech, techIndex) => (
                          <Badge key={techIndex} variant="outline" className="text-xs">
                            {tech}
                          </Badge>
                        ))}
                      </div>
                      <Button variant="link" size="sm">View Project</Button>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </div>
        </div>
      </div>
    </AppLayout>
  );
};

export default YourTalentPage;
