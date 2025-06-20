
import React, { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { MessageSquare, Users, Calendar, Video, TrendingUp, Star } from 'lucide-react';
import CommunityHeader from '@/components/community/CommunityHeader';
import CommunityChat from '@/components/community/CommunityChat';
import CommunityPostForm from '@/components/community/CommunityPostForm';
import CommunityPost from '@/components/community/CommunityPost';
import LiveVideoConferencing from '@/components/community/LiveVideoConferencing';
import AdminAnnouncements from '@/components/community/AdminAnnouncements';
import ThreadSystem from '@/components/community/ThreadSystem';
import BreadcrumbNav from '@/components/common/BreadcrumbNav';
import CallToAction from '@/components/common/CallToAction';
import { useNavigate } from 'react-router-dom';

const Community = () => {
  const navigate = useNavigate();
  const [activeChannel, setActiveChannel] = useState('general');
  
  // Add state for community post form
  const [newPost, setNewPost] = useState({
    type: 'general' as 'general' | 'learning-journey' | 'notion-notes' | 'question',
    content: '',
    notionLink: '',
    tags: ''
  });

  const breadcrumbItems = [
    { label: 'Home', path: '/' },
    { label: 'Community', current: true }
  ];

  const channels = [
    { id: 'general', name: 'General Discussion', members: 1234, icon: MessageSquare },
    { id: 'career-advice', name: 'Career Advice', members: 856, icon: TrendingUp },
    { id: 'job-search', name: 'Job Search Tips', members: 642, icon: Users },
    { id: 'interviews', name: 'Interview Experiences', members: 523, icon: Star },
  ];

  const mockPosts = [
    {
      id: 1,
      type: 'general',
      author: 'Sarah Johnson',
      avatar: '/placeholder.svg',
      content: 'Just landed my dream job at a tech startup! The interview tips from this community were invaluable. Thank you everyone!',
      timestamp: '2 hours ago',
      likes: 24,
      replies: 8,
      tags: ['success-story', 'tech', 'startup']
    },
    {
      id: 2,
      type: 'question',
      author: 'Mike Chen',
      avatar: '/placeholder.svg',
      content: 'Has anyone here transitioned from marketing to UX design? Looking for advice on building a portfolio.',
      timestamp: '4 hours ago',
      likes: 12,
      replies: 15,
      tags: ['career-change', 'ux-design', 'portfolio']
    }
  ];

  const getPostTypeColor = (type: string) => {
    switch (type) {
      case 'general': return 'bg-gray-50 text-gray-700 border-gray-200';
      case 'learning-journey': return 'bg-blue-50 text-blue-700 border-blue-200';
      case 'notion-notes': return 'bg-purple-50 text-purple-700 border-purple-200';
      case 'question': return 'bg-orange-50 text-orange-700 border-orange-200';
      default: return 'bg-gray-50 text-gray-700 border-gray-200';
    }
  };

  const handleAddPost = () => {
    console.log('Adding post:', newPost);
    // Reset form after adding
    setNewPost({
      type: 'general',
      content: '',
      notionLink: '',
      tags: ''
    });
  };

  return (
    <div className="space-y-6">
      <BreadcrumbNav items={breadcrumbItems} showBackButton={false} />
      <CommunityHeader />
      
      <Tabs defaultValue="discussions" className="w-full">
        <TabsList className="grid w-full grid-cols-5">
          <TabsTrigger value="discussions">Discussions</TabsTrigger>
          <TabsTrigger value="threads">Threads</TabsTrigger>
          <TabsTrigger value="channels">Channels</TabsTrigger>
          <TabsTrigger value="events">Live Events</TabsTrigger>
          <TabsTrigger value="members">Members</TabsTrigger>
        </TabsList>
        
        <TabsContent value="discussions" className="space-y-6">
          <div className="grid gap-6 lg:grid-cols-3">
            <div className="lg:col-span-2 space-y-6">
              <CommunityPostForm 
                newPost={newPost}
                setNewPost={setNewPost}
                onAddPost={handleAddPost}
              />
              
              <div className="space-y-4">
                {mockPosts.map((post) => (
                  <CommunityPost 
                    key={post.id} 
                    post={post} 
                    getPostTypeColor={getPostTypeColor}
                  />
                ))}
              </div>
            </div>
            
            <div className="space-y-6">
              <Card className="p-6">
                <h3 className="text-lg font-semibold mb-4 flex items-center">
                  <TrendingUp className="w-5 h-5 mr-2 text-blue-600" />
                  Trending Topics
                </h3>
                <div className="space-y-2">
                  {['#remote-work', '#interview-tips', '#salary-negotiation', '#career-change', '#networking'].map((tag) => (
                    <div key={tag} className="flex items-center justify-between p-2 hover:bg-gray-50 rounded-lg cursor-pointer">
                      <span className="text-blue-600 font-medium">{tag}</span>
                      <span className="text-sm text-gray-500">{Math.floor(Math.random() * 100) + 10}</span>
                    </div>
                  ))}
                </div>
              </Card>
              
              <Card className="p-6">
                <h3 className="text-lg font-semibold mb-4 flex items-center">
                  <Star className="w-5 h-5 mr-2 text-yellow-600" />
                  Top Contributors
                </h3>
                <div className="space-y-3">
                  {['Alex Rivera', 'Jordan Smith', 'Taylor Johnson'].map((name, index) => (
                    <div key={name} className="flex items-center space-x-3">
                      <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white text-sm font-medium">
                        {name.split(' ').map(n => n[0]).join('')}
                      </div>
                      <div className="flex-1">
                        <div className="font-medium">{name}</div>
                        <div className="text-sm text-gray-500">{(index + 1) * 156} points</div>
                      </div>
                    </div>
                  ))}
                </div>
              </Card>
            </div>
          </div>
        </TabsContent>

        <TabsContent value="threads" className="space-y-6">
          <ThreadSystem />
        </TabsContent>
        
        <TabsContent value="channels" className="space-y-6">
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {channels.map((channel) => {
              const Icon = channel.icon;
              return (
                <Card key={channel.id} className="p-6 hover:shadow-lg transition-shadow cursor-pointer">
                  <div className="flex items-center space-x-3 mb-3">
                    <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                      <Icon className="w-5 h-5 text-blue-600" />
                    </div>
                    <div>
                      <h3 className="font-semibold">{channel.name}</h3>
                      <p className="text-sm text-gray-500">{channel.members} members</p>
                    </div>
                  </div>
                  <Button 
                    variant="outline" 
                    className="w-full"
                    onClick={() => setActiveChannel(channel.id)}
                  >
                    Join Channel
                  </Button>
                </Card>
              );
            })}
          </div>
          
          {activeChannel && (
            <Card className="p-6">
              <CommunityChat />
            </Card>
          )}
        </TabsContent>
        
        <TabsContent value="events" className="space-y-6">
          <LiveVideoConferencing />
        </TabsContent>
        
        <TabsContent value="members" className="space-y-6">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {[...Array(12)].map((_, i) => (
              <Card key={i} className="p-6 text-center">
                <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full mx-auto mb-4 flex items-center justify-center text-white text-xl font-bold">
                  {String.fromCharCode(65 + i)}{String.fromCharCode(65 + (i + 3) % 26)}
                </div>
                <h3 className="font-semibold mb-2">Member {i + 1}</h3>
                <p className="text-sm text-gray-500 mb-4">Software Engineer</p>
                <Button variant="outline" size="sm">Connect</Button>
              </Card>
            ))}
          </div>
        </TabsContent>
      </Tabs>

      {/* Admin Announcements */}
      <AdminAnnouncements />

      {/* Call to Action */}
      <CallToAction
        title="Ready to Connect with Fellow Professionals?"
        description="Join discussions, share your experiences, and learn from others in our growing community."
        primaryAction={{
          label: "Start a Thread",
          onClick: () => console.log('Start thread')
        }}
        secondaryAction={{
          label: "Join a Channel",
          onClick: () => console.log('Join channel')
        }}
      />
    </div>
  );
};

export default Community;
