import React from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Search, MapPin, DollarSign, Briefcase } from "lucide-react";

interface JobFiltersProps {
  searchTerm: string;
  onSearchChange: (value: string) => void;
  selectedIndustry: string | null;
  onIndustryChange: (industry: string | null) => void;
  selectedLocation: string | null;
  onLocationChange: (location: string | null) => void;
  selectedSalaryRange: string | null;
  onSalaryRangeChange: (range: string | null) => void;
}

const industries = [
  "Technology",
  "Healthcare", 
  "Finance",
  "Design",
  "Education",
  "Marketing",
  "Engineering",
  "Sales"
];

const locations = [
  "Remote",
  "San Francisco, CA",
  "New York, NY", 
  "Austin, TX",
  "Seattle, WA",
  "Los Angeles, CA"
];

const salaryRanges = [
  "$40,000 - $60,000",
  "$60,000 - $80,000", 
  "$80,000 - $100,000",
  "$100,000 - $120,000",
  "$120,000+"
];

export default function JobFilters({
  searchTerm,
  onSearchChange,
  selectedIndustry,
  onIndustryChange,
  selectedLocation,
  onLocationChange,
  selectedSalaryRange,
  onSalaryRangeChange
}: JobFiltersProps) {
  return (
    <div className="space-y-6 bg-white/5 p-6 rounded-lg border border-white/10">
      <div className="space-y-4">
        <div className="relative">
          <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search jobs by title, company, or skills..."
            value={searchTerm}
            onChange={(e) => onSearchChange(e.target.value)}
            className="pl-10"
          />
        </div>

        <div>
          <h3 className="font-medium mb-3 flex items-center gap-2">
            <Briefcase size={16} />
            Industry
          </h3>
          <div className="flex flex-wrap gap-2">
            <Button
              size="sm"
              variant={!selectedIndustry ? "secondary" : "outline"}
              onClick={() => onIndustryChange(null)}
              className="rounded-full"
            >
              All
            </Button>
            {industries.map((industry) => (
              <Button
                key={industry}
                size="sm"
                variant={selectedIndustry === industry ? "secondary" : "outline"}
                onClick={() => onIndustryChange(industry)}
                className="rounded-full"
              >
                {industry}
              </Button>
            ))}
          </div>
        </div>

        <div>
          <h3 className="font-medium mb-3 flex items-center gap-2">
            <MapPin size={16} />
            Location
          </h3>
          <div className="flex flex-wrap gap-2">
            <Button
              size="sm"
              variant={!selectedLocation ? "secondary" : "outline"}
              onClick={() => onLocationChange(null)}
              className="rounded-full"
            >
              All
            </Button>
            {locations.map((location) => (
              <Button
                key={location}
                size="sm"
                variant={selectedLocation === location ? "secondary" : "outline"}
                onClick={() => onLocationChange(location)}
                className="rounded-full"
              >
                {location}
              </Button>
            ))}
          </div>
        </div>

        <div>
          <h3 className="font-medium mb-3 flex items-center gap-2">
            <DollarSign size={16} />
            Salary Range
          </h3>
          <div className="flex flex-wrap gap-2">
            <Button
              size="sm"
              variant={!selectedSalaryRange ? "secondary" : "outline"}
              onClick={() => onSalaryRangeChange(null)}
              className="rounded-full"
            >
              All
            </Button>
            {salaryRanges.map((range) => (
              <Button
                key={range}
                size="sm"
                variant={selectedSalaryRange === range ? "secondary" : "outline"}
                onClick={() => onSalaryRangeChange(range)}
                className="rounded-full"
              >
                {range}
              </Button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
