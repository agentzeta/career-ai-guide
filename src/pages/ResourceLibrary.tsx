
import React, { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import BreadcrumbNav from '@/components/common/BreadcrumbNav';
import CallToAction from '@/components/common/CallToAction';
import { 
  Search, 
  Filter, 
  Star, 
  ThumbsUp, 
  Download, 
  ExternalLink, 
  BookOpen,
  Video,
  FileText,
  Code,
  Brain,
  Users,
  TrendingUp
} from 'lucide-react';

const ResourceLibrary = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  const breadcrumbItems = [
    { label: 'Home', path: '/dashboard' },
    { label: 'Resource Library', current: true }
  ];

  const categories = [
    { id: 'all', label: 'All Resources', count: 24 },
    { id: 'ai-guides', label: 'AI Guides', count: 8 },
    { id: 'coding', label: 'Coding Resources', count: 6 },
    { id: 'career', label: 'Career Development', count: 5 },
    { id: 'design', label: 'Design Resources', count: 3 },
    { id: 'business', label: 'Business Skills', count: 2 }
  ];

  const resources = [
    {
      id: 1,
      title: 'Anthropic Prompting Guide',
      description: 'Complete guide to effective AI prompting techniques and best practices for getting better results from Claude and other AI models.',
      category: 'ai-guides',
      type: 'guide',
      icon: Brain,
      rating: 4.9,
      upvotes: 234,
      downloads: 1580,
      author: 'Anthropic Team',
      link: 'https://docs.anthropic.com/claude/docs/prompt-engineering',
      tags: ['AI', 'Prompting', 'Claude', 'Best Practices']
    },
    {
      id: 2,
      title: 'Anthropic Guide to AI Agents',
      description: 'Learn how to build effective AI agents with proper architecture, planning, and implementation strategies.',
      category: 'ai-guides',
      type: 'guide',
      icon: Users,
      rating: 4.8,
      upvotes: 189,
      downloads: 1240,
      author: 'Anthropic Research',
      link: 'https://www.anthropic.com/research',
      tags: ['AI Agents', 'Architecture', 'Implementation']
    },
    {
      id: 3,
      title: 'OpenAI Stories & Use Cases',
      description: 'Inspiring stories and real-world applications of AI technology across different industries and domains.',
      category: 'ai-guides',
      type: 'showcase',
      icon: BookOpen,
      rating: 4.7,
      upvotes: 156,
      downloads: 980,
      author: 'OpenAI',
      link: 'https://openai.com/stories',
      tags: ['Use Cases', 'Inspiration', 'Real World']
    },
    {
      id: 4,
      title: 'Hugging Face Spaces - AI Agents Showcase',
      description: 'Explore and interact with live AI agent demonstrations and implementations from the community.',
      category: 'ai-guides',
      type: 'interactive',
      icon: Code,
      rating: 4.6,
      upvotes: 298,
      downloads: 0, // Interactive, no downloads
      author: 'Hugging Face Community',
      link: 'https://huggingface.co/spaces',
      tags: ['Interactive', 'Demos', 'Community']
    },
    {
      id: 5,
      title: 'React Developer Roadmap 2024',
      description: 'Complete roadmap for becoming a React developer with learning resources and project ideas.',
      category: 'coding',
      type: 'roadmap',
      icon: Code,
      rating: 4.8,
      upvotes: 421,
      downloads: 2100,
      author: 'React Community',
      link: '#',
      tags: ['React', 'Frontend', 'Learning Path']
    },
    {
      id: 6,
      title: 'System Design Interview Prep',
      description: 'Comprehensive guide to system design interviews with real examples and case studies.',
      category: 'career',
      type: 'guide',
      icon: TrendingUp,
      rating: 4.9,
      upvotes: 567,
      downloads: 3200,
      author: 'Tech Interview Pro',
      link: '#',
      tags: ['System Design', 'Interviews', 'Career']
    }
  ];

  const filteredResources = resources.filter(resource => {
    const matchesSearch = resource.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         resource.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         resource.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesCategory = selectedCategory === 'all' || resource.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'guide': return FileText;
      case 'video': return Video;
      case 'interactive': return Code;
      case 'showcase': return Star;
      default: return BookOpen;
    }
  };

  const handleUpvote = (resourceId: number) => {
    console.log('Upvoting resource:', resourceId);
    // TODO: Implement upvote functionality
  };

  return (
    <div className="space-y-6">
      <BreadcrumbNav items={breadcrumbItems} showBackButton={false} />
      
      <div className="text-center py-8">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">Resource Library</h1>
        <p className="text-xl text-gray-600 max-w-2xl mx-auto">
          Discover curated resources to accelerate your learning and career growth
        </p>
      </div>

      {/* Search and Filters */}
      <div className="flex flex-col md:flex-row gap-4 mb-8">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
          <Input
            placeholder="Search resources..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10"
          />
        </div>
        <div className="flex gap-2 overflow-x-auto">
          {categories.map((category) => (
            <Button
              key={category.id}
              variant={selectedCategory === category.id ? "default" : "outline"}
              size="sm"
              onClick={() => setSelectedCategory(category.id)}
              className="whitespace-nowrap"
            >
              {category.label} ({category.count})
            </Button>
          ))}
        </div>
      </div>

      {/* Resources Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredResources.map((resource) => {
          const Icon = resource.icon;
          const TypeIcon = getTypeIcon(resource.type);
          
          return (
            <Card key={resource.id} className="p-6 hover:shadow-lg transition-shadow">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center space-x-2">
                  <div className="p-2 bg-blue-100 rounded-lg">
                    <Icon className="w-5 h-5 text-blue-600" />
                  </div>
                  <Badge variant="secondary" className="text-xs">
                    <TypeIcon className="w-3 h-3 mr-1" />
                    {resource.type}
                  </Badge>
                </div>
                <div className="flex items-center space-x-1 text-yellow-500">
                  <Star className="w-4 h-4 fill-current" />
                  <span className="text-sm font-medium">{resource.rating}</span>
                </div>
              </div>

              <h3 className="font-semibold text-lg mb-2 line-clamp-2">{resource.title}</h3>
              <p className="text-gray-600 text-sm mb-4 line-clamp-3">{resource.description}</p>

              <div className="flex flex-wrap gap-1 mb-4">
                {resource.tags.slice(0, 3).map((tag) => (
                  <Badge key={tag} variant="outline" className="text-xs">
                    {tag}
                  </Badge>
                ))}
              </div>

              <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
                <span>by {resource.author}</span>
                <div className="flex items-center space-x-3">
                  <div className="flex items-center">
                    <ThumbsUp className="w-3 h-3 mr-1" />
                    {resource.upvotes}
                  </div>
                  {resource.downloads > 0 && (
                    <div className="flex items-center">
                      <Download className="w-3 h-3 mr-1" />
                      {resource.downloads}
                    </div>
                  )}
                </div>
              </div>

              <div className="flex gap-2">
                <Button
                  size="sm"
                  className="flex-1"
                  onClick={() => window.open(resource.link, '_blank')}
                >
                  <ExternalLink className="w-4 h-4 mr-2" />
                  Access
                </Button>
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => handleUpvote(resource.id)}
                >
                  <ThumbsUp className="w-4 h-4" />
                </Button>
              </div>
            </Card>
          );
        })}
      </div>

      {/* AI Resource Creator */}
      <Card className="p-8 bg-gradient-to-r from-blue-50 to-purple-50">
        <div className="text-center">
          <Brain className="w-12 h-12 text-blue-600 mx-auto mb-4" />
          <h2 className="text-2xl font-semibold mb-4">Create Custom Resources with AI</h2>
          <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
            Use our AI assistant to generate personalized learning resources, study guides, and career materials tailored to your specific needs.
          </p>
          <Button size="lg">
            <Brain className="w-5 h-5 mr-2" />
            Generate AI Resource
          </Button>
        </div>
      </Card>

      <CallToAction
        title="Contribute to Our Resource Library"
        description="Have a valuable resource to share? Help the community by submitting your own guides, tools, and learning materials."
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
