
import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from '@/components/ui/sidebar';
import {
  Brain,
  Home,
  Target,
  Award,
  Video,
  BookOpen,
  Briefcase,
  Wrench,
  Notebook,
  User,
  LogOut,
  Users,
  Mail
} from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';
import { useToast } from '@/hooks/use-toast';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

const navigationItems = [
  {
    title: "Home",
    url: "/dashboard",
    icon: Home,
  },
  {
    title: "Assess Your Skills",
    url: "/skills",
    icon: Award,
  },
  {
    title: "Create Learning Path",
    url: "/learning-path",
    icon: Target,
  },
  {
    title: "Interview Practice",
    url: "/interview",
    icon: Video,
  },
  {
    title: "Career Tools",
    url: "/resume-builder",
    icon: Wrench,
  },
  {
    title: "Browse Jobs & Apply",
    url: "/jobs",
    icon: Briefcase,
  },
  {
    title: "Learning Resources",
    url: "/learning-resources",
    icon: BookOpen,
  },
  {
    title: "My Career Notebook",
    url: "/career-notebook",
    icon: Notebook,
  },
  {
    title: "Community",
    url: "/community",
    icon: Users,
  },
];

interface NewsItem {
  id: number;
  title: string;
  source: string;
  publishedAt: string;
}

export function AppSidebar() {
  const location = useLocation();
  const { user, signOut } = useAuth();
  const { toast } = useToast();
  const [email, setEmail] = useState('');
  const [isSubscribed, setIsSubscribed] = useState(false);
  const [newsItems, setNewsItems] = useState<NewsItem[]>([]);

  // Mock news data for horizontal scroll
  const mockNews: NewsItem[] = [
    {
      id: 1,
      title: "OpenAI Releases GPT-5 with Enhanced Reasoning",
      source: "TechCrunch",
      publishedAt: "2h ago"
    },
    {
      id: 2,
      title: "Boston Dynamics Robot Achieves Human-Level Dexterity",
      source: "MIT Tech Review",
      publishedAt: "4h ago"
    },
    {
      id: 3,
      title: "Microsoft Copilot Gets Multi-Agent Capabilities",
      source: "The Verge",
      publishedAt: "6h ago"
    },
    {
      id: 4,
      title: "Tesla Optimus Robot Begins Factory Testing",
      source: "Reuters",
      publishedAt: "8h ago"
    }
  ];

  useEffect(() => {
    setNewsItems(mockNews);
  }, []);

  const handleSignOut = async () => {
    try {
      await signOut();
      toast({
        title: "Signed out",
        description: "You've been signed out successfully."
      });
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to sign out. Please try again.",
        variant: "destructive"
      });
    }
  };

  const handleSubscribe = () => {
    if (email.trim()) {
      setIsSubscribed(true);
      setEmail('');
      toast({
        title: "Subscribed!",
        description: "You'll receive weekly AI updates."
      });
    }
  };

  const isActive = (path: string) => {
    if (path === '/dashboard' && (location.pathname === '/dashboard' || location.pathname === '/')) {
      return true;
    }
    return location.pathname === path;
  };

  const displayName = user?.user_metadata?.username || 
                      user?.user_metadata?.full_name || 
                      user?.email?.split('@')[0] || 
                      'User';

  return (
    <Sidebar className="w-80">
      <SidebarHeader>
        <div className="flex items-center space-x-2 px-2 py-2">
          <Brain className="text-blue-600" size={24} />
          <span className="text-lg font-light text-blue-900">CareerAI Pro</span>
        </div>
      </SidebarHeader>
      
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel className="text-blue-700">Navigation</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {navigationItems.map((item) => {
                const Icon = item.icon;
                return (
                  <SidebarMenuItem key={item.title}>
                    <SidebarMenuButton asChild isActive={isActive(item.url)}>
                      <Link to={item.url} className={`${isActive(item.url) ? 'text-white bg-blue-200 font-medium' : 'text-blue-600 hover:text-blue-800 hover:bg-blue-50'}`}>
                        <Icon size={16} />
                        <span>{item.title}</span>
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                );
              })}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        {/* News Feed Section */}
        <SidebarGroup>
          <SidebarGroupLabel className="text-blue-700">AI News Feed</SidebarGroupLabel>
          <SidebarGroupContent>
            <div className="h-32 overflow-hidden relative bg-gradient-to-r from-blue-25 to-purple-25 rounded-lg border border-blue-50">
              <div className="flex animate-scroll-right space-x-4 py-2">
                {[...newsItems, ...newsItems].map((item, index) => (
                  <div key={`${item.id}-${index}`} className="flex-shrink-0 bg-white rounded-md p-2 border border-blue-100 min-w-[200px] max-w-[250px]">
                    <h4 className="text-xs font-medium text-gray-800 mb-1 line-clamp-2">{item.title}</h4>
                    <div className="flex justify-between text-xs text-gray-500">
                      <span>{item.source}</span>
                      <span>{item.publishedAt}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </SidebarGroupContent>
        </SidebarGroup>

        {/* Newsletter Subscription */}
        <SidebarGroup>
          <SidebarGroupLabel className="text-blue-700">Newsletter</SidebarGroupLabel>
          <SidebarGroupContent>
            {isSubscribed ? (
              <div className="text-center py-3 bg-green-25 rounded-lg border border-green-100">
                <div className="text-sm text-green-600 mb-1">✓ Subscribed!</div>
                <p className="text-xs text-gray-500">Weekly AI updates</p>
              </div>
            ) : (
              <div className="space-y-2">
                <p className="text-xs text-gray-600">Get weekly AI & robotics updates</p>
                <Input
                  type="email"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="text-sm h-8"
                />
                <Button 
                  onClick={handleSubscribe}
                  size="sm"
                  className="w-full h-8"
                  disabled={!email.trim()}
                >
                  <Mail className="w-3 h-3 mr-1" />
                  Subscribe
                </Button>
              </div>
            )}
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
      
      <SidebarFooter>
        <SidebarGroup>
          <SidebarGroupContent>
            <SidebarMenu>
              {user && (
                <SidebarMenuItem>
                  <div className="flex items-center space-x-2 px-2 py-1 text-sm text-blue-600">
                    <User size={14} />
                    <span className="truncate">{displayName}</span>
                  </div>
                </SidebarMenuItem>
              )}
              <SidebarMenuItem>
                <SidebarMenuButton onClick={handleSignOut} className="text-blue-600 hover:text-blue-800 hover:bg-blue-50">
                  <LogOut size={16} />
                  <span>Sign Out</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarFooter>

      <style jsx>{`
        @keyframes scroll-right {
          0% {
            transform: translateX(-100%);
          }
          100% {
            transform: translateX(100%);
          }
        }
        .animate-scroll-right {
          animation: scroll-right 30s linear infinite;
        }
      `}</style>
    </Sidebar>
  );
}
