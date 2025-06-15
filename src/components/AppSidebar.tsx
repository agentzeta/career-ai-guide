
import React from 'react';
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
  Users
} from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';
import { useToast } from '@/hooks/use-toast';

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

export function AppSidebar() {
  const location = useLocation();
  const { user, signOut } = useAuth();
  const { toast } = useToast();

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

  const isActive = (path: string) => {
    // Handle dashboard route for Home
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
    <Sidebar>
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
    </Sidebar>
  );
}
