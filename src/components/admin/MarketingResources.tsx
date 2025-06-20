
import React from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ExternalLink, Download, Star, Clock, Users } from 'lucide-react';

const MarketingResources: React.FC = () => {
  const resources = [
    {
      title: 'HubSpot Marketing with AI - Free Guide',
      description: 'Complete guide to using AI in your marketing campaigns with HubSpot tools',
      type: 'Guide',
      provider: 'HubSpot',
      rating: 4.8,
      downloads: 15420,
      duration: '45 min read',
      thumbnail: '/api/placeholder/300/200',
      link: '#',
      tags: ['AI', 'Marketing', 'HubSpot', 'Free']
    },
    {
      title: 'Mailchimp Advanced Automation Playbook',
      description: 'Master email marketing automation with proven strategies and templates',
      type: 'Playbook',
      provider: 'Mailchimp',
      rating: 4.6,
      downloads: 8930,
      duration: '2 hours',
      thumbnail: '/api/placeholder/300/200',
      link: '#',
      tags: ['Email', 'Automation', 'Templates']
    },
    {
      title: 'Canva for Marketers - Design Templates Pack',
      description: 'Professional marketing templates for social media, email, and web',
      type: 'Templates',
      provider: 'Canva',
      rating: 4.9,
      downloads: 23150,
      duration: 'Instant access',
      thumbnail: '/api/placeholder/300/200',
      link: '#',
      tags: ['Design', 'Templates', 'Social Media']
    },
    {
      title: 'Google Analytics 4 for Marketing Teams',
      description: 'Complete course on GA4 implementation and marketing attribution',
      type: 'Course',
      provider: 'Google',
      rating: 4.7,
      downloads: 12400,
      duration: '3 hours',
      thumbnail: '/api/placeholder/300/200',
      link: '#',
      tags: ['Analytics', 'GA4', 'Tracking']
    },
    {
      title: 'AI Content Generation Toolkit',
      description: 'Tools and prompts for generating marketing content with AI',
      type: 'Toolkit',
      provider: 'Various',
      rating: 4.5,
      downloads: 18760,
      duration: 'Ongoing updates',
      thumbnail: '/api/placeholder/300/200',
      link: '#',
      tags: ['AI', 'Content', 'Copywriting']
    },
    {
      title: 'Social Media Calendar Template 2024',
      description: 'Complete social media planning template with industry holidays',
      type: 'Template',
      provider: 'Internal',
      rating: 4.8,
      downloads: 9870,
      duration: 'Instant access',
      thumbnail: '/api/placeholder/300/200',
      link: '#',
      tags: ['Social Media', 'Planning', 'Calendar']
    }
  ];

  const categories = ['All', 'Guides', 'Templates', 'Courses', 'Toolkits'];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold">Marketing Resources</h2>
        <div className="flex gap-2">
          {categories.map((category) => (
            <Button key={category} variant="outline" size="sm">
              {category}
            </Button>
          ))}
        </div>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {resources.map((resource, index) => (
          <Card key={index} className="overflow-hidden hover:shadow-lg transition-shadow">
            <div className="aspect-video bg-gray-100 relative">
              <div className="absolute top-2 left-2">
                <Badge variant="secondary">{resource.type}</Badge>
              </div>
              <div className="absolute top-2 right-2">
                <Badge variant="outline" className="bg-white">
                  <Star className="w-3 h-3 mr-1 fill-yellow-400 text-yellow-400" />
                  {resource.rating}
                </Badge>
              </div>
            </div>
            
            <div className="p-4 space-y-3">
              <div>
                <h3 className="font-semibold line-clamp-2">{resource.title}</h3>
                <p className="text-sm text-gray-600 mt-1 line-clamp-2">{resource.description}</p>
              </div>

              <div className="flex items-center justify-between text-sm text-gray-500">
                <div className="flex items-center">
                  <Users className="w-4 h-4 mr-1" />
                  {resource.downloads.toLocaleString()}
                </div>
                <div className="flex items-center">
                  <Clock className="w-4 h-4 mr-1" />
                  {resource.duration}
                </div>
              </div>

              <div className="flex flex-wrap gap-1">
                {resource.tags.slice(0, 3).map((tag) => (
                  <Badge key={tag} variant="outline" className="text-xs">
                    {tag}
                  </Badge>
                ))}
              </div>

              <div className="flex gap-2">
                <Button size="sm" className="flex-1">
                  <Download className="w-4 h-4 mr-2" />
                  Access
                </Button>
                <Button size="sm" variant="outline">
                  <ExternalLink className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default MarketingResources;
