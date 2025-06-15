
import React, { useState, useEffect } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { Download, Search, Filter, Eye } from 'lucide-react';
import { supabase } from '@/integrations/supabase/client';
import { useToast } from '@/hooks/use-toast';

interface Application {
  id: string;
  full_name: string;
  email: string;
  college: string;
  highest_education: string;
  preferred_industry: string;
  selected_skills: string[];
  created_at: string;
  resume_url: string;
  projects_showcase_url: string;
}

const ApplicationsManager: React.FC = () => {
  const [applications, setApplications] = useState<Application[]>([]);
  const [filteredApplications, setFilteredApplications] = useState<Application[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState('created_at');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('desc');
  const [filterIndustry, setFilterIndustry] = useState('');
  const [filterEducation, setFilterEducation] = useState('');
  
  const { toast } = useToast();

  useEffect(() => {
    fetchApplications();
  }, []);

  useEffect(() => {
    filterAndSortApplications();
  }, [applications, searchTerm, sortBy, sortOrder, filterIndustry, filterEducation]);

  const fetchApplications = async () => {
    try {
      const { data, error } = await supabase
        .from('internship_applications')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) throw error;
      setApplications(data || []);
    } catch (error) {
      console.error('Error fetching applications:', error);
      toast({
        title: "Error",
        description: "Failed to fetch applications",
        variant: "destructive"
      });
    } finally {
      setLoading(false);
    }
  };

  const filterAndSortApplications = () => {
    let filtered = [...applications];

    // Apply search filter
    if (searchTerm) {
      filtered = filtered.filter(app => 
        app.full_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        app.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
        app.college.toLowerCase().includes(searchTerm.toLowerCase()) ||
        app.selected_skills.some(skill => 
          skill.toLowerCase().includes(searchTerm.toLowerCase())
        )
      );
    }

    // Apply industry filter
    if (filterIndustry) {
      filtered = filtered.filter(app => app.preferred_industry === filterIndustry);
    }

    // Apply education filter
    if (filterEducation) {
      filtered = filtered.filter(app => app.highest_education === filterEducation);
    }

    // Apply sorting
    filtered.sort((a, b) => {
      let aValue: any = a[sortBy as keyof Application];
      let bValue: any = b[sortBy as keyof Application];

      if (sortBy === 'created_at') {
        aValue = new Date(aValue).getTime();
        bValue = new Date(bValue).getTime();
      } else if (typeof aValue === 'string') {
        aValue = aValue.toLowerCase();
        bValue = bValue.toLowerCase();
      }

      if (sortOrder === 'asc') {
        return aValue > bValue ? 1 : -1;
      } else {
        return aValue < bValue ? 1 : -1;
      }
    });

    setFilteredApplications(filtered);
  };

  const downloadFile = async (url: string, filename: string) => {
    try {
      const response = await fetch(url);
      const blob = await response.blob();
      const downloadUrl = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = downloadUrl;
      link.download = filename;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.URL.revokeObjectURL(downloadUrl);
    } catch (error) {
      console.error('Download error:', error);
      toast({
        title: "Download Failed",
        description: "Failed to download file",
        variant: "destructive"
      });
    }
  };

  if (loading) {
    return <div className="flex justify-center p-8">Loading applications...</div>;
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold">Internship Applications</h2>
        <Badge variant="secondary">{filteredApplications.length} applications</Badge>
      </div>

      {/* Filters and Search */}
      <Card className="p-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
            <Input
              placeholder="Search by name, email, college, skills..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
          
          <Select value={sortBy} onValueChange={setSortBy}>
            <SelectTrigger>
              <SelectValue placeholder="Sort by" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="created_at">Date Applied</SelectItem>
              <SelectItem value="full_name">Name</SelectItem>
              <SelectItem value="college">College</SelectItem>
              <SelectItem value="highest_education">Education</SelectItem>
              <SelectItem value="preferred_industry">Industry</SelectItem>
            </SelectContent>
          </Select>

          <Select value={sortOrder} onValueChange={(value: 'asc' | 'desc') => setSortOrder(value)}>
            <SelectTrigger>
              <SelectValue placeholder="Order" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="desc">Descending</SelectItem>
              <SelectItem value="asc">Ascending</SelectItem>
            </SelectContent>
          </Select>

          <Button
            variant="outline"
            onClick={() => {
              setSearchTerm('');
              setFilterIndustry('');
              setFilterEducation('');
              setSortBy('created_at');
              setSortOrder('desc');
            }}
          >
            <Filter className="w-4 h-4 mr-2" />
            Clear Filters
          </Button>
        </div>
      </Card>

      {/* Applications List */}
      <div className="space-y-4">
        {filteredApplications.map((application) => (
          <Card key={application.id} className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div>
                <h3 className="font-semibold text-lg">{application.full_name}</h3>
                <p className="text-gray-600">{application.email}</p>
                <p className="text-sm text-gray-500">
                  Applied: {new Date(application.created_at).toLocaleDateString()}
                </p>
              </div>
              
              <div>
                <p className="font-medium">{application.college}</p>
                <p className="text-gray-600">{application.highest_education}</p>
                <p className="text-gray-600">{application.preferred_industry}</p>
              </div>
              
              <div>
                <p className="text-sm font-medium mb-2">Skills:</p>
                <div className="flex flex-wrap gap-1">
                  {application.selected_skills.slice(0, 3).map((skill, index) => (
                    <Badge key={index} variant="secondary" className="text-xs">
                      {skill}
                    </Badge>
                  ))}
                  {application.selected_skills.length > 3 && (
                    <Badge variant="outline" className="text-xs">
                      +{application.selected_skills.length - 3} more
                    </Badge>
                  )}
                </div>
              </div>
              
              <div className="flex flex-col gap-2">
                {application.resume_url && (
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => downloadFile(application.resume_url, `${application.full_name}_resume.pdf`)}
                  >
                    <Download className="w-4 h-4 mr-2" />
                    Resume
                  </Button>
                )}
                
                {application.projects_showcase_url && (
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => downloadFile(application.projects_showcase_url, `${application.full_name}_projects.pdf`)}
                  >
                    <Download className="w-4 h-4 mr-2" />
                    Projects
                  </Button>
                )}
                
                <Button size="sm" variant="secondary">
                  <Eye className="w-4 h-4 mr-2" />
                  View Details
                </Button>
              </div>
            </div>
          </Card>
        ))}
      </div>

      {filteredApplications.length === 0 && (
        <div className="text-center py-8 text-gray-500">
          No applications found matching your criteria.
        </div>
      )}
    </div>
  );
};

export default ApplicationsManager;
