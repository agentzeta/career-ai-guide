
import React, { useState } from 'react';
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
  ExternalLink 
} from 'lucide-react';
import BreadcrumbNav from '@/components/common/BreadcrumbNav';
import PageTagline from '@/components/common/PageTagline';

const JobsBrowser = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [locationFilter, setLocationFilter] = useState('');
  const [selectedFilters, setSelectedFilters] = useState<string[]>([]);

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
    <div className="space-y-8">
      <PageTagline />
      
      <BreadcrumbNav items={breadcrumbItems} showBackButton={false} />
      
      <div className="text-center space-y-4">
        <h1 className="text-4xl font-bold text-gray-900">Browse Jobs & Apply</h1>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
          Find your next career opportunity from thousands of job listings
        </p>
      </div>

      {/* Search Section */}
      <Card className="p-6 bg-gradient-to-r from-blue-50 to-indigo-50 border-blue-100">
        <div className="space-y-4">
          <div className="grid md:grid-cols-3 gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <Input
                placeholder="Job title, keywords, or company"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
            <div className="relative">
              <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <Input
                placeholder="Location"
                value={locationFilter}
                onChange={(e) => setLocationFilter(e.target.value)}
                className="pl-10"
              />
            </div>
            <Button onClick={handleSearch} className="bg-blue-600 hover:bg-blue-700">
              <Search className="w-4 h-4 mr-2" />
              Search Jobs
            </Button>
          </div>
          
          <div className="flex flex-wrap gap-2">
            <Button variant="outline" size="sm">
              <Filter className="w-4 h-4 mr-2" />
              All Filters
            </Button>
            <Badge variant="secondary">Remote</Badge>
            <Badge variant="secondary">Full-time</Badge>
            <Badge variant="secondary">$100k+</Badge>
            <Badge variant="secondary">Tech</Badge>
          </div>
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

      {/* Call to Action */}
      <Card className="p-8 bg-gradient-to-r from-green-50 to-blue-50 text-center">
        <h3 className="text-2xl font-semibold text-gray-900 mb-4">
          Ready to Take the Next Step?
        </h3>
        <p className="text-gray-600 mb-6">
          Enhance your skills and improve your chances of landing your dream job
        </p>
        <div className="flex justify-center space-x-4">
          <Button className="bg-green-600 hover:bg-green-700">
            Improve Your Skills
          </Button>
          <Button variant="outline">
            Build Your Resume
          </Button>
        </div>
      </Card>
    </div>
  );
};

export default JobsBrowser;
