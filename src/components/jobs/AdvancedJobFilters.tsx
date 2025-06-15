
import React, { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Slider } from '@/components/ui/slider';
import { Checkbox } from '@/components/ui/checkbox';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { 
  Filter, 
  X, 
  ChevronDown, 
  ChevronUp,
  DollarSign,
  MapPin,
  Building2,
  Clock,
  Users,
  GraduationCap
} from 'lucide-react';

interface AdvancedJobFiltersProps {
  isOpen: boolean;
  onToggle: () => void;
  filters: {
    salaryRange: [number, number];
    experienceLevel: string[];
    companySize: string[];
    jobType: string[];
    remote: boolean;
    location: string;
    industry: string[];
    skills: string[];
  };
  onFiltersChange: (filters: any) => void;
  onClearFilters: () => void;
}

const AdvancedJobFilters: React.FC<AdvancedJobFiltersProps> = ({
  isOpen,
  onToggle,
  filters,
  onFiltersChange,
  onClearFilters
}) => {
  const [skillInput, setSkillInput] = useState('');

  const experienceLevels = ['Entry Level', 'Mid Level', 'Senior Level', 'Executive'];
  const companySizes = ['Startup (1-10)', 'Small (11-50)', 'Medium (51-200)', 'Large (201-1000)', 'Enterprise (1000+)'];
  const jobTypes = ['Full-time', 'Part-time', 'Contract', 'Freelance', 'Internship'];
  const industries = ['Technology', 'Healthcare', 'Finance', 'Education', 'Marketing', 'Sales', 'Design', 'Engineering'];

  const handleFilterChange = (key: string, value: any) => {
    onFiltersChange({
      ...filters,
      [key]: value
    });
  };

  const handleArrayFilterChange = (key: string, value: string, checked: boolean) => {
    const currentArray = filters[key] || [];
    if (checked) {
      handleFilterChange(key, [...currentArray, value]);
    } else {
      handleFilterChange(key, currentArray.filter(item => item !== value));
    }
  };

  const addSkill = () => {
    if (skillInput.trim() && !filters.skills.includes(skillInput.trim())) {
      handleFilterChange('skills', [...filters.skills, skillInput.trim()]);
      setSkillInput('');
    }
  };

  const removeSkill = (skill: string) => {
    handleFilterChange('skills', filters.skills.filter(s => s !== skill));
  };

  const activeFiltersCount = 
    (filters.salaryRange[0] > 0 || filters.salaryRange[1] < 200000 ? 1 : 0) +
    filters.experienceLevel.length +
    filters.companySize.length +
    filters.jobType.length +
    (filters.remote ? 1 : 0) +
    (filters.location ? 1 : 0) +
    filters.industry.length +
    filters.skills.length;

  return (
    <Card className="border-2 border-gray-200 shadow-lg">
      <div className="p-6">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <Button
            variant="ghost"
            onClick={onToggle}
            className="flex items-center gap-2 text-gray-700 hover:text-cyan-600 font-semibold"
          >
            <Filter className="w-5 h-5" />
            Advanced Filters
            {activeFiltersCount > 0 && (
              <Badge variant="secondary" className="bg-cyan-100 text-cyan-700">
                {activeFiltersCount}
              </Badge>
            )}
            {isOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
          </Button>
          
          {activeFiltersCount > 0 && (
            <Button
              variant="outline"
              size="sm"
              onClick={onClearFilters}
              className="text-red-600 border-red-300 hover:bg-red-50"
            >
              <X className="w-4 h-4 mr-1" />
              Clear All
            </Button>
          )}
        </div>

        {/* Filters Content */}
        {isOpen && (
          <div className="space-y-6">
            {/* Salary Range */}
            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <DollarSign className="w-4 h-4 text-green-600" />
                <Label className="font-semibold">Salary Range</Label>
              </div>
              <div className="px-3">
                <Slider
                  value={filters.salaryRange}
                  onValueChange={(value) => handleFilterChange('salaryRange', value)}
                  max={200000}
                  min={0}
                  step={5000}
                  className="w-full"
                />
                <div className="flex justify-between text-sm text-gray-600 mt-2">
                  <span>${filters.salaryRange[0].toLocaleString()}</span>
                  <span>${filters.salaryRange[1].toLocaleString()}+</span>
                </div>
              </div>
            </div>

            {/* Experience Level */}
            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <GraduationCap className="w-4 h-4 text-blue-600" />
                <Label className="font-semibold">Experience Level</Label>
              </div>
              <div className="grid grid-cols-2 gap-3">
                {experienceLevels.map((level) => (
                  <div key={level} className="flex items-center space-x-2">
                    <Checkbox
                      id={`exp-${level}`}
                      checked={filters.experienceLevel.includes(level)}
                      onCheckedChange={(checked) => 
                        handleArrayFilterChange('experienceLevel', level, checked as boolean)
                      }
                    />
                    <Label htmlFor={`exp-${level}`} className="text-sm">{level}</Label>
                  </div>
                ))}
              </div>
            </div>

            {/* Company Size */}
            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <Building2 className="w-4 h-4 text-purple-600" />
                <Label className="font-semibold">Company Size</Label>
              </div>
              <div className="grid grid-cols-1 gap-2">
                {companySizes.map((size) => (
                  <div key={size} className="flex items-center space-x-2">
                    <Checkbox
                      id={`size-${size}`}
                      checked={filters.companySize.includes(size)}
                      onCheckedChange={(checked) => 
                        handleArrayFilterChange('companySize', size, checked as boolean)
                      }
                    />
                    <Label htmlFor={`size-${size}`} className="text-sm">{size}</Label>
                  </div>
                ))}
              </div>
            </div>

            {/* Job Type */}
            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-orange-600" />
                <Label className="font-semibold">Job Type</Label>
              </div>
              <div className="grid grid-cols-2 gap-3">
                {jobTypes.map((type) => (
                  <div key={type} className="flex items-center space-x-2">
                    <Checkbox
                      id={`type-${type}`}
                      checked={filters.jobType.includes(type)}
                      onCheckedChange={(checked) => 
                        handleArrayFilterChange('jobType', type, checked as boolean)
                      }
                    />
                    <Label htmlFor={`type-${type}`} className="text-sm">{type}</Label>
                  </div>
                ))}
              </div>
            </div>

            {/* Remote Work */}
            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-cyan-600" />
                <Label className="font-semibold">Work Type</Label>
              </div>
              <div className="flex items-center space-x-2">
                <Checkbox
                  id="remote"
                  checked={filters.remote}
                  onCheckedChange={(checked) => handleFilterChange('remote', checked)}
                />
                <Label htmlFor="remote" className="text-sm">Remote Work Available</Label>
              </div>
            </div>

            {/* Industry */}
            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <Users className="w-4 h-4 text-teal-600" />
                <Label className="font-semibold">Industry</Label>
              </div>
              <div className="grid grid-cols-2 gap-3">
                {industries.map((industry) => (
                  <div key={industry} className="flex items-center space-x-2">
                    <Checkbox
                      id={`industry-${industry}`}
                      checked={filters.industry.includes(industry)}
                      onCheckedChange={(checked) => 
                        handleArrayFilterChange('industry', industry, checked as boolean)
                      }
                    />
                    <Label htmlFor={`industry-${industry}`} className="text-sm">{industry}</Label>
                  </div>
                ))}
              </div>
            </div>

            {/* Skills */}
            <div className="space-y-3">
              <Label className="font-semibold">Required Skills</Label>
              <div className="flex gap-2">
                <Input
                  placeholder="Add a skill..."
                  value={skillInput}
                  onChange={(e) => setSkillInput(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && addSkill()}
                  className="flex-1"
                />
                <Button onClick={addSkill} size="sm" variant="outline">
                  Add
                </Button>
              </div>
              {filters.skills.length > 0 && (
                <div className="flex flex-wrap gap-2">
                  {filters.skills.map((skill) => (
                    <Badge
                      key={skill}
                      variant="secondary"
                      className="bg-blue-100 text-blue-700 pr-1"
                    >
                      {skill}
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => removeSkill(skill)}
                        className="ml-1 h-auto p-0 text-blue-600 hover:text-red-600"
                      >
                        <X className="w-3 h-3" />
                      </Button>
                    </Badge>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </Card>
  );
};

export default AdvancedJobFilters;
