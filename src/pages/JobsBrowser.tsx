
import React, { useState } from 'react';
import AppLayout from '@/components/AppLayout';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { 
  Search, 
  MapPin, 
  Building2, 
  Clock, 
  DollarSign,
  Filter,
  Bookmark,
  ExternalLink,
  Users,
  Star,
  Gift
} from 'lucide-react';
import BreadcrumbNav from '@/components/common/BreadcrumbNav';
import PageTagline from '@/components/common/PageTagline';
import CallToAction from '@/components/common/CallToAction';

const JobsBrowser = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [locationFilter, setLocationFilter] = useState('');

  const breadcrumbItems = [
    { label: 'Home', path: '/' },
    { label: 'Browse Jobs & Apply', current: true }
  ];

  // Mock job data
  const jobs = [
    {
      id: 1,
      title: 'Senior Software Engineer',
      company: 'TechCorp',
      location: 'San Francisco, CA',
      type: 'Full-time',
      salary: '$120k - $180k',
      description: 'We are looking for a Senior Software Engineer to join our growing team...',
      skills: ['React', 'Node.js', 'TypeScript', 'AWS'],
      posted: '2 days ago'
    },
    {
      id: 2,
      title: 'Product Manager',
      company: 'StartupXYZ',
      location: 'Remote',
      type: 'Full-time',
      salary: '$100k - $140k',
      description: 'Join our product team to drive strategy and execution...',
      skills: ['Product Strategy', 'Analytics', 'Agile', 'Leadership'],
      posted: '1 week ago'
    },
    {
      id: 3,
      title: 'UX Designer',
      company: 'DesignStudio',
      location: 'New York, NY',
      type: 'Contract',
      salary: '$80k - $110k',
      description: 'Create beautiful and intuitive user experiences...',
      skills: ['Figma', 'User Research', 'Prototyping', 'Design Systems'],
      posted: '3 days ago'
    }
  ];

  const handleSearch = () => {
    console.log('Searching for:', searchQuery, 'in', locationFilter);
    // Implement search functionality
  };

  return (
    <AppLayout>
      <div className="space-y-8">
        <PageTagline />
        
        <BreadcrumbNav items={breadcrumbItems} showBackButton={false} />
        
        {/* Hero Section */}
        <div className="relative bg-gradient-to-r from-blue-600 to-purple-700 text-white rounded-2xl p-8 md:p-12">
          <div className="text-center space-y-6">
            <h1 className="text-4xl md:text-5xl font-bold">Find Your Dream Job</h1>
            <p className="text-xl md:text-2xl max-w-3xl mx-auto opacity-90">
              Discover thousands of opportunities from top companies worldwide
            </p>
            
            {/* Enhanced Search */}
            <div className="max-w-4xl mx-auto bg-white rounded-lg p-4 shadow-lg">
              <div className="grid md:grid-cols-3 gap-4">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                  <Input
                    placeholder="Job title, keywords, or company"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10 h-12 text-gray-900"
                  />
                </div>
                <div className="relative">
                  <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                  <Input
                    placeholder="Location"
                    value={locationFilter}
                    onChange={(e) => setLocationFilter(e.target.value)}
                    className="pl-10 h-12 text-gray-900"
                  />
                </div>
                <Button onClick={handleSearch} className="h-12 bg-blue-600 hover:bg-blue-700">
                  <Search className="w-4 h-4 mr-2" />
                  Search Jobs
                </Button>
              </div>
            </div>
          </div>
        </div>

        {/* Quick Filters */}
        <Card className="p-6">
          <div className="flex flex-wrap gap-2 items-center">
            <Button variant="outline" size="sm">
              <Filter className="w-4 h-4 mr-2" />
              All Filters
            </Button>
            <Badge variant="secondary" className="cursor-pointer hover:bg-gray-200">Remote</Badge>
            <Badge variant="secondary" className="cursor-pointer hover:bg-gray-200">Full-time</Badge>
            <Badge variant="secondary" className="cursor-pointer hover:bg-gray-200">$100k+</Badge>
            <Badge variant="secondary" className="cursor-pointer hover:bg-gray-200">Tech</Badge>
            <Badge variant="secondary" className="cursor-pointer hover:bg-gray-200">Entry Level</Badge>
            <Badge variant="secondary" className="cursor-pointer hover:bg-gray-200">Internships</Badge>
          </div>
        </Card>

        {/* Job Results */}
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-semibold text-gray-900">
              {jobs.length} Jobs Found
            </h2>
            <div className="flex items-center space-x-2">
              <span className="text-sm text-gray-600">Sort by:</span>
              <select className="px-3 py-1 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500">
                <option>Most Recent</option>
                <option>Salary: High to Low</option>
                <option>Salary: Low to High</option>
                <option>Relevance</option>
              </select>
            </div>
          </div>

          <div className="grid gap-6">
            {jobs.map((job) => (
              <Card key={job.id} className="p-6 hover:shadow-lg transition-shadow">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">{job.title}</h3>
                    <div className="flex items-center space-x-4 text-gray-600 mb-2">
                      <div className="flex items-center">
                        <Building2 className="w-4 h-4 mr-1" />
                        {job.company}
                      </div>
                      <div className="flex items-center">
                        <MapPin className="w-4 h-4 mr-1" />
                        {job.location}
                      </div>
                      <div className="flex items-center">
                        <Clock className="w-4 h-4 mr-1" />
                        {job.type}
                      </div>
                    </div>
                    <div className="flex items-center text-green-600 font-medium">
                      <DollarSign className="w-4 h-4 mr-1" />
                      {job.salary}
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Button variant="outline" size="sm">
                      <Bookmark className="w-4 h-4" />
                    </Button>
                    <span className="text-sm text-gray-500">{job.posted}</span>
                  </div>
                </div>
                
                <p className="text-gray-600 mb-4">{job.description}</p>
                
                <div className="flex flex-wrap gap-2 mb-4">
                  {job.skills.map((skill) => (
                    <Badge key={skill} variant="secondary">{skill}</Badge>
                  ))}
                </div>
                
                <div className="flex items-center justify-between">
                  <div className="flex space-x-2">
                    <Button size="sm" className="bg-blue-600 hover:bg-blue-700">
                      Apply Now
                    </Button>
                    <Button variant="outline" size="sm">
                      <ExternalLink className="w-4 h-4 mr-2" />
                      View Details
                    </Button>
                  </div>
                  <Button variant="link" className="text-blue-600">
                    Save for Later
                  </Button>
                </div>
              </Card>
            ))}
          </div>
        </div>

        {/* Referrals Section */}
        <Card className="p-8 bg-gradient-to-r from-green-50 to-blue-50">
          <div className="text-center space-y-6">
            <div className="flex justify-center">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center">
                <Gift className="w-8 h-8 text-green-600" />
              </div>
            </div>
            <div>
              <h3 className="text-2xl font-semibold text-gray-900 mb-2">Get Referred by Industry Professionals</h3>
              <p className="text-gray-600 max-w-2xl mx-auto">
                Increase your chances of landing your dream job with referrals from experienced professionals in your field.
              </p>
            </div>
            
            <div className="grid md:grid-cols-3 gap-6 mt-8">
              <div className="text-center">
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mx-auto mb-3">
                  <Users className="w-6 h-6 text-blue-600" />
                </div>
                <h4 className="font-semibold mb-2">Connect with Referrers</h4>
                <p className="text-sm text-gray-600">Browse our network of industry professionals willing to refer candidates</p>
              </div>
              
              <div className="text-center">
                <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mx-auto mb-3">
                  <Star className="w-6 h-6 text-purple-600" />
                </div>
                <h4 className="font-semibold mb-2">Get Premium Referrals</h4>
                <p className="text-sm text-gray-600">Access exclusive referral opportunities from senior professionals</p>
              </div>
              
              <div className="text-center">
                <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center mx-auto mb-3">
                  <Gift className="w-6 h-6 text-orange-600" />
                </div>
                <h4 className="font-semibold mb-2">Earn Rewards</h4>
                <p className="text-sm text-gray-600">Refer others and earn rewards when they successfully land jobs</p>
              </div>
            </div>
            
            <div className="flex justify-center space-x-4">
              <Button className="bg-green-600 hover:bg-green-700">
                Find a Referrer
              </Button>
              <Button variant="outline">
                Become a Referrer
              </Button>
            </div>
          </div>
        </Card>

        {/* Call to Action */}
        <CallToAction
          title="Ready to Take the Next Step?"
          description="Enhance your skills and improve your chances of landing your dream job with our comprehensive career tools."
          primaryAction={{
            label: "Improve Your Skills",
            onClick: () => console.log('Improve skills')
          }}
          secondaryAction={{
            label: "Build Your Resume",
            onClick: () => console.log('Build resume')
          }}
        />
      </div>
    </AppLayout>
  );
};

export default JobsBrowser;
