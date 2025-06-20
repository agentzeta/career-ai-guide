
import React, { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { Plus, Edit, Trash2, Eye, Search } from 'lucide-react';

interface ContentManagerProps {
  onBack: () => void;
}

const ContentManager: React.FC<ContentManagerProps> = ({ onBack }) => {
  const [activeTab, setActiveTab] = useState<'blog' | 'resources'>('blog');
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const blogPosts = [
    { id: 1, title: 'AI Career Trends 2024', status: 'published', views: 1234, author: 'Admin' },
    { id: 2, title: 'Interview Preparation Guide', status: 'draft', views: 0, author: 'Admin' },
    { id: 3, title: 'Remote Work Best Practices', status: 'published', views: 890, author: 'Admin' }
  ];

  const resources = [
    { id: 1, title: 'AI Agents Course - HuggingFace', type: 'course', downloads: 89, status: 'active' },
    { id: 2, title: 'Resume Template Pack', type: 'template', downloads: 234, status: 'active' },
    { id: 3, title: 'Interview Questions Database', type: 'guide', downloads: 156, status: 'active' }
  ];

  const CreateBlogForm = () => (
    <Card className="p-6">
      <h3 className="text-lg font-semibold mb-4">Create New Blog Post</h3>
      <div className="space-y-4">
        <Input placeholder="Blog post title..." />
        <Textarea placeholder="Write your blog content..." className="min-h-[200px]" />
        <div className="flex space-x-2">
          <Button>Publish</Button>
          <Button variant="outline">Save Draft</Button>
          <Button variant="outline" onClick={() => setShowCreateForm(false)}>Cancel</Button>
        </div>
      </div>
    </Card>
  );

  const CreateResourceForm = () => (
    <Card className="p-6">
      <h3 className="text-lg font-semibold mb-4">Add New Resource</h3>
      <div className="space-y-4">
        <Input placeholder="Resource title..." />
        <Textarea placeholder="Resource description..." />
        <select className="w-full px-3 py-2 border border-gray-300 rounded-md">
          <option>Select type...</option>
          <option>Course</option>
          <option>Template</option>
          <option>Guide</option>
          <option>Tool</option>
        </select>
        <Input placeholder="External URL or upload file..." />
        <div className="flex space-x-2">
          <Button>Add Resource</Button>
          <Button variant="outline" onClick={() => setShowCreateForm(false)}>Cancel</Button>
        </div>
      </div>
    </Card>
  );

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold">Content Management</h2>
        <div className="space-x-2">
          <Button variant="outline" onClick={onBack}>Back</Button>
          <Button onClick={() => setShowCreateForm(true)}>
            <Plus className="w-4 h-4 mr-2" />
            {activeTab === 'blog' ? 'New Blog Post' : 'Add Resource'}
          </Button>
        </div>
      </div>

      <div className="flex space-x-1 bg-gray-100 p-1 rounded-lg w-fit">
        <Button
          variant={activeTab === 'blog' ? 'default' : 'ghost'}
          onClick={() => setActiveTab('blog')}
          size="sm"
        >
          Blog Posts
        </Button>
        <Button
          variant={activeTab === 'resources' ? 'default' : 'ghost'}
          onClick={() => setActiveTab('resources')}
          size="sm"
        >
          Resources
        </Button>
      </div>

      {showCreateForm && (
        activeTab === 'blog' ? <CreateBlogForm /> : <CreateResourceForm />
      )}

      <Card className="p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold">
            {activeTab === 'blog' ? 'Blog Posts' : 'Resources'}
          </h3>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
            <Input
              placeholder={`Search ${activeTab}...`}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 w-64"
            />
          </div>
        </div>

        <div className="space-y-3">
          {activeTab === 'blog' ? (
            blogPosts.map((post) => (
              <div key={post.id} className="flex items-center justify-between p-4 border rounded-lg">
                <div>
                  <h4 className="font-medium">{post.title}</h4>
                  <div className="flex items-center space-x-4 text-sm text-gray-600">
                    <span>By {post.author}</span>
                    <Badge variant={post.status === 'published' ? 'default' : 'secondary'}>
                      {post.status}
                    </Badge>
                    <span>{post.views} views</span>
                  </div>
                </div>
                <div className="flex space-x-2">
                  <Button size="sm" variant="outline">
                    <Eye className="w-4 h-4" />
                  </Button>
                  <Button size="sm" variant="outline">
                    <Edit className="w-4 h-4" />
                  </Button>
                  <Button size="sm" variant="outline">
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            ))
          ) : (
            resources.map((resource) => (
              <div key={resource.id} className="flex items-center justify-between p-4 border rounded-lg">
                <div>
                  <h4 className="font-medium">{resource.title}</h4>
                  <div className="flex items-center space-x-4 text-sm text-gray-600">
                    <Badge variant="secondary">{resource.type}</Badge>
                    <span>{resource.downloads} downloads</span>
                    <Badge variant={resource.status === 'active' ? 'default' : 'secondary'}>
                      {resource.status}
                    </Badge>
                  </div>
                </div>
                <div className="flex space-x-2">
                  <Button size="sm" variant="outline">
                    <Eye className="w-4 h-4" />
                  </Button>
                  <Button size="sm" variant="outline">
                    <Edit className="w-4 h-4" />
                  </Button>
                  <Button size="sm" variant="outline">
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            ))
          )}
        </div>
      </Card>
    </div>
  );
};

export default ContentManager;
