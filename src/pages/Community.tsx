
import React, { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { 
  MessageSquare, 
  Users, 
  Send, 
  Heart, 
  Reply, 
  ExternalLink, 
  Trash2,
  Plus,
  BookOpen,
  Link as LinkIcon,
  Calendar,
  Star
} from 'lucide-react';
import AppLayout from '@/components/AppLayout';

const Community = () => {
  const [channelMessages, setChannelMessages] = useState([
    {
      id: 1,
      type: 'announcement',
      title: 'Welcome to CareerAI Pro Community!',
      content: 'Share your learning journey, ask questions, and connect with fellow career builders.',
      author: 'Admin',
      timestamp: '2 hours ago',
      isAdmin: true
    },
    {
      id: 2,
      type: 'resource',
      title: 'Free Python Course',
      content: 'Check out this comprehensive Python course for beginners',
      link: 'https://python.org/courses',
      author: 'Admin',
      timestamp: '4 hours ago',
      isAdmin: true
    }
  ]);

  const [chatPosts, setChatPosts] = useState([
    {
      id: 1,
      type: 'learning-journey',
      author: 'Sarah Chen',
      content: 'Just completed my first React project! Building a personal portfolio was challenging but so rewarding. The component lifecycle was tricky at first, but practice makes perfect.',
      tags: ['React', 'Portfolio', 'Frontend'],
      timestamp: '30 mins ago',
      likes: 12,
      replies: 3,
      avatar: 'SC'
    },
    {
      id: 2,
      type: 'notion-notes',
      author: 'Alex Kumar',
      content: 'My study notes on Machine Learning fundamentals. Covers linear regression, decision trees, and neural networks with step-by-step examples.',
      notionLink: 'https://notion.so/alex-ml-notes',
      tags: ['Machine Learning', 'Study Notes', 'AI'],
      timestamp: '1 hour ago',
      likes: 8,
      replies: 1,
      avatar: 'AK'
    },
    {
      id: 3,
      type: 'question',
      author: 'Mike Johnson',
      content: 'How do you stay motivated during long coding sessions? Sometimes I hit a wall and lose focus after 2-3 hours.',
      tags: ['Productivity', 'Motivation'],
      timestamp: '2 hours ago',
      likes: 15,
      replies: 7,
      avatar: 'MJ'
    }
  ]);

  const [newChannelMessage, setNewChannelMessage] = useState({
    type: 'announcement',
    title: '',
    content: '',
    link: ''
  });

  const [newChatPost, setNewChatPost] = useState({
    type: 'general',
    content: '',
    notionLink: '',
    tags: ''
  });

  const handleAddChannelMessage = () => {
    if (newChannelMessage.title && newChannelMessage.content) {
      const message = {
        id: Date.now(),
        ...newChannelMessage,
        author: 'Admin',
        timestamp: 'Just now',
        isAdmin: true
      };
      setChannelMessages([message, ...channelMessages]);
      setNewChannelMessage({ type: 'announcement', title: '', content: '', link: '' });
    }
  };

  const handleDeleteChannelMessage = (id: number) => {
    setChannelMessages(channelMessages.filter(msg => msg.id !== id));
  };

  const handleAddChatPost = () => {
    if (newChatPost.content) {
      const post = {
        id: Date.now(),
        author: 'You',
        content: newChatPost.content,
        notionLink: newChatPost.notionLink,
        tags: newChatPost.tags ? newChatPost.tags.split(',').map(tag => tag.trim()) : [],
        type: newChatPost.type,
        timestamp: 'Just now',
        likes: 0,
        replies: 0,
        avatar: 'YU'
      };
      setChatPosts([post, ...chatPosts]);
      setNewChatPost({ type: 'general', content: '', notionLink: '', tags: '' });
    }
  };

  const getPostTypeColor = (type: string) => {
    switch (type) {
      case 'learning-journey': return 'bg-blue-50 text-blue-700';
      case 'notion-notes': return 'bg-purple-50 text-purple-700';
      case 'question': return 'bg-orange-50 text-orange-700';
      default: return 'bg-gray-50 text-gray-700';
    }
  };

  const getMessageTypeColor = (type: string) => {
    switch (type) {
      case 'announcement': return 'bg-green-50 text-green-700 border-green-100';
      case 'resource': return 'bg-blue-50 text-blue-700 border-blue-100';
      case 'link': return 'bg-purple-50 text-purple-700 border-purple-100';
      default: return 'bg-gray-50 text-gray-700 border-gray-100';
    }
  };

  return (
    <AppLayout>
      <div className="max-w-full mx-auto">
        <div className="mb-6">
          <h1 className="text-3xl font-light text-gray-900 mb-3">Community</h1>
          <p className="text-lg text-gray-600 font-light">Connect, learn, and grow together</p>
        </div>

        <div className="grid grid-cols-12 gap-6 h-[calc(100vh-200px)]">
          {/* Left Column - Admin Channel (Narrow) */}
          <div className="col-span-4 space-y-4">
            <Card className="p-4 bg-gradient-to-br from-green-25 to-emerald-25 border-green-100 h-full flex flex-col">
              <div className="flex items-center mb-4">
                <MessageSquare className="w-5 h-5 text-green-600 mr-2" />
                <h2 className="text-lg font-semibold text-gray-900">Admin Channel</h2>
                <Badge className="ml-2 bg-green-50 text-green-700 border-green-200">Official</Badge>
              </div>
              
              {/* Add New Message Form */}
              <div className="space-y-3 mb-4 p-3 bg-white rounded-lg border border-green-100">
                <div className="flex gap-1 flex-wrap">
                  <Button
                    size="sm"
                    variant={newChannelMessage.type === 'announcement' ? 'default' : 'outline'}
                    onClick={() => setNewChannelMessage({...newChannelMessage, type: 'announcement'})}
                    className="text-xs bg-green-50 text-green-700 border-green-200 hover:bg-green-100"
                  >
                    Announcement
                  </Button>
                  <Button
                    size="sm"
                    variant={newChannelMessage.type === 'resource' ? 'default' : 'outline'}
                    onClick={() => setNewChannelMessage({...newChannelMessage, type: 'resource'})}
                    className="text-xs bg-blue-50 text-blue-700 border-blue-200 hover:bg-blue-100"
                  >
                    Resource
                  </Button>
                  <Button
                    size="sm"
                    variant={newChannelMessage.type === 'link' ? 'default' : 'outline'}
                    onClick={() => setNewChannelMessage({...newChannelMessage, type: 'link'})}
                    className="text-xs bg-purple-50 text-purple-700 border-purple-200 hover:bg-purple-100"
                  >
                    Link
                  </Button>
                </div>
                
                <Input
                  placeholder="Message title..."
                  value={newChannelMessage.title}
                  onChange={(e) => setNewChannelMessage({...newChannelMessage, title: e.target.value})}
                  className="text-sm"
                />
                
                <Textarea
                  placeholder="Message content..."
                  value={newChannelMessage.content}
                  onChange={(e) => setNewChannelMessage({...newChannelMessage, content: e.target.value})}
                  rows={2}
                  className="text-sm"
                />
                
                {(newChannelMessage.type === 'resource' || newChannelMessage.type === 'link') && (
                  <Input
                    placeholder="Link URL..."
                    value={newChannelMessage.link}
                    onChange={(e) => setNewChannelMessage({...newChannelMessage, link: e.target.value})}
                    className="text-sm"
                  />
                )}
                
                <Button onClick={handleAddChannelMessage} className="bg-green-100 hover:bg-green-200 text-green-800 border border-green-200 text-sm w-full">
                  <Plus className="w-3 h-3 mr-1" />
                  Post Message
                </Button>
              </div>

              {/* Messages List */}
              <div className="space-y-3 flex-1 overflow-y-auto">
                {channelMessages.map((message) => (
                  <div key={message.id} className={`p-3 rounded-lg border text-sm ${getMessageTypeColor(message.type)}`}>
                    <div className="flex justify-between items-start mb-1">
                      <h4 className="font-medium text-sm">{message.title}</h4>
                      <Button
                        size="sm"
                        variant="ghost"
                        onClick={() => handleDeleteChannelMessage(message.id)}
                        className="text-red-400 hover:text-red-600 hover:bg-red-25 h-6 w-6 p-0"
                      >
                        <Trash2 className="w-3 h-3" />
                      </Button>
                    </div>
                    <p className="text-xs mb-2">{message.content}</p>
                    {message.link && (
                      <a 
                        href={message.link} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="text-blue-600 hover:text-blue-800 text-xs flex items-center"
                      >
                        <ExternalLink className="w-3 h-3 mr-1" />
                        View Resource
                      </a>
                    )}
                    <div className="flex justify-between items-center mt-2 text-xs text-gray-500">
                      <span>{message.author}</span>
                      <span>{message.timestamp}</span>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </div>

          {/* Right Column - Community Chat (Wide) */}
          <div className="col-span-8 space-y-4">
            <Card className="p-4 bg-gradient-to-br from-blue-25 to-indigo-25 border-blue-100 h-full flex flex-col">
              <div className="flex items-center mb-4">
                <Users className="w-5 h-5 text-blue-600 mr-2" />
                <h2 className="text-lg font-semibold text-gray-900">Community Chat</h2>
                <Badge className="ml-2 bg-blue-50 text-blue-700 border-blue-200">Active</Badge>
              </div>

              {/* New Post Form */}
              <div className="space-y-3 mb-4 p-3 bg-white rounded-lg border border-blue-100">
                <div className="flex gap-1 flex-wrap">
                  <Button
                    size="sm"
                    variant={newChatPost.type === 'general' ? 'default' : 'outline'}
                    onClick={() => setNewChatPost({...newChatPost, type: 'general'})}
                    className="text-xs bg-gray-50 text-gray-700 border-gray-200 hover:bg-gray-100"
                  >
                    General
                  </Button>
                  <Button
                    size="sm"
                    variant={newChatPost.type === 'learning-journey' ? 'default' : 'outline'}
                    onClick={() => setNewChatPost({...newChatPost, type: 'learning-journey'})}
                    className="text-xs bg-blue-50 text-blue-700 border-blue-200 hover:bg-blue-100"
                  >
                    Learning Journey
                  </Button>
                  <Button
                    size="sm"
                    variant={newChatPost.type === 'notion-notes' ? 'default' : 'outline'}
                    onClick={() => setNewChatPost({...newChatPost, type: 'notion-notes'})}
                    className="text-xs bg-purple-50 text-purple-700 border-purple-200 hover:bg-purple-100"
                  >
                    Study Notes
                  </Button>
                  <Button
                    size="sm"
                    variant={newChatPost.type === 'question' ? 'default' : 'outline'}
                    onClick={() => setNewChatPost({...newChatPost, type: 'question'})}
                    className="text-xs bg-orange-50 text-orange-700 border-orange-200 hover:bg-orange-100"
                  >
                    Question
                  </Button>
                </div>

                <Textarea
                  placeholder="Share your thoughts, learning journey, or ask a question..."
                  value={newChatPost.content}
                  onChange={(e) => setNewChatPost({...newChatPost, content: e.target.value})}
                  rows={2}
                  className="text-sm"
                />

                {newChatPost.type === 'notion-notes' && (
                  <Input
                    placeholder="Notion link (optional)..."
                    value={newChatPost.notionLink}
                    onChange={(e) => setNewChatPost({...newChatPost, notionLink: e.target.value})}
                    className="text-sm"
                  />
                )}

                <Input
                  placeholder="Tags (comma separated)..."
                  value={newChatPost.tags}
                  onChange={(e) => setNewChatPost({...newChatPost, tags: e.target.value})}
                  className="text-sm"
                />

                <Button onClick={handleAddChatPost} className="bg-blue-100 hover:bg-blue-200 text-blue-800 border border-blue-200 text-sm w-full">
                  <Send className="w-3 h-3 mr-1" />
                  Post
                </Button>
              </div>

              {/* Chat Posts */}
              <div className="space-y-3 flex-1 overflow-y-auto">
                {chatPosts.map((post) => (
                  <div key={post.id} className="p-3 bg-white rounded-lg border border-gray-100 hover:shadow-sm transition-shadow">
                    <div className="flex items-start gap-3">
                      <div className="w-8 h-8 bg-gradient-to-br from-blue-100 to-purple-100 rounded-full flex items-center justify-center text-blue-800 text-xs font-bold">
                        {post.avatar}
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <span className="font-medium text-gray-900 text-sm">{post.author}</span>
                          <Badge className={`text-xs ${getPostTypeColor(post.type)}`}>
                            {post.type.replace('-', ' ')}
                          </Badge>
                          <span className="text-xs text-gray-500">{post.timestamp}</span>
                        </div>
                        
                        <p className="text-gray-700 mb-2 text-sm">{post.content}</p>
                        
                        {post.notionLink && (
                          <a 
                            href={post.notionLink} 
                            target="_blank" 
                            rel="noopener noreferrer"
                            className="text-purple-600 hover:text-purple-800 text-sm flex items-center mb-2"
                          >
                            <BookOpen className="w-3 h-3 mr-1" />
                            View Notion Notes
                          </a>
                        )}
                        
                        {post.tags && post.tags.length > 0 && (
                          <div className="flex gap-1 mb-2 flex-wrap">
                            {post.tags.map((tag, index) => (
                              <Badge key={index} variant="secondary" className="text-xs bg-gray-50 text-gray-600">
                                {tag}
                              </Badge>
                            ))}
                          </div>
                        )}
                        
                        <div className="flex items-center gap-4 text-sm text-gray-500">
                          <button className="flex items-center gap-1 hover:text-red-500 transition-colors text-xs">
                            <Heart className="w-3 h-3" />
                            {post.likes}
                          </button>
                          <button className="flex items-center gap-1 hover:text-blue-500 transition-colors text-xs">
                            <Reply className="w-3 h-3" />
                            {post.replies} replies
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </div>
        </div>
      </div>
    </AppLayout>
  );
};

export default Community;
