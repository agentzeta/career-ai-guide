import React, { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { 
  Users, 
  Send, 
  Heart, 
  MessageCircle, 
  ExternalLink,
  FileText,
  Calendar,
  User,
  Trash2,
  Shield,
  Ban
} from 'lucide-react';

interface CommunityPost {
  id: string;
  author: string;
  content: string;
  type: 'journey' | 'notes' | 'question' | 'general';
  timestamp: Date;
  likes: number;
  replies: number;
  notionUrl?: string;
  tags?: string[];
}

interface CommunityChatProps {
  isAdminMode?: boolean;
}

const CommunityChat = ({ isAdminMode = false }: CommunityChatProps) => {
  const [posts, setPosts] = useState<CommunityPost[]>([
    {
      id: '1',
      author: 'Sarah Chen',
      content: 'Just completed my first machine learning project! Built a sentiment analysis model using Python and scikit-learn. The journey from zero to deployment took 3 weeks. Here\'s my step-by-step learning process...',
      type: 'journey',
      timestamp: new Date('2024-01-15T10:30:00'),
      likes: 12,
      replies: 5,
      tags: ['machine-learning', 'python', 'beginner']
    },
    {
      id: '2',
      author: 'Alex Rodriguez',
      content: 'Sharing my comprehensive notes on React Hooks! Covers useState, useEffect, custom hooks, and best practices. Hope this helps fellow developers! 📚',
      type: 'notes',
      timestamp: new Date('2024-01-15T09:15:00'),
      likes: 8,
      replies: 3,
      notionUrl: 'https://notion.so/react-hooks-guide',
      tags: ['react', 'javascript', 'frontend']
    },
    {
      id: '3',
      author: 'Maya Patel',
      content: 'Quick question: What\'s the best way to transition from web development to AI/ML? Currently know JavaScript and Node.js. Should I learn Python first or dive into TensorFlow.js?',
      type: 'question',
      timestamp: new Date('2024-01-15T08:45:00'),
      likes: 4,
      replies: 8,
      tags: ['career-advice', 'ai-ml', 'transition']
    }
  ]);

  const [newPost, setNewPost] = useState('');
  const [postType, setPostType] = useState<'journey' | 'notes' | 'question' | 'general'>('general');

  const handleSubmitPost = () => {
    if (newPost.trim()) {
      const post: CommunityPost = {
        id: Date.now().toString(),
        author: 'You',
        content: newPost,
        type: postType,
        timestamp: new Date(),
        likes: 0,
        replies: 0,
        tags: []
      };
      setPosts([post, ...posts]);
      setNewPost('');
    }
  };

  const handleLike = (id: string) => {
    setPosts(posts.map(post => 
      post.id === id ? { ...post, likes: post.likes + 1 } : post
    ));
  };

  const handleDeletePost = (id: string) => {
    setPosts(posts.filter(post => post.id !== id));
  };

  const handleBlockUser = (author: string) => {
    alert(`User ${author} has been blocked by admin.`);
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'journey': return <Calendar className="w-4 h-4" />;
      case 'notes': return <FileText className="w-4 h-4" />;
      case 'question': return <MessageCircle className="w-4 h-4" />;
      default: return <Users className="w-4 h-4" />;
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'journey': return 'bg-purple-100 text-purple-700';
      case 'notes': return 'bg-emerald-100 text-emerald-700';
      case 'question': return 'bg-orange-100 text-orange-700';
      default: return 'bg-blue-100 text-blue-700';
    }
  };

  return (
    <div className="h-full flex flex-col">
      {/* Header */}
      <div className="p-4 border-b border-slate-200 bg-gradient-to-r from-emerald-50 to-teal-50">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Users className="w-5 h-5 text-emerald-600" />
            <h2 className="text-lg font-medium text-slate-900">Community Discussion</h2>
            {isAdminMode && (
              <Badge className="bg-red-100 text-red-700 border-red-200">
                <Shield className="w-3 h-3 mr-1" />
                Admin Mode
              </Badge>
            )}
          </div>
        </div>
        <p className="text-sm text-slate-600 mt-1">Share your journey & connect with others</p>
      </div>

      {/* New Post Form */}
      <div className="p-4 border-b border-slate-200 bg-slate-50">
        <div className="space-y-3">
          <div className="flex space-x-2">
            <select
              value={postType}
              onChange={(e) => setPostType(e.target.value as any)}
              className="px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500"
            >
              <option value="general">General</option>
              <option value="journey">Learning Journey</option>
              <option value="notes">Study Notes</option>
              <option value="question">Question</option>
            </select>
          </div>
          <Textarea
            placeholder="Share your thoughts, progress, or ask a question..."
            value={newPost}
            onChange={(e) => setNewPost(e.target.value)}
            className="min-h-[100px] resize-none"
          />
          <div className="flex justify-between items-center">
            <p className="text-xs text-slate-500">
              Share your learning journey, notes, or ask questions
            </p>
            <Button 
              onClick={handleSubmitPost}
              disabled={!newPost.trim()}
              size="sm"
              className="bg-emerald-500 hover:bg-emerald-600 text-white"
            >
              <Send className="w-4 h-4 mr-1" />
              Post
            </Button>
          </div>
        </div>
      </div>

      {/* Posts Feed */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {posts.map((post) => (
          <Card key={post.id} className="p-4 border border-slate-200 hover:shadow-md transition-shadow">
            <div className="flex items-start space-x-3">
              <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center">
                <User className="w-4 h-4 text-white" />
              </div>
              
              <div className="flex-1">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center space-x-2">
                    <span className="font-medium text-slate-900">{post.author}</span>
                    <Badge className={getTypeColor(post.type)}>
                      {getTypeIcon(post.type)}
                      <span className="ml-1 capitalize">{post.type}</span>
                    </Badge>
                    <span className="text-xs text-slate-400">
                      {post.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </span>
                  </div>
                  
                  {/* Admin Actions */}
                  {isAdminMode && (
                    <div className="flex space-x-1">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleDeletePost(post.id)}
                        className="text-red-500 hover:text-red-700 hover:bg-red-50 h-8 w-8 p-0"
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleBlockUser(post.author)}
                        className="text-orange-500 hover:text-orange-700 hover:bg-orange-50 h-8 w-8 p-0"
                      >
                        <Ban className="w-4 h-4" />
                      </Button>
                    </div>
                  )}
                </div>
                
                <p className="text-slate-700 mb-3 leading-relaxed">{post.content}</p>
                
                {post.notionUrl && (
                  <div className="mb-3">
                    <a
                      href={post.notionUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center text-sm text-blue-600 hover:text-blue-800 bg-blue-50 px-3 py-1 rounded-full"
                    >
                      <FileText className="w-4 h-4 mr-1" />
                      View Notion Notes
                      <ExternalLink className="w-3 h-3 ml-1" />
                    </a>
                  </div>
                )}
                
                {post.tags && post.tags.length > 0 && (
                  <div className="flex flex-wrap gap-1 mb-3">
                    {post.tags.map((tag, index) => (
                      <Badge key={index} variant="outline" className="text-xs">
                        #{tag}
                      </Badge>
                    ))}
                  </div>
                )}
                
                <div className="flex items-center space-x-4 text-sm text-slate-500">
                  <button
                    onClick={() => handleLike(post.id)}
                    className="flex items-center space-x-1 hover:text-red-500 transition-colors"
                  >
                    <Heart className="w-4 h-4" />
                    <span>{post.likes}</span>
                  </button>
                  <button className="flex items-center space-x-1 hover:text-blue-500 transition-colors">
                    <MessageCircle className="w-4 h-4" />
                    <span>{post.replies} replies</span>
                  </button>
                </div>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default CommunityChat;
