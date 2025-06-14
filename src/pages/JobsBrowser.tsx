
import React, { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import Navigation from "@/components/Navigation";

const industries = [
  "Technology",
  "Healthcare",
  "Finance",
  "Design",
  "Education",
  "Marketing",
];

const mockJobs = [
  {
    id: 1,
    title: "Frontend Developer",
    company: "TechNova",
    location: "Remote",
    industry: "Technology",
    description: "Work with React, TypeScript, and modern web tools to build amazing experiences.",
    tags: ["Full-Time", "Remote", "Mid-Level"],
    salary: "$90,000 - $110,000",
  },
  {
    id: 2,
    title: "Product Designer",
    company: "PixlWorks",
    location: "San Francisco, CA",
    industry: "Design",
    description: "Create user-centric product designs and collaborate closely with engineers.",
    tags: ["Full-Time", "On-site", "Senior"],
    salary: "$100,000 - $140,000",
  },
  {
    id: 3,
    title: "Data Analyst",
    company: "Finsera",
    location: "New York, NY",
    industry: "Finance",
    description: "Analyze financial data and create insights for business growth.",
    tags: ["Contract", "On-site", "Entry"],
    salary: "$60,000 - $75,000",
  },
  {
    id: 4,
    title: "Marketing Specialist",
    company: "HealthEase",
    location: "Remote",
    industry: "Healthcare",
    description: "Drive digital campaigns and growth for healthcare apps.",
    tags: ["Part-Time", "Remote", "Mid-Level"],
    salary: "$40/hr",
  },
];

export default function JobsBrowser() {
  const [selectedIndustry, setSelectedIndustry] = useState<string | null>(null);

  const jobs = selectedIndustry
    ? mockJobs.filter((job) => job.industry === selectedIndustry)
    : mockJobs;

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <main className="pt-16 pb-8">
        <div className="max-w-5xl mx-auto px-4">
          <h1 className="text-3xl font-bold mb-4">Browse Jobs</h1>
          <p className="mb-6 text-muted-foreground">Find your next opportunity by industry, role, or company!</p>
          <div className="mb-8">
            <div className="mb-3 font-semibold">Filter by Industry:</div>
            <div className="flex flex-wrap gap-2">
              <Button
                size="sm"
                variant={!selectedIndustry ? "secondary" : "outline"}
                className="rounded-full"
                onClick={() => setSelectedIndustry(null)}
              >
                All
              </Button>
              {industries.map((industry) => (
                <Button
                  key={industry}
                  size="sm"
                  variant={selectedIndustry === industry ? "secondary" : "outline"}
                  className={selectedIndustry === industry ? "bg-openai-green/20 text-openai-green" : ""}
                  onClick={() => setSelectedIndustry(industry)}
                >
                  {industry}
                </Button>
              ))}
            </div>
          </div>
          <div className="space-y-6">
            {jobs.length === 0 ? (
              <div className="text-muted-foreground text-center py-12">
                No jobs found for this industry.
              </div>
            ) : (
              jobs.map((job) => (
                <Card key={job.id} className="p-6 shadow-md border border-white/10 bg-white/5 flex flex-col md:flex-row gap-6 md:items-center">
                  <div className="flex-1">
                    <h2 className="text-xl font-semibold">{job.title}</h2>
                    <div className="flex items-center gap-2 mt-1 mb-1">
                      <span className="text-muted-foreground">{job.company}</span>
                      <Badge className="bg-openai-green/20 text-openai-green">{job.location}</Badge>
                    </div>
                    <div className="text-sm mb-2 text-muted-foreground">{job.description}</div>
                    <div className="flex flex-wrap gap-1 mb-1">
                      {job.tags.map((tag) => (
                        <Badge key={tag} className="bg-muted text-xs">{tag}</Badge>
                      ))}
                    </div>
                    <div className="text-base text-openai-green font-bold mt-1">{job.salary}</div>
                  </div>
                  <div className="flex flex-col gap-2 md:items-end">
                    <Button className="w-full md:w-auto">Apply Now</Button>
                    <Button variant="outline" className="w-full md:w-auto">Save Job</Button>
                  </div>
                </Card>
              ))
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
