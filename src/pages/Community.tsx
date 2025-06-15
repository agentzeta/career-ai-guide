
import React, { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { MessageSquare, Users } from 'lucide-react';
import AppLayout from '@/components/AppLayout';
import CommunityHeader from '@/components/community/CommunityHeader';
import AdminChannelForm from '@/components/community/AdminChannelForm';
import AdminChannelMessage from '@/components/community/AdminChannelMessage';
import CommunityPostForm from '@/components/community/CommunityPostForm';
import CommunityPost from '@/components/community/CommunityPost';

interface ChannelMessage {
  id: number;
  type: 'announcement' | 'resource' | 'link';
  title: string;
  content: string;
  link?: string;
  author: string;
  timestamp: string;
  isAdmin: boolean;
}

interface ChatPost {
  id: number;
  type: 'general' | 'learning-journey' | 'notion-notes' | 'question';
  author: string;
  content: string;
  tags?: string[];
  timestamp: string;
  likes: number;
  replies: number;
  avatar: string;
  notionLink?: string;
}

const Community = () => {
  const [channelMessages, setChannelMessages] = useState<ChannelMessage[]>([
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

  const [chatPosts, setChatPosts] = useState<ChatPost[]>([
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

  const [newChannelMessage, setNewChannelMessage] = useState<{
    type: 'announcement' | 'resource' | 'link';
    title: string;
    content: string;
    link: string;
  }>({
    type: 'announcement',
    title: '',
    content: '',
    link: ''
  });

  const [newChatPost, setNewChatPost] = useState<{
    type: 'general' | 'learning-journey' | 'notion-notes' | 'question';
    content: string;
    notionLink: string;
    tags: string;
  }>({
    type: 'general',
    content: '',
    notionLink: '',
    tags: ''
  });

  const handleAddChannelMessage = () => {
    if (newChannelMessage.title && newChannelMessage.content) {
      const message: ChannelMessage = {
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
      const post: ChatPost = {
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
        <CommunityHeader />

        <div className="grid grid-cols-12 gap-6 h-[calc(100vh-200px)]">
          {/* Left Column - Admin Channel (Narrow) */}
          <div className="col-span-4 space-y-4">
            <Card className="p-4 bg-gradient-to-br from-green-25 to-emerald-25 border-green-100 h-full flex flex-col">
              <div className="flex items-center mb-4">
                <MessageSquare className="w-5 h-5 text-green-600 mr-2" />
                <h2 className="text-lg font-semibold text-gray-900">Admin Channel</h2>
                <Badge className="ml-2 bg-green-50 text-green-700 border-green-200">Official</Badge>
              </div>
              
              <AdminChannelForm
                newMessage={newChannelMessage}
                setNewMessage={setNewChannelMessage}
                onAddMessage={handleAddChannelMessage}
              />

              <div className="space-y-3 flex-1 overflow-y-auto">
                {channelMessages.map((message) => (
                  <AdminChannelMessage
                    key={message.id}
                    message={message}
                    onDelete={handleDeleteChannelMessage}
                    getMessageTypeColor={getMessageTypeColor}
                  />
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

              <CommunityPostForm
                newPost={newChatPost}
                setNewPost={setNewChatPost}
                onAddPost={handleAddChatPost}
              />

              <div className="space-y-3 flex-1 overflow-y-auto">
                {chatPosts.map((post) => (
                  <CommunityPost
                    key={post.id}
                    post={post}
                    getPostTypeColor={getPostTypeColor}
                  />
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
