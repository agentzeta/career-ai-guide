import React, { useState, useMemo } from "react";
import Navigation from "@/components/Navigation";
import JobFilters from "@/components/jobs/JobFilters";
import JobCard from "@/components/jobs/JobCard";
import ReferralSystem from "@/components/jobs/ReferralSystem";
import { useToast } from "@/hooks/use-toast";
import { Search, Briefcase, Users, Gift } from "lucide-react";
import { Button } from "@/components/ui/button";

const mockJobs = [
  {
    id: 1,
    title: "Frontend Developer",
    company: "TechNova",
    location: "Remote",
    industry: "Technology",
    description: "Work with React, TypeScript, and modern web tools to build amazing user experiences. Join our dynamic team and help shape the future of web development.",
    tags: ["Full-Time", "Remote", "Mid-Level", "React", "TypeScript"],
    salary: "$90,000 - $110,000",
    postedAt: "2 days ago",
    type: "Full-Time"
  },
  {
    id: 2,
    title: "Product Designer",
    company: "PixlWorks",
    location: "San Francisco, CA",
    industry: "Design",
    description: "Create user-centric product designs and collaborate closely with engineers to bring innovative ideas to life.",
    tags: ["Full-Time", "On-site", "Senior", "UI/UX", "Figma"],
    salary: "$100,000 - $140,000",
    postedAt: "1 day ago",
    type: "Full-Time"
  },
  {
    id: 3,
    title: "Data Analyst",
    company: "Finsera",
    location: "New York, NY",
    industry: "Finance",
    description: "Analyze financial data and create insights for business growth. Work with large datasets and advanced analytics tools.",
    tags: ["Contract", "On-site", "Entry", "Python", "SQL"],
    salary: "$60,000 - $75,000",
    postedAt: "3 days ago",
    type: "Contract"
  },
  {
    id: 4,
    title: "Marketing Specialist",
    company: "HealthEase",
    location: "Remote",
    industry: "Healthcare",
    description: "Drive digital campaigns and growth for healthcare apps. Experience with digital marketing and healthcare industry preferred.",
    tags: ["Part-Time", "Remote", "Mid-Level", "Digital Marketing"],
    salary: "$40/hr",
    postedAt: "1 week ago",
    type: "Part-Time"
  },
  {
    id: 5,
    title: "Software Engineer",
    company: "CloudTech",
    location: "Seattle, WA",
    industry: "Technology",
    description: "Build scalable cloud infrastructure and microservices. Work with modern technologies and cloud platforms.",
    tags: ["Full-Time", "On-site", "Senior", "AWS", "Node.js"],
    salary: "$120,000 - $150,000",
    postedAt: "4 days ago",
    type: "Full-Time"
  },
  {
    id: 6,
    title: "Sales Manager",
    company: "EduLearn",
    location: "Austin, TX",
    industry: "Education",
    description: "Lead sales team and drive revenue growth for educational technology platform.",
    tags: ["Full-Time", "On-site", "Senior", "Leadership", "SaaS"],
    salary: "$80,000 - $100,000",
    postedAt: "5 days ago",
    type: "Full-Time"
  }
];

export default function JobsBrowser() {
  const [activeTab, setActiveTab] = useState<'jobs' | 'referrals'>('jobs');
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedIndustry, setSelectedIndustry] = useState<string | null>(null);
  const [selectedLocation, setSelectedLocation] = useState<string | null>(null);
  const [selectedSalaryRange, setSelectedSalaryRange] = useState<string | null>(null);
  const { toast } = useToast();

  const filteredJobs = useMemo(() => {
    return mockJobs.filter((job) => {
      const matchesSearch = searchTerm === "" || 
        job.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        job.company.toLowerCase().includes(searchTerm.toLowerCase()) ||
        job.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
        job.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()));

      const matchesIndustry = !selectedIndustry || job.industry === selectedIndustry;
      const matchesLocation = !selectedLocation || job.location === selectedLocation;
      const matchesSalary = !selectedSalaryRange || job.salary.includes(selectedSalaryRange.split(" - ")[0].replace("$", ""));

      return matchesSearch && matchesIndustry && matchesLocation && matchesSalary;
    });
  }, [searchTerm, selectedIndustry, selectedLocation, selectedSalaryRange]);

  const handleApply = (jobId: number) => {
    const job = mockJobs.find(j => j.id === jobId);
    toast({
      title: "Application Started",
      description: `Your application for ${job?.title} at ${job?.company} has been initiated.`
    });
  };

  const handleSave = (jobId: number) => {
    const job = mockJobs.find(j => j.id === jobId);
    toast({
      title: "Job Saved",
      description: `${job?.title} at ${job?.company} has been saved to your favorites.`
    });
  };

  return (
    <div className="min-h-screen bg-white">
      <Navigation />
      <main className="pt-20 pb-16">
        <div className="max-w-7xl mx-auto px-4">
          {/* Header with Tab Navigation */}
          <div className="text-center mb-12">
            <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <Briefcase className="w-8 h-8 text-gray-400" />
            </div>
            <h1 className="text-3xl font-light text-gray-900 mb-4">
              {activeTab === 'jobs' ? 'Find Your Dream Job' : 'Talent Referral Program'}
            </h1>
            <p className="text-lg text-gray-600 font-light leading-relaxed max-w-2xl mx-auto mb-8">
              {activeTab === 'jobs' 
                ? 'Discover opportunities that match your skills and career goals'
                : 'Help us find talent and get rewarded for successful referrals'
              }
            </p>
            
            {/* Tab Navigation */}
            <div className="flex justify-center">
              <div className="flex bg-gray-100 rounded-lg p-1">
                <Button
                  variant={activeTab === 'jobs' ? 'default' : 'ghost'}
                  onClick={() => setActiveTab('jobs')}
                  className="flex items-center gap-2"
                >
                  <Search className="w-4 h-4" />
                  Browse Jobs
                </Button>
                <Button
                  variant={activeTab === 'referrals' ? 'default' : 'ghost'}
                  onClick={() => setActiveTab('referrals')}
                  className="flex items-center gap-2"
                >
                  <Gift className="w-4 h-4" />
                  Referral Program
                </Button>
              </div>
            </div>
          </div>

          {activeTab === 'jobs' ? (
            <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
              <div className="lg:col-span-1">
                <JobFilters
                  searchTerm={searchTerm}
                  onSearchChange={setSearchTerm}
                  selectedIndustry={selectedIndustry}
                  onIndustryChange={setSelectedIndustry}
                  selectedLocation={selectedLocation}
                  onLocationChange={setSelectedLocation}
                  selectedSalaryRange={selectedSalaryRange}
                  onSalaryRangeChange={setSelectedSalaryRange}
                />
              </div>

              <div className="lg:col-span-3">
                <div className="mb-8">
                  <h2 className="text-2xl font-light text-gray-900 mb-4">
                    {filteredJobs.length} Jobs Found
                  </h2>
                  <p className="text-gray-600 font-light">
                    {searchTerm && `Results for "${searchTerm}"`}
                    {selectedIndustry && ` in ${selectedIndustry}`}
                    {selectedLocation && ` located in ${selectedLocation}`}
                  </p>
                </div>

                <div className="space-y-6">
                  {filteredJobs.length === 0 ? (
                    <div className="text-center py-16">
                      <Search className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                      <h3 className="text-xl font-light text-gray-900 mb-2">No jobs found</h3>
                      <p className="text-gray-600 font-light">
                        Try adjusting your filters or search terms
                      </p>
                    </div>
                  ) : (
                    filteredJobs.map((job) => (
                      <JobCard
                        key={job.id}
                        job={job}
                        onApply={handleApply}
                        onSave={handleSave}
                      />
                    ))
                  )}
                </div>
              </div>
            </div>
          ) : (
            <ReferralSystem />
          )}
        </div>
      </main>
    </div>
  );
}
