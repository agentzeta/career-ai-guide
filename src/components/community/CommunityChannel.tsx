import React, { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { 
  MessageSquare, 
  Trash2, 
  Plus, 
  ExternalLink, 
  BookOpen,
  Shield,
  Calendar
} from 'lucide-react';

interface ChannelMessage {
  id: string;
  title: string;
  content: string;
  type: 'resource' | 'announcement' | 'link';
  url?: string;
  timestamp: Date;
  isAdmin?: boolean;
}

interface CommunityChannelProps {
  isAdminMode?: boolean;
}

const CommunityChannel = ({ isAdminMode = false }: CommunityChannelProps) => {
  const [messages, setMessages] = useState<ChannelMessage[]>([
    {
      id: '1',
      title: 'Welcome to CareerAI Pro Community',
      content: 'Join our learning journey! Share your progress, ask questions, and connect with fellow career developers.',
      type: 'announcement',
      timestamp: new Date('2024-01-15'),
      isAdmin: true
    },
    {
      id: '2',
      title: 'Essential AI Learning Resources',
      content: 'Check out these curated resources for AI and machine learning fundamentals.',
      type: 'resource',
      url: 'https://github.com/microsoft/AI-For-Beginners',
      timestamp: new Date('2024-01-14'),
      isAdmin: true
    },
    {
      id: '3',
      title: 'Weekly Learning Challenge',
      content: 'This week\'s challenge: Complete a Python project and share your GitHub repo in the community chat!',
      type: 'announcement',
      timestamp: new Date('2024-01-13'),
      isAdmin: true
    }
  ]);

  const [newMessage, setNewMessage] = useState({
    title: '',
    content: '',
    type: 'announcement' as 'resource' | 'announcement' | 'link',
    url: ''
  });

  const [showAddForm, setShowAddForm] = useState(false);

  const handleAddMessage = () => {
    if (newMessage.title && newMessage.content) {
      const message: ChannelMessage = {
        id: Date.now().toString(),
        title: newMessage.title,
        content: newMessage.content,
        type: newMessage.type,
        url: newMessage.url || undefined,
        timestamp: new Date(),
        isAdmin: true
      };
      setMessages([message, ...messages]);
      setNewMessage({ title: '', content: '', type: 'announcement', url: '' });
      setShowAddForm(false);
    }
  };

  const handleDeleteMessage = (id: string) => {
    setMessages(messages.filter(msg => msg.id !== id));
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'resource': return <BookOpen className="w-4 h-4" />;
      case 'link': return <ExternalLink className="w-4 h-4" />;
      default: return <MessageSquare className="w-4 h-4" />;
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'resource': return 'bg-emerald-100 text-emerald-700';
      case 'link': return 'bg-blue-100 text-blue-700';
      default: return 'bg-purple-100 text-purple-700';
    }
  };

  return (
    <div className="h-full flex flex-col">
      {/* Header */}
      <div className="p-4 border-b border-slate-200 bg-gradient-to-r from-blue-50 to-purple-50">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Shield className="w-5 h-5 text-blue-600" />
            <h2 className="text-lg font-medium text-slate-900">Admin Channel</h2>
            <Badge className="bg-green-100 text-green-700 border-green-200">Official</Badge>
            {isAdminMode && (
              <Badge className="bg-red-100 text-red-700 border-red-200">
                <Shield className="w-3 h-3 mr-1" />
                Admin Mode
              </Badge>
            )}
          </div>
          {isAdminMode && (
            <Button
              onClick={() => setShowAddForm(!showAddForm)}
              size="sm"
              className="bg-blue-500 hover:bg-blue-600 text-white"
            >
              <Plus className="w-4 h-4 mr-1" />
              Add Post
            </Button>
          )}
        </div>
        <p className="text-sm text-slate-600 mt-1">Resources & announcements</p>
      </div>

      {/* Add Message Form - Only show in admin mode */}
      {showAddForm && isAdminMode && (
        <div className="p-4 border-b border-slate-200 bg-slate-50">
          <div className="space-y-3">
            <input
              type="text"
              placeholder="Message title..."
              value={newMessage.title}
              onChange={(e) => setNewMessage({ ...newMessage, title: e.target.value })}
              className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <Textarea
              placeholder="Message content..."
              value={newMessage.content}
              onChange={(e) => setNewMessage({ ...newMessage, content: e.target.value })}
              className="min-h-[80px]"
            />
            <div className="flex space-x-2">
              <select
                value={newMessage.type}
                onChange={(e) => setNewMessage({ ...newMessage, type: e.target.value as any })}
                className="px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="announcement">Announcement</option>
                <option value="resource">Resource</option>
                <option value="link">Link</option>
              </select>
              {(newMessage.type === 'resource' || newMessage.type === 'link') && (
                <input
                  type="url"
                  placeholder="URL (optional)"
                  value={newMessage.url}
                  onChange={(e) => setNewMessage({ ...newMessage, url: e.target.value })}
                  className="flex-1 px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              )}
            </div>
            <div className="flex space-x-2">
              <Button onClick={handleAddMessage} size="sm" className="bg-emerald-500 hover:bg-emerald-600 text-white">
                Post Message
              </Button>
              <Button onClick={() => setShowAddForm(false)} variant="outline" size="sm">
                Cancel
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* Messages List */}
      <div className="flex-1 overflow-y-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 p-4">
          {messages.map((message) => (
            <Card key={message.id} className="p-4 border border-slate-200 hover:shadow-md transition-shadow">
              <div className="flex justify-between items-start mb-2">
                <div className="flex items-center space-x-2">
                  <Badge className={getTypeColor(message.type)}>
                    {getTypeIcon(message.type)}
                    <span className="ml-1 capitalize">{message.type}</span>
                  </Badge>
                  {message.isAdmin && (
                    <Badge variant="outline" className="text-xs">
                      <Shield className="w-3 h-3 mr-1" />
                      Admin
                    </Badge>
                  )}
                </div>
                {isAdminMode && (
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => handleDeleteMessage(message.id)}
                    className="text-red-500 hover:text-red-700 hover:bg-red-50 h-8 w-8 p-0"
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                )}
              </div>
              
              <h3 className="font-medium text-slate-900 mb-2 text-sm">{message.title}</h3>
              <p className="text-xs text-slate-600 mb-3 leading-relaxed">{message.content}</p>
              
              {message.url && (
                <a
                  href={message.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center text-xs text-blue-600 hover:text-blue-800 mb-2"
                >
                  <ExternalLink className="w-3 h-3 mr-1" />
                  View Resource
                </a>
              )}
              
              <div className="flex items-center text-xs text-slate-400 mt-2">
                <Calendar className="w-3 h-3 mr-1" />
                {message.timestamp.toLocaleDateString()}
              </div>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
};

export default CommunityChannel;
