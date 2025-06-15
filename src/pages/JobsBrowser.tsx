
import React, { useState, useMemo } from 'react';
import JobsHeader from '@/components/jobs/JobsHeader';
import JobsSearchFilters from '@/components/jobs/JobsSearchFilters';
import JobsResultsSummary from '@/components/jobs/JobsResultsSummary';
import JobsList from '@/components/jobs/JobsList';
import PersonalizedJobMatcher from '@/components/jobs/PersonalizedJobMatcher';
import ReferralSystem from '@/components/jobs/ReferralSystem';
import AdvancedJobFilters from '@/components/jobs/AdvancedJobFilters';
import ApplicationTracker from '@/components/jobs/ApplicationTracker';
import JobAlerts from '@/components/jobs/JobAlerts';
import CompanyInsights from '@/components/jobs/CompanyInsights';
import PageTagline from '@/components/common/PageTagline';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Card } from '@/components/ui/card';
import { Sparkles } from 'lucide-react';
import { mockJobs } from '@/data/mockJobs';
import { Job } from '@/types/job';

const JobsBrowser = () => {
  const [showPersonalizedMatches, setShowPersonalizedMatches] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedLocation, setSelectedLocation] = useState('');
  const [selectedJobType, setSelectedJobType] = useState('');
  const [currentSort, setCurrentSort] = useState('relevance');
  const [showAdvancedFilters, setShowAdvancedFilters] = useState(false);
  
  const [advancedFilters, setAdvancedFilters] = useState({
    salaryRange: [0, 200000] as [number, number],
    experienceLevel: [] as string[],
    companySize: [] as string[],
    jobType: [] as string[],
    remote: false,
    location: '',
    industry: [] as string[],
    skills: [] as string[]
  });

  const handleTogglePersonalizedMatches = () => {
    setShowPersonalizedMatches(!showPersonalizedMatches);
  };

  const handleJobApply = (jobId: string) => {
    console.log('Applying to job:', jobId);
    // TODO: Implement application tracking
  };

  const handleJobSave = (jobId: string) => {
    console.log('Saving job:', jobId);
    // TODO: Implement job saving functionality
  };

  const handleAdvancedFiltersChange = (filters: typeof advancedFilters) => {
    setAdvancedFilters(filters);
  };

  const handleClearAdvancedFilters = () => {
    setAdvancedFilters({
      salaryRange: [0, 200000],
      experienceLevel: [],
      companySize: [],
      jobType: [],
      remote: false,
      location: '',
      industry: [],
      skills: []
    });
  };

  // Enhanced filtering logic that includes advanced filters
  const filteredAndSortedJobs = useMemo(() => {
    let filtered = mockJobs.filter(job => {
      // Basic filters
      const matchesSearch = !searchQuery || 
        job.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        job.company.toLowerCase().includes(searchQuery.toLowerCase()) ||
        job.skills?.some(skill => skill.toLowerCase().includes(searchQuery.toLowerCase()));

      const matchesLocation = !selectedLocation || 
        job.location.toLowerCase().includes(selectedLocation.toLowerCase()) ||
        (selectedLocation === 'remote' && job.remote);

      const matchesType = !selectedJobType || 
        job.type.toLowerCase().includes(selectedJobType.toLowerCase());

      // Advanced filters
      const salary = parseInt(job.salary.replace(/[^0-9]/g, ''));
      const matchesSalary = salary >= advancedFilters.salaryRange[0] && 
                           salary <= advancedFilters.salaryRange[1];

      const matchesExperience = advancedFilters.experienceLevel.length === 0 ||
        advancedFilters.experienceLevel.some(level => 
          job.title.toLowerCase().includes(level.toLowerCase().split(' ')[0])
        );

      const matchesJobType = advancedFilters.jobType.length === 0 ||
        advancedFilters.jobType.some(type => 
          job.type.toLowerCase().includes(type.toLowerCase())
        );

      const matchesRemote = !advancedFilters.remote || job.remote;

      const matchesIndustry = advancedFilters.industry.length === 0 ||
        advancedFilters.industry.some(industry => 
          job.industry.toLowerCase().includes(industry.toLowerCase())
        );

      const matchesSkills = advancedFilters.skills.length === 0 ||
        advancedFilters.skills.some(skill => 
          job.skills?.some(jobSkill => 
            jobSkill.toLowerCase().includes(skill.toLowerCase())
          )
        );

      return matchesSearch && matchesLocation && matchesType && 
             matchesSalary && matchesExperience && matchesJobType && 
             matchesRemote && matchesIndustry && matchesSkills;
    });

    // Sort jobs based on current sort criteria
    switch (currentSort) {
      case 'date':
        filtered.sort((a, b) => new Date(b.postedAt).getTime() - new Date(a.postedAt).getTime());
        break;
      case 'salary':
        filtered.sort((a, b) => {
          const aSalary = parseInt(a.salary.replace(/[^0-9]/g, ''));
          const bSalary = parseInt(b.salary.replace(/[^0-9]/g, ''));
          return bSalary - aSalary;
        });
        break;
      case 'company':
        filtered.sort((a, b) => a.company.localeCompare(b.company));
        break;
      default: // relevance
        // Keep original order for relevance
        break;
    }

    return filtered;
  }, [searchQuery, selectedLocation, selectedJobType, currentSort, advancedFilters]);

  return (
    <div className="space-y-6">
      <PageTagline />
      
      {/* Coming Soon Notice */}
      <Card className="p-6 bg-gradient-to-r from-blue-50 to-purple-50 border-blue-200">
        <div className="flex items-center justify-center space-x-3">
          <Sparkles className="w-6 h-6 text-blue-600" />
          <p className="text-lg font-medium text-gray-900">
            We are working on this page, and awesome features coming soon! 🚀
          </p>
          <Sparkles className="w-6 h-6 text-purple-600" />
        </div>
      </Card>
      
      <Tabs defaultValue="browse" className="w-full">
        <TabsList className="grid w-full grid-cols-5">
          <TabsTrigger value="browse">browse jobs</TabsTrigger>
          <TabsTrigger value="applications">my applications</TabsTrigger>
          <TabsTrigger value="alerts">job alerts</TabsTrigger>
          <TabsTrigger value="insights">company insights</TabsTrigger>
          <TabsTrigger value="referrals">referrals</TabsTrigger>
        </TabsList>

        <TabsContent value="browse" className="space-y-6 mt-6">
          <JobsHeader 
            showPersonalizedMatches={showPersonalizedMatches}
            onTogglePersonalizedMatches={handleTogglePersonalizedMatches}
          />
          
          <JobsSearchFilters 
            searchQuery={searchQuery}
            selectedLocation={selectedLocation}
            selectedJobType={selectedJobType}
            onSearchChange={setSearchQuery}
            onLocationChange={setSelectedLocation}
            onJobTypeChange={setSelectedJobType}
          />

          <AdvancedJobFilters
            isOpen={showAdvancedFilters}
            onToggle={() => setShowAdvancedFilters(!showAdvancedFilters)}
            filters={advancedFilters}
            onFiltersChange={handleAdvancedFiltersChange}
            onClearFilters={handleClearAdvancedFilters}
          />

          {showPersonalizedMatches && (
            <PersonalizedJobMatcher 
              onJobApply={handleJobApply}
            />
          )}
          
          <JobsResultsSummary
            jobCount={filteredAndSortedJobs.length}
            searchQuery={searchQuery}
            selectedLocation={selectedLocation}
            selectedJobType={selectedJobType}
            onSortChange={setCurrentSort}
            currentSort={currentSort}
          />
          
          <JobsList 
            jobs={filteredAndSortedJobs}
            onJobApply={handleJobApply}
            onJobSave={handleJobSave}
          />
        </TabsContent>

        <TabsContent value="applications" className="mt-6">
          <ApplicationTracker />
        </TabsContent>

        <TabsContent value="alerts" className="mt-6">
          <JobAlerts />
        </TabsContent>

        <TabsContent value="insights" className="mt-6">
          <CompanyInsights />
        </TabsContent>

        <TabsContent value="referrals" className="mt-6">
          <ReferralSystem />
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default JobsBrowser;
