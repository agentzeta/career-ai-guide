
import React, { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  BookOpen, 
  Video, 
  FileText, 
  ExternalLink, 
  Search,
  Clock,
  Star,
  Users,
  Play,
  Download
} from 'lucide-react';

const LearningResources = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  const resources = [
    {
      id: 1,
      title: 'Complete React.js Bootcamp',
      type: 'course',
      category: 'Frontend',
      description: 'Master React.js from basics to advanced concepts with hands-on projects.',
      duration: '40 hours',
      rating: 4.8,
      students: 15420,
      image: '/placeholder.svg',
      price: 'Free',
      provider: 'TechEdu',
      tags: ['React', 'JavaScript', 'Frontend']
    },
    {
      id: 2,
      title: 'Data Structures and Algorithms',
      type: 'course',
      category: 'Programming',
      description: 'Essential computer science concepts for coding interviews.',
      duration: '60 hours',
      rating: 4.9,
      students: 28340,
      image: '/placeholder.svg',
      price: '$49',
      provider: 'CodeMaster',
      tags: ['Algorithms', 'Data Structures', 'Interview Prep']
    },
    {
      id: 3,
      title: 'UI/UX Design Principles',
      type: 'article',
      category: 'Design',
      description: 'Learn the fundamental principles of user interface and experience design.',
      duration: '15 min read',
      rating: 4.7,
      students: 8920,
      image: '/placeholder.svg',
      price: 'Free',
      provider: 'DesignHub',
      tags: ['UI/UX', 'Design', 'Principles']
    },
    {
      id: 4,
      title: 'Python for Beginners',
      type: 'video',
      category: 'Programming',
      description: 'Start your programming journey with Python fundamentals.',
      duration: '3 hours',
      rating: 4.6,
      students: 12580,
      image: '/placeholder.svg',
      price: 'Free',
      provider: 'PythonPro',
      tags: ['Python', 'Programming', 'Beginner']
    }
  ];

  const categories = ['all', 'Frontend', 'Backend', 'Design', 'Programming', 'Data Science'];

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'course': return BookOpen;
      case 'video': return Video;
      case 'article': return FileText;
      default: return BookOpen;
    }
  };

  const filteredResources = resources.filter(resource => {
    const matchesSearch = resource.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         resource.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || resource.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="max-w-7xl mx-auto space-y-8">
      {/* Header */}
      <div className="text-center space-y-4">
        <h1 className="text-4xl font-bold text-gray-900">Learning Resources</h1>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
          Discover curated courses, tutorials, and resources to advance your career
        </p>
      </div>

      {/* Search and Filters */}
      <Card className="p-6">
        <div className="space-y-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <Input
              placeholder="Search courses, tutorials, articles..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>
          
          <div className="flex flex-wrap gap-2">
            {categories.map((category) => (
              <Button
                key={category}
                variant={selectedCategory === category ? "default" : "outline"}
                size="sm"
                onClick={() => setSelectedCategory(category)}
                className="capitalize"
              >
                {category}
              </Button>
            ))}
          </div>
        </div>
      </Card>

      {/* Tabs */}
      <Tabs defaultValue="all" className="w-full">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="all">All Resources</TabsTrigger>
          <TabsTrigger value="courses">Courses</TabsTrigger>
          <TabsTrigger value="videos">Videos</TabsTrigger>
          <TabsTrigger value="articles">Articles</TabsTrigger>
        </TabsList>
        
        <TabsContent value="all" className="space-y-6">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredResources.map((resource) => {
              const TypeIcon = getTypeIcon(resource.type);
              return (
                <Card key={resource.id} className="overflow-hidden hover:shadow-lg transition-shadow">
                  <div className="aspect-video bg-gradient-to-br from-blue-500 to-purple-600 relative">
                    <div className="absolute inset-0 flex items-center justify-center">
                      <TypeIcon className="w-12 h-12 text-white" />
                    </div>
                    <Badge className="absolute top-2 left-2 capitalize">
                      {resource.type}
                    </Badge>
                    <Badge variant="secondary" className="absolute top-2 right-2">
                      {resource.price}
                    </Badge>
                  </div>
                  
                  <div className="p-6 space-y-4">
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900 mb-2">
                        {resource.title}
                      </h3>
                      <p className="text-gray-600 text-sm">
                        {resource.description}
                      </p>
                    </div>
                    
                    <div className="flex items-center justify-between text-sm text-gray-500">
                      <div className="flex items-center space-x-1">
                        <Clock className="w-4 h-4" />
                        <span>{resource.duration}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Star className="w-4 h-4 text-yellow-500" />
                        <span>{resource.rating}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Users className="w-4 h-4" />
                        <span>{resource.students.toLocaleString()}</span>
                      </div>
                    </div>
                    
                    <div className="flex flex-wrap gap-1">
                      {resource.tags.map((tag) => (
                        <Badge key={tag} variant="outline" className="text-xs">
                          {tag}
                        </Badge>
                      ))}
                    </div>
                    
                    <div className="flex items-center justify-between pt-2">
                      <span className="text-sm text-gray-500">by {resource.provider}</span>
                      <div className="flex space-x-2">
                        <Button size="sm" variant="outline">
                          <Play className="w-4 h-4 mr-1" />
                          Preview
                        </Button>
                        <Button size="sm">
                          <ExternalLink className="w-4 h-4 mr-1" />
                          Access
                        </Button>
                      </div>
                    </div>
                  </div>
                </Card>
              );
            })}
          </div>
        </TabsContent>
        
        <TabsContent value="courses">
          <div className="text-center py-12">
            <BookOpen className="w-16 h-16 mx-auto text-gray-400 mb-4" />
            <h3 className="text-xl font-semibold mb-2">Courses</h3>
            <p className="text-gray-600">Comprehensive courses coming soon</p>
          </div>
        </TabsContent>
        
        <TabsContent value="videos">
          <div className="text-center py-12">
            <Video className="w-16 h-16 mx-auto text-gray-400 mb-4" />
            <h3 className="text-xl font-semibold mb-2">Video Tutorials</h3>
            <p className="text-gray-600">Video tutorials coming soon</p>
          </div>
        </TabsContent>
        
        <TabsContent value="articles">
          <div className="text-center py-12">
            <FileText className="w-16 h-16 mx-auto text-gray-400 mb-4" />
            <h3 className="text-xl font-semibold mb-2">Articles & Guides</h3>
            <p className="text-gray-600">Articles and guides coming soon</p>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default LearningResources;
