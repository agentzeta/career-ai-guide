
import React, { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { 
  Building2, 
  Plus, 
  Users, 
  MapPin, 
  DollarSign,
  Clock,
  Briefcase,
  Star,
  Calendar
} from 'lucide-react';
import BreadcrumbNav from '@/components/common/BreadcrumbNav';
import CallToAction from '@/components/common/CallToAction';

const RecruiterPortal = () => {
  const [activeTab, setActiveTab] = useState('overview');
  const [jobForm, setJobForm] = useState({
    title: '',
    company: '',
    location: '',
    type: 'full-time',
    category: 'internship',
    description: '',
    requirements: '',
    skills: '',
    salary: '',
    experience: '',
    benefits: ''
  });

  const breadcrumbItems = [
    { label: 'Home', path: '/dashboard' },
    { label: 'Recruiter Portal', current: true }
  ];

  const tabs = [
    { id: 'overview', label: 'Overview' },
    { id: 'post-job', label: 'Post Job' },
    { id: 'my-jobs', label: 'My Jobs' },
    { id: 'candidates', label: 'Candidates' }
  ];

  const mockJobs = [
    {
      id: 1,
      title: 'Frontend Developer Intern',
      company: 'TechCorp',
      type: 'Internship',
      location: 'Remote',
      salary: 'Unpaid',
      applications: 24,
      status: 'Active',
      posted: '2 days ago'
    },
    {
      id: 2,
      title: 'Full Stack Developer',
      company: 'StartupXYZ',
      type: 'Full-time',
      location: 'San Francisco, CA',
      salary: '$80k - $120k',
      applications: 156,
      status: 'Active',
      posted: '1 week ago'
    }
  ];

  const handleInputChange = (field: string, value: string) => {
    setJobForm(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmitJob = () => {
    console.log('Submitting job:', jobForm);
    // Here you would submit to your backend
  };

  if (activeTab === 'post-job') {
    return (
      <div className="space-y-8">
        <BreadcrumbNav items={breadcrumbItems} showBackButton={false} />
        
        <div className="flex items-center space-x-4">
          {tabs.map((tab) => (
            <Button
              key={tab.id}
              variant={activeTab === tab.id ? "default" : "outline"}
              onClick={() => setActiveTab(tab.id)}
            >
              {tab.label}
            </Button>
          ))}
        </div>

        <Card className="p-8">
          <div className="space-y-6">
            <div className="text-center space-y-2">
              <h2 className="text-2xl font-bold text-gray-900">Post a New Job</h2>
              <p className="text-gray-600">Fill out the details to attract the best candidates</p>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <Label htmlFor="title">Job Title *</Label>
                <Input
                  id="title"
                  value={jobForm.title}
                  onChange={(e) => handleInputChange('title', e.target.value)}
                  placeholder="e.g., Frontend Developer Intern"
                />
              </div>
              
              <div>
                <Label htmlFor="company">Company Name *</Label>
                <Input
                  id="company"
                  value={jobForm.company}
                  onChange={(e) => handleInputChange('company', e.target.value)}
                  placeholder="e.g., TechCorp Inc."
                />
              </div>
              
              <div>
                <Label htmlFor="location">Location *</Label>
                <Input
                  id="location"
                  value={jobForm.location}
                  onChange={(e) => handleInputChange('location', e.target.value)}
                  placeholder="e.g., Remote, San Francisco, CA"
                />
              </div>
              
              <div>
                <Label htmlFor="type">Job Type *</Label>
                <select
                  id="type"
                  value={jobForm.type}
                  onChange={(e) => handleInputChange('type', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="full-time">Full-time</option>
                  <option value="part-time">Part-time</option>
                  <option value="contract">Contract</option>
                  <option value="internship">Internship</option>
                </select>
              </div>
              
              <div>
                <Label htmlFor="salary">Salary Range</Label>
                <Input
                  id="salary"
                  value={jobForm.salary}
                  onChange={(e) => handleInputChange('salary', e.target.value)}
                  placeholder="e.g., $80k - $120k, Unpaid"
                />
              </div>
              
              <div>
                <Label htmlFor="experience">Experience Level</Label>
                <select
                  id="experience"
                  value={jobForm.experience}
                  onChange={(e) => handleInputChange('experience', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="">Select Experience Level</option>
                  <option value="entry">Entry Level (0-1 years)</option>
                  <option value="junior">Junior (1-3 years)</option>
                  <option value="mid">Mid Level (3-5 years)</option>
                  <option value="senior">Senior (5+ years)</option>
                </select>
              </div>
            </div>

            <div>
              <Label htmlFor="description">Job Description *</Label>
              <Textarea
                id="description"
                value={jobForm.description}
                onChange={(e) => handleInputChange('description', e.target.value)}
                placeholder="Describe the role, responsibilities, and what makes this opportunity exciting..."
                rows={4}
              />
            </div>

            <div>
              <Label htmlFor="requirements">Requirements *</Label>
              <Textarea
                id="requirements"
                value={jobForm.requirements}
                onChange={(e) => handleInputChange('requirements', e.target.value)}
                placeholder="List the key requirements, qualifications, and skills needed..."
                rows={4}
              />
            </div>

            <div>
              <Label htmlFor="skills">Key Skills (comma-separated)</Label>
              <Input
                id="skills"
                value={jobForm.skills}
                onChange={(e) => handleInputChange('skills', e.target.value)}
                placeholder="e.g., React, Node.js, TypeScript, AWS"
              />
            </div>

            <div>
              <Label htmlFor="benefits">Benefits & Perks</Label>
              <Textarea
                id="benefits"
                value={jobForm.benefits}
                onChange={(e) => handleInputChange('benefits', e.target.value)}
                placeholder="Describe benefits, perks, company culture, and growth opportunities..."
                rows={3}
              />
            </div>

            <div className="flex gap-4">
              <Button onClick={handleSubmitJob} className="flex-1">
                <Plus className="w-4 h-4 mr-2" />
                Post Job
              </Button>
              <Button variant="outline" onClick={() => setActiveTab('overview')}>
                Cancel
              </Button>
            </div>
          </div>
        </Card>
      </div>
    );
  }

  if (activeTab === 'my-jobs') {
    return (
      <div className="space-y-8">
        <BreadcrumbNav items={breadcrumbItems} showBackButton={false} />
        
        <div className="flex items-center space-x-4">
          {tabs.map((tab) => (
            <Button
              key={tab.id}
              variant={activeTab === tab.id ? "default" : "outline"}
              onClick={() => setActiveTab(tab.id)}
            >
              {tab.label}
            </Button>
          ))}
        </div>

        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-bold text-gray-900">My Job Postings</h2>
            <Button onClick={() => setActiveTab('post-job')}>
              <Plus className="w-4 h-4 mr-2" />
              Post New Job
            </Button>
          </div>

          {mockJobs.map((job) => (
            <Card key={job.id} className="p-6">
              <div className="flex justify-between items-start">
                <div className="space-y-2">
                  <h3 className="text-xl font-semibold text-gray-900">{job.title}</h3>
                  <div className="flex items-center space-x-4 text-gray-600">
                    <div className="flex items-center">
                      <Building2 className="w-4 h-4 mr-1" />
                      {job.company}
                    </div>
                    <div className="flex items-center">
                      <MapPin className="w-4 h-4 mr-1" />
                      {job.location}
                    </div>
                    <div className="flex items-center">
                      <DollarSign className="w-4 h-4 mr-1" />
                      {job.salary}
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Badge variant="secondary">{job.type}</Badge>
                    <Badge variant={job.status === 'Active' ? 'default' : 'secondary'}>
                      {job.status}
                    </Badge>
                  </div>
                </div>
                <div className="text-right space-y-2">
                  <div className="flex items-center text-gray-600">
                    <Users className="w-4 h-4 mr-1" />
                    {job.applications} applications
                  </div>
                  <div className="flex items-center text-gray-500 text-sm">
                    <Calendar className="w-4 h-4 mr-1" />
                    {job.posted}
                  </div>
                  <div className="flex gap-2">
                    <Button size="sm" variant="outline">Edit</Button>
                    <Button size="sm">View Applications</Button>
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <BreadcrumbNav items={breadcrumbItems} showBackButton={false} />
      
      <div className="text-center space-y-4">
        <h1 className="text-4xl font-bold text-gray-900">Recruiter Portal</h1>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
          Connect with top talent and manage your hiring process efficiently
        </p>
      </div>

      <div className="flex items-center space-x-4">
        {tabs.map((tab) => (
          <Button
            key={tab.id}
            variant={activeTab === tab.id ? "default" : "outline"}
            onClick={() => setActiveTab(tab.id)}
          >
            {tab.label}
          </Button>
        ))}
      </div>

      {/* Dashboard Overview */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        <Card className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Active Jobs</p>
              <p className="text-2xl font-bold text-gray-900">12</p>
            </div>
            <Briefcase className="w-8 h-8 text-blue-600" />
          </div>
        </Card>
        
        <Card className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Total Applications</p>
              <p className="text-2xl font-bold text-gray-900">284</p>
            </div>
            <Users className="w-8 h-8 text-green-600" />
          </div>
        </Card>
        
        <Card className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Interviews Scheduled</p>
              <p className="text-2xl font-bold text-gray-900">18</p>
            </div>
            <Calendar className="w-8 h-8 text-purple-600" />
          </div>
        </Card>
        
        <Card className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Hires This Month</p>
              <p className="text-2xl font-bold text-gray-900">7</p>
            </div>
            <Star className="w-8 h-8 text-orange-600" />
          </div>
        </Card>
      </div>

      {/* Quick Actions */}
      <div className="grid md:grid-cols-3 gap-6">
        <Card className="p-6 hover:shadow-lg transition-shadow cursor-pointer" onClick={() => setActiveTab('post-job')}>
          <div className="text-center space-y-4">
            <div className="w-16 h-16 bg-blue-100 rounded-lg flex items-center justify-center mx-auto">
              <Plus className="w-8 h-8 text-blue-600" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900">Post New Job</h3>
            <p className="text-gray-600">Create a new job posting and start attracting candidates</p>
            <Button className="w-full">Get Started</Button>
          </div>
        </Card>

        <Card className="p-6 hover:shadow-lg transition-shadow cursor-pointer" onClick={() => setActiveTab('candidates')}>
          <div className="text-center space-y-4">
            <div className="w-16 h-16 bg-green-100 rounded-lg flex items-center justify-center mx-auto">
              <Users className="w-8 h-8 text-green-600" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900">Browse Candidates</h3>
            <p className="text-gray-600">Search and filter through our talent pool</p>
            <Button variant="outline" className="w-full">Explore Talent</Button>
          </div>
        </Card>

        <Card className="p-6 hover:shadow-lg transition-shadow cursor-pointer" onClick={() => setActiveTab('my-jobs')}>
          <div className="text-center space-y-4">
            <div className="w-16 h-16 bg-purple-100 rounded-lg flex items-center justify-center mx-auto">
              <Briefcase className="w-8 h-8 text-purple-600" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900">Manage Jobs</h3>
            <p className="text-gray-600">View and manage your active job postings</p>
            <Button variant="outline" className="w-full">View Jobs</Button>
          </div>
        </Card>
      </div>

      <CallToAction
        title="Ready to Find Your Next Great Hire?"
        description="Join thousands of companies using our platform to connect with top talent and streamline their hiring process."
        primaryAction={{
          label: "Post Your First Job",
          onClick: () => setActiveTab('post-job')
        }}
        secondaryAction={{
          label: "Learn More",
          onClick: () => console.log('Learn more')
        }}
      />
    </div>
  );
};

export default RecruiterPortal;
