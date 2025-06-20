
import React, { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { 
  Search, 
  Filter, 
  ExternalLink, 
  BookOpen, 
  Video, 
  FileText,
  Star,
  Download,
  Eye
} from 'lucide-react';
import BreadcrumbNav from '@/components/common/BreadcrumbNav';
import CallToAction from '@/components/common/CallToAction';

const ResourceLibrary = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  const breadcrumbItems = [
    { label: 'Home', path: '/dashboard' },
    { label: 'Resource Library', current: true }
  ];

  const categories = [
    { id: 'all', label: 'All Resources' },
    { id: 'ai-guides', label: 'AI Guides' },
    { id: 'career', label: 'Career Development' },
    { id: 'technical', label: 'Technical Skills' },
    { id: 'tools', label: 'Tools & Platforms' }
  ];

  const resources = [
    {
      id: 1,
      title: "Anthropic Prompting Guide",
      description: "Comprehensive guide to effective prompt engineering with Claude AI",
      category: "ai-guides",
      type: "guide",
      url: "https://docs.anthropic.com/claude/docs/prompt-engineering",
      thumbnail: "/placeholder.svg",
      rating: 4.8,
      views: 12500,
      downloads: 3200,
      tags: ["AI", "Prompting", "Claude", "Engineering"]
    },
    {
      id: 2,
      title: "Anthropic Guide to AI Agents",
      description: "Building effective AI agents - best practices and implementation strategies",
      category: "ai-guides",
      type: "guide",
      url: "https://docs.anthropic.com/claude/docs/building-ai-agents",
      thumbnail: "/placeholder.svg",
      rating: 4.9,
      views: 8900,
      downloads: 2100,
      tags: ["AI Agents", "Implementation", "Best Practices"]
    },
    {
      id: 3,
      title: "OpenAI Customer Stories",
      description: "Real-world applications and success stories from OpenAI users",
      category: "ai-guides",
      type: "case-study",
      url: "https://openai.com/customer-stories",
      thumbnail: "/placeholder.svg",
      rating: 4.6,
      views: 15600,
      downloads: 0,
      tags: ["OpenAI", "Case Studies", "Success Stories"]
    },
    {
      id: 4,
      title: "Hugging Face Spaces - AI Agents",
      description: "Explore and interact with AI agents built by the community",
      category: "tools",
      type: "platform",
      url: "https://huggingface.co/spaces",
      thumbnail: "/placeholder.svg",
      rating: 4.7,
      views: 22000,
      downloads: 0,
      tags: ["Hugging Face", "AI Agents", "Community", "Demos"]
    },
    {
      id: 5,
      title: "Complete Resume Writing Guide",
      description: "Professional resume writing techniques and templates",
      category: "career",
      type: "guide",
      url: "#",
      thumbnail: "/placeholder.svg",
      rating: 4.5,
      views: 18900,
      downloads: 5600,
      tags: ["Resume", "Career", "Writing", "Templates"]
    },
    {
      id: 6,
      title: "Interview Preparation Masterclass",
      description: "Comprehensive video course on acing technical and behavioral interviews",
      category: "career",
      type: "video",
      url: "#",
      thumbnail: "/placeholder.svg",
      rating: 4.8,
      views: 11200,
      downloads: 0,
      tags: ["Interview", "Preparation", "Technical", "Behavioral"]
    },
    {
      id: 7,
      title: "Python for Data Science Handbook",
      description: "Complete guide to Python programming for data science applications",
      category: "technical",
      type: "book",
      url: "#",
      thumbnail: "/placeholder.svg",
      rating: 4.9,
      views: 25600,
      downloads: 8900,
      tags: ["Python", "Data Science", "Programming", "Handbook"]
    },
    {
      id: 8,
      title: "React Development Best Practices",
      description: "Modern React development patterns and optimization techniques",
      category: "technical",
      type: "guide",
      url: "#",
      thumbnail: "/placeholder.svg",
      rating: 4.7,
      views: 14300,
      downloads: 4200,
      tags: ["React", "JavaScript", "Best Practices", "Development"]
    }
  ];

  const filteredResources = resources.filter(resource => {
    const matchesSearch = resource.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         resource.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         resource.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()));
    const matchesCategory = selectedCategory === 'all' || resource.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'video': return Video;
      case 'book': return BookOpen;
      case 'guide': return FileText;
      default: return FileText;
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'video': return 'bg-red-100 text-red-700';
      case 'book': return 'bg-green-100 text-green-700';
      case 'guide': return 'bg-blue-100 text-blue-700';
      case 'platform': return 'bg-purple-100 text-purple-700';
      case 'case-study': return 'bg-orange-100 text-orange-700';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  return (
    <div className="space-y-8">
      <BreadcrumbNav items={breadcrumbItems} showBackButton={false} />
      
      <div className="text-center space-y-4">
        <h1 className="text-4xl font-bold text-gray-900">Resource Library</h1>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
          Curated collection of guides, tools, and resources to accelerate your learning and career growth
        </p>
      </div>

      {/* Search and Filter Section */}
      <Card className="p-6">
        <div className="space-y-4">
          <div className="flex gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <Input
                placeholder="Search resources..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
            <Button variant="outline">
              <Filter className="w-4 h-4 mr-2" />
              Advanced Filters
            </Button>
          </div>
          
          <div className="flex flex-wrap gap-2">
            {categories.map((category) => (
              <Button
                key={category.id}
                variant={selectedCategory === category.id ? "default" : "outline"}
                size="sm"
                onClick={() => setSelectedCategory(category.id)}
              >
                {category.label}
              </Button>
            ))}
          </div>
        </div>
      </Card>

      {/* Resources Grid */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {filteredResources.map((resource) => {
          const TypeIcon = getTypeIcon(resource.type);
          return (
            <Card key={resource.id} className="overflow-hidden hover:shadow-lg transition-shadow">
              <div className="aspect-video bg-gradient-to-br from-blue-100 to-purple-100 flex items-center justify-center">
                <TypeIcon className="w-12 h-12 text-gray-400" />
              </div>
              
              <div className="p-6 space-y-4">
                <div className="flex items-start justify-between">
                  <Badge className={getTypeColor(resource.type)}>
                    {resource.type}
                  </Badge>
                  <div className="flex items-center text-sm text-gray-500">
                    <Star className="w-4 h-4 mr-1 fill-yellow-400 text-yellow-400" />
                    {resource.rating}
                  </div>
                </div>
                
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">{resource.title}</h3>
                  <p className="text-gray-600 text-sm">{resource.description}</p>
                </div>
                
                <div className="flex flex-wrap gap-1">
                  {resource.tags.slice(0, 3).map((tag) => (
                    <Badge key={tag} variant="secondary" className="text-xs">
                      {tag}
                    </Badge>
                  ))}
                  {resource.tags.length > 3 && (
                    <Badge variant="secondary" className="text-xs">
                      +{resource.tags.length - 3} more
                    </Badge>
                  )}
                </div>
                
                <div className="flex items-center justify-between text-sm text-gray-500">
                  <div className="flex items-center">
                    <Eye className="w-4 h-4 mr-1" />
                    {resource.views.toLocaleString()} views
                  </div>
                  {resource.downloads > 0 && (
                    <div className="flex items-center">
                      <Download className="w-4 h-4 mr-1" />
                      {resource.downloads.toLocaleString()} downloads
                    </div>
                  )}
                </div>
                
                <div className="flex gap-2">
                  <Button className="flex-1" onClick={() => window.open(resource.url, '_blank')}>
                    <ExternalLink className="w-4 h-4 mr-2" />
                    View Resource
                  </Button>
                  {resource.downloads > 0 && (
                    <Button variant="outline" size="sm">
                      <Download className="w-4 h-4" />
                    </Button>
                  )}
                </div>
              </div>
            </Card>
          );
        })}
      </div>

      {filteredResources.length === 0 && (
        <div className="text-center py-12">
          <BookOpen className="w-16 h-16 mx-auto text-gray-300 mb-4" />
          <h3 className="text-xl font-semibold text-gray-900 mb-2">No resources found</h3>
          <p className="text-gray-600">Try adjusting your search criteria or browse different categories</p>
        </div>
      )}

      <CallToAction
        title="Want to Contribute a Resource?"
        description="Help grow our community by sharing valuable resources that have helped you in your career journey."
        primaryAction={{
          label: "Submit Resource",
          onClick: () => console.log('Submit resource')
        }}
        secondaryAction={{
          label: "Request Resource",
          onClick: () => console.log('Request resource')
        }}
      />
    </div>
  );
};

export default ResourceLibrary;
