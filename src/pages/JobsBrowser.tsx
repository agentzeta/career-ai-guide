
import React, { useState } from 'react';
import Navigation from '@/components/Navigation';
import JobCard from '@/components/jobs/JobCard';
import JobFilters from '@/components/jobs/JobFilters';
import ReferralSystem from '@/components/jobs/ReferralSystem';
import PersonalizedJobMatcher from '@/components/jobs/PersonalizedJobMatcher';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Search, MapPin, Briefcase, Target } from 'lucide-react';

const JobsBrowser = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedLocation, setSelectedLocation] = useState('');
  const [selectedJobType, setSelectedJobType] = useState('');
  const [showPersonalizedMatches, setShowPersonalizedMatches] = useState(true);

  // Mock job data - updated to match Job interface
  const jobs = [
    {
      id: '1',
      title: 'Senior Frontend Developer',
      company: 'TechCorp',
      location: 'San Francisco, CA',
      industry: 'Technology',
      type: 'Full-time',
      salary: '$120,000 - $150,000',
      description: 'We are looking for a senior frontend developer to join our dynamic team and build cutting-edge web applications.',
      tags: ['React', 'TypeScript', 'JavaScript', 'CSS', 'Git'],
      postedAt: '2 days ago'
    },
    {
      id: '2',
      title: 'Product Manager',
      company: 'InnovateCorp',
      location: 'New York, NY',
      industry: 'Fintech',
      type: 'Full-time',
      salary: '$130,000 - $160,000',
      description: 'Lead product strategy and development for our innovative financial technology solutions.',
      tags: ['Product Strategy', 'Agile', 'Analytics', 'Leadership'],
      postedAt: '1 day ago'
    },
    {
      id: '3',
      title: 'UX Designer',
      company: 'DesignStudio',
      location: 'Remote',
      industry: 'Design',
      type: 'Contract',
      salary: '$80,000 - $100,000',
      description: 'Create exceptional user experiences for web and mobile applications.',
      tags: ['Figma', 'User Research', 'Prototyping', 'Design Systems'],
      postedAt: '3 days ago'
    }
  ];

  const handleJobApply = (jobId: string) => {
    console.log('Applying to job:', jobId);
    // TODO: Implement job application logic
  };

  const handleJobSave = (jobId: string) => {
    console.log('Saving job:', jobId);
    // TODO: Implement job save logic
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
      <Navigation />
      
      <main className="pt-20 pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          {/* Header */}
          <div className="text-center mb-12">
            <h1 className="text-4xl font-light text-gray-900 mb-4">Find Your Perfect Job</h1>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
              Discover opportunities that match your skills and aspirations with our AI-powered job matching
            </p>
          </div>

          {/* AI-Powered Job Matching Section */}
          {showPersonalizedMatches && (
            <div className="mb-8">
              <PersonalizedJobMatcher
                userSkills={['React', 'TypeScript', 'JavaScript', 'Node.js']}
                userExperience="mid"
                onJobApply={handleJobApply}
              />
            </div>
          )}

          {/* Toggle for Personalized Matches */}
          <div className="flex justify-between items-center mb-8">
            <div className="flex items-center gap-3">
              <Target className="w-5 h-5 text-blue-600" />
              <h2 className="text-2xl font-light text-gray-900">All Job Listings</h2>
            </div>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setShowPersonalizedMatches(!showPersonalizedMatches)}
              className="text-blue-600 border-blue-200 hover:bg-blue-50"
            >
              {showPersonalizedMatches ? 'Hide' : 'Show'} AI Matches
            </Button>
          </div>

          {/* Search and Filters */}
          <Card className="p-6 mb-8 bg-white/80 backdrop-blur-sm border-0 shadow-lg">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className="md:col-span-2">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                  <input
                    type="text"
                    placeholder="Search jobs, companies, or skills..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
              </div>
              <div>
                <div className="relative">
                  <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                  <select
                    value={selectedLocation}
                    onChange={(e) => setSelectedLocation(e.target.value)}
                    className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent appearance-none"
                  >
                    <option value="">All Locations</option>
                    <option value="remote">Remote</option>
                    <option value="san-francisco">San Francisco</option>
                    <option value="new-york">New York</option>
                    <option value="seattle">Seattle</option>
                  </select>
                </div>
              </div>
              <div>
                <div className="relative">
                  <Briefcase className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                  <select
                    value={selectedJobType}
                    onChange={(e) => setSelectedJobType(e.target.value)}
                    className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent appearance-none"
                  >
                    <option value="">All Types</option>
                    <option value="full-time">Full-time</option>
                    <option value="part-time">Part-time</option>
                    <option value="contract">Contract</option>
                    <option value="remote">Remote</option>
                  </select>
                </div>
              </div>
            </div>
          </Card>

          {/* Results Summary */}
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-4">
              <span className="text-gray-600">
                Found <span className="font-semibold text-gray-900">{jobs.length}</span> jobs
              </span>
              {searchQuery && (
                <Badge variant="outline" className="bg-blue-50 text-blue-700 border-blue-200">
                  Searching: "{searchQuery}"
                </Badge>
              )}
            </div>
            <div className="flex items-center gap-2">
              <span className="text-sm text-gray-600">Sort by:</span>
              <select className="text-sm border border-gray-300 rounded px-3 py-1 focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                <option>Relevance</option>
                <option>Date Posted</option>
                <option>Salary</option>
                <option>Company</option>
              </select>
            </div>
          </div>

          {/* Job Listings */}
          <div className="grid grid-cols-1 gap-6">
            {jobs.map((job) => (
              <JobCard 
                key={job.id} 
                job={job} 
                onApply={handleJobApply}
                onSave={handleJobSave}
              />
            ))}
          </div>

          {/* Load More */}
          <div className="text-center mt-12">
            <Button 
              variant="outline" 
              size="lg"
              className="bg-white hover:bg-gray-50 border-gray-300"
            >
              Load More Jobs
            </Button>
          </div>

          {/* Referral System */}
          <div className="mt-16">
            <ReferralSystem />
          </div>
        </div>
      </main>
    </div>
  );
};

export default JobsBrowser;
