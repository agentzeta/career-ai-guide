
import React, { useState, useEffect } from 'react';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { 
  BookOpen, 
  Download, 
  ExternalLink, 
  Play, 
  Star, 
  Clock,
  Search,
  Filter,
  FileText,
  Video,
  Settings
} from 'lucide-react';
import BreadcrumbNav from '@/components/common/BreadcrumbNav';
import SubNavigation from '@/components/common/SubNavigation';
import CallToAction from '@/components/common/CallToAction';
import { supabase } from '@/integrations/supabase/client';
import { useNavigate } from 'react-router-dom';

interface Resource {
  id: string;
  title: string;
  description: string;
  type: 'guide' | 'template' | 'course' | 'video' | 'article' | 'tool';
  category: 'ai-agents' | 'career' | 'interview' | 'resume' | 'learning' | 'skills';
  provider?: string;
  external_url?: string;
  download_url?: string;
  thumbnail_url?: string;
  difficulty_level?: 'beginner' | 'intermediate' | 'advanced';
  duration_minutes?: number;
  tags: string[];
  is_free: boolean;
  price?: number;
  rating?: number;
  view_count: number;
  download_count: number;
}

const Resources = () => {
  const navigate = useNavigate();
  const [resources, setResources] = useState<Resource[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [selectedType, setSelectedType] = useState('');
  const [activeSection, setActiveSection] = useState('all');

  const breadcrumbItems = [
    { label: 'Home', path: '/' },
    { label: 'Resources', current: true }
  ];

  const subNavItems = [
    { id: 'all', label: 'All Resources' },
    { id: 'ai-agents', label: 'AI Agents' },
    { id: 'career', label: 'Career Tools' },
    { id: 'courses', label: 'Courses' },
    { id: 'templates', label: 'Templates' },
    { id: 'guides', label: 'Guides' }
  ];

  useEffect(() => {
    fetchResources();
  }, []);

  const fetchResources = async () => {
    try {
      const { data, error } = await supabase
        .from('resources')
        .select('*')
        .eq('status', 'active')
        .order('created_at', { ascending: false });

      if (error) throw error;
      
      // Type cast the data to match our interface
      const typedResources = (data || []).map(resource => ({
        ...resource,
        type: resource.type as 'guide' | 'template' | 'course' | 'video' | 'article' | 'tool',
        category: resource.category as 'ai-agents' | 'career' | 'interview' | 'resume' | 'learning' | 'skills',
        difficulty_level: resource.difficulty_level as 'beginner' | 'intermediate' | 'advanced' | undefined
      }));
      
      setResources(typedResources);
    } catch (error) {
      console.error('Error fetching resources:', error);
    } finally {
      setLoading(false);
    }
  };

  const filteredResources = resources.filter(resource => {
    const matchesSearch = resource.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         resource.description?.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = !selectedCategory || resource.category === selectedCategory;
    const matchesType = !selectedType || resource.type === selectedType;
    const matchesSection = activeSection === 'all' || 
                          resource.category === activeSection || 
                          resource.type === activeSection;
    
    return matchesSearch && matchesCategory && matchesType && matchesSection;
  });

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'video': return <Video className="w-5 h-5" />;
      case 'guide': return <BookOpen className="w-5 h-5" />;
      case 'template': return <FileText className="w-5 h-5" />;
      case 'tool': return <Settings className="w-5 h-5" />;
      default: return <BookOpen className="w-5 h-5" />;
    }
  };

  const getDifficultyColor = (level?: string) => {
    switch (level) {
      case 'beginner': return 'bg-green-100 text-green-700';
      case 'intermediate': return 'bg-yellow-100 text-yellow-700';
      case 'advanced': return 'bg-red-100 text-red-700';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  if (loading) {
    return (
      <div className="space-y-6">
        <BreadcrumbNav items={breadcrumbItems} showBackButton={false} />
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {[...Array(6)].map((_, i) => (
            <Card key={i} className="p-6 animate-pulse">
              <div className="h-4 bg-gray-200 rounded mb-4"></div>
              <div className="h-3 bg-gray-200 rounded mb-2"></div>
              <div className="h-3 bg-gray-200 rounded"></div>
            </Card>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <BreadcrumbNav items={breadcrumbItems} showBackButton={false} />
      
      {/* Header */}
      <div className="text-center space-y-4">
        <h1 className="text-4xl font-bold text-gray-900">Resource Library</h1>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
          Comprehensive collection of AI tools, career guides, templates, and learning resources
        </p>
      </div>

      {/* Sub Navigation */}
      <SubNavigation
        items={subNavItems}
        activeItem={activeSection}
        onItemSelect={setActiveSection}
      />

      {/* Search and Filter */}
      <div className="flex flex-col sm:flex-row gap-4 max-w-4xl mx-auto">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
          <Input
            placeholder="Search resources..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10"
          />
        </div>
        <select
          value={selectedCategory}
          onChange={(e) => setSelectedCategory(e.target.value)}
          className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          <option value="">All Categories</option>
          <option value="ai-agents">AI Agents</option>
          <option value="career">Career</option>
          <option value="interview">Interview</option>
          <option value="resume">Resume</option>
          <option value="learning">Learning</option>
          <option value="skills">Skills</option>
        </select>
        <select
          value={selectedType}
          onChange={(e) => setSelectedType(e.target.value)}
          className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          <option value="">All Types</option>
          <option value="course">Courses</option>
          <option value="video">Videos</option>
          <option value="guide">Guides</option>
          <option value="template">Templates</option>
          <option value="tool">Tools</option>
        </select>
      </div>

      {/* Resources Grid */}
      {filteredResources.length > 0 ? (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredResources.map((resource) => (
            <Card key={resource.id} className="overflow-hidden hover:shadow-lg transition-shadow">
              {resource.thumbnail_url && (
                <img 
                  src={resource.thumbnail_url} 
                  alt={resource.title}
                  className="w-full h-48 object-cover"
                />
              )}
              <div className="p-6">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center space-x-2">
                    {getTypeIcon(resource.type)}
                    <Badge variant="outline" className="capitalize">
                      {resource.type}
                    </Badge>
                  </div>
                  {resource.difficulty_level && (
                    <Badge className={getDifficultyColor(resource.difficulty_level)}>
                      {resource.difficulty_level}
                    </Badge>
                  )}
                </div>
                
                <h3 className="text-xl font-semibold mb-2 line-clamp-2">{resource.title}</h3>
                <p className="text-gray-600 mb-4 line-clamp-3">{resource.description}</p>
                
                {resource.provider && (
                  <p className="text-sm text-blue-600 mb-2">by {resource.provider}</p>
                )}
                
                <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
                  {resource.duration_minutes && (
                    <div className="flex items-center">
                      <Clock className="w-4 h-4 mr-1" />
                      {resource.duration_minutes} min
                    </div>
                  )}
                  {resource.rating && (
                    <div className="flex items-center">
                      <Star className="w-4 h-4 mr-1 fill-yellow-400 text-yellow-400" />
                      {resource.rating.toFixed(1)}
                    </div>
                  )}
                  <div className="flex items-center">
                    <Download className="w-4 h-4 mr-1" />
                    {resource.download_count}
                  </div>
                </div>
                
                <div className="flex gap-2">
                  {resource.external_url && (
                    <Button variant="outline" size="sm" className="flex-1">
                      <ExternalLink className="w-4 h-4 mr-2" />
                      View
                    </Button>
                  )}
                  {resource.download_url && (
                    <Button size="sm" className="flex-1">
                      <Download className="w-4 h-4 mr-2" />
                      Download
                    </Button>
                  )}
                  {!resource.external_url && !resource.download_url && (
                    <Button size="sm" className="flex-1">
                      Access Resource
                    </Button>
                  )}
                </div>
                
                {!resource.is_free && resource.price && (
                  <p className="text-center text-sm font-medium text-green-600 mt-2">
                    ${resource.price}
                  </p>
                )}
              </div>
            </Card>
          ))}
        </div>
      ) : (
        <div className="text-center py-12">
          <h3 className="text-lg font-medium text-gray-900 mb-2">No resources found</h3>
          <p className="text-gray-600">Try adjusting your search or filter criteria</p>
        </div>
      )}

      {/* Call to Action */}
      <CallToAction
        title="Can't Find What You're Looking For?"
        description="Request new resources or suggest content you'd like to see in our library. We're constantly adding new materials to help advance your career."
        primaryAction={{
          label: "Request Resource",
          onClick: () => console.log('Resource request')
        }}
        secondaryAction={{
          label: "Suggest Content",
          onClick: () => console.log('Content suggestion')
        }}
      />
    </div>
  );
};

export default Resources;
