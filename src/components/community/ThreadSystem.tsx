
import React, { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { MessageSquare, ThumbsUp, Search, TrendingUp, Plus } from 'lucide-react';

interface Thread {
  id: number;
  title: string;
  author: string;
  content: string;
  replies: number;
  likes: number;
  timestamp: string;
  tags: string[];
  isPopular: boolean;
}

const ThreadSystem = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [showCreateThread, setShowCreateThread] = useState(false);
  const [sortBy, setSortBy] = useState<'recent' | 'popular' | 'replies'>('recent');

  const threads: Thread[] = [
    {
      id: 1,
      title: "How to transition from marketing to UX design?",
      author: "Sarah Johnson",
      content: "I've been working in marketing for 5 years and want to switch to UX design. What's the best learning path?",
      replies: 23,
      likes: 45,
      timestamp: "2 hours ago",
      tags: ["career-change", "ux-design"],
      isPopular: true
    },
    {
      id: 2,
      title: "Remote work interview tips",
      author: "Mike Chen",
      content: "Sharing some insights from my recent remote job interviews. What worked and what didn't.",
      replies: 18,
      likes: 32,
      timestamp: "4 hours ago",
      tags: ["remote-work", "interview-tips"],
      isPopular: true
    },
    {
      id: 3,
      title: "AI tools for resume optimization",
      author: "Alex Rivera",
      content: "Has anyone tried using AI tools to improve their resume? Looking for recommendations.",
      replies: 12,
      likes: 28,
      timestamp: "1 day ago",
      tags: ["ai-tools", "resume"],
      isPopular: false
    }
  ];

  const filteredThreads = threads
    .filter(thread => 
      thread.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      thread.content.toLowerCase().includes(searchQuery.toLowerCase()) ||
      thread.tags.some(tag => tag.includes(searchQuery.toLowerCase()))
    )
    .sort((a, b) => {
      switch (sortBy) {
        case 'popular': return b.likes - a.likes;
        case 'replies': return b.replies - a.replies;
        default: return 0; // Keep original order for 'recent'
      }
    });

  const CreateThreadForm = () => (
    <Card className="p-6 mb-6">
      <h3 className="text-lg font-semibold mb-4">Start New Thread</h3>
      <div className="space-y-4">
        <Input placeholder="Thread title..." />
        <Textarea placeholder="What would you like to discuss?" className="min-h-[100px]" />
        <Input placeholder="Tags (comma separated)..." />
        <div className="flex space-x-2">
          <Button>Post Thread</Button>
          <Button variant="outline" onClick={() => setShowCreateThread(false)}>
            Cancel
          </Button>
        </div>
      </div>
    </Card>
  );

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-semibold">Community Threads</h2>
        <Button onClick={() => setShowCreateThread(true)}>
          <Plus className="w-4 h-4 mr-2" />
          New Thread
        </Button>
      </div>

      {showCreateThread && <CreateThreadForm />}

      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
          <Input
            placeholder="Search threads..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10"
          />
        </div>
        <select
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value as 'recent' | 'popular' | 'replies')}
          className="px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          <option value="recent">Most Recent</option>
          <option value="popular">Most Popular</option>
          <option value="replies">Most Replies</option>
        </select>
      </div>

      <div className="space-y-4">
        {filteredThreads.map((thread) => (
          <Card key={thread.id} className="p-6 hover:shadow-md transition-shadow cursor-pointer">
            <div className="flex items-start justify-between mb-3">
              <div className="flex-1">
                <div className="flex items-center space-x-2 mb-2">
                  <h3 className="text-lg font-medium text-gray-900">{thread.title}</h3>
                  {thread.isPopular && (
                    <Badge variant="secondary" className="text-orange-600">
                      <TrendingUp className="w-3 h-3 mr-1" />
                      Popular
                    </Badge>
                  )}
                </div>
                <p className="text-gray-600 mb-3">{thread.content}</p>
                <div className="flex items-center space-x-4 text-sm text-gray-500">
                  <span>by {thread.author}</span>
                  <span>{thread.timestamp}</span>
                </div>
              </div>
            </div>
            
            <div className="flex items-center justify-between">
              <div className="flex flex-wrap gap-2">
                {thread.tags.map((tag) => (
                  <Badge key={tag} variant="outline" className="text-blue-600">
                    #{tag}
                  </Badge>
                ))}
              </div>
              <div className="flex items-center space-x-4 text-sm text-gray-500">
                <div className="flex items-center">
                  <MessageSquare className="w-4 h-4 mr-1" />
                  {thread.replies}
                </div>
                <div className="flex items-center">
                  <ThumbsUp className="w-4 h-4 mr-1" />
                  {thread.likes}
                </div>
              </div>
            </div>
          </Card>
        ))}
      </div>

      {filteredThreads.length === 0 && (
        <div className="text-center py-8">
          <p className="text-gray-600">No threads found matching your search.</p>
        </div>
      )}
    </div>
  );
};

export default ThreadSystem;
