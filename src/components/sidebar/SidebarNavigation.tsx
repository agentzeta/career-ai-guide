
import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from '@/components/ui/sidebar';
import {
  Home,
  Target,
  Award,
  Video,
  BookOpen,
  Briefcase,
  Wrench,
  Notebook,
  Users,
  Settings,
} from 'lucide-react';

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
    url: "/interview-practice",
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
  {
    title: "Settings",
    url: "/settings",
    icon: Settings,
  },
];

export function SidebarNavigation() {
  const location = useLocation();

  const isActive = (path: string) => {
    if (path === '/dashboard' && (location.pathname === '/dashboard' || location.pathname === '/')) {
      return true;
    }
    return location.pathname === path;
  };

  return (
    <SidebarGroup>
      <SidebarGroupLabel className="text-cyan-600 px-2 py-1 font-semibold">Navigation</SidebarGroupLabel>
      <SidebarGroupContent className="overflow-hidden">
        <SidebarMenu>
          {navigationItems.map((item) => {
            const Icon = item.icon;
            return (
              <SidebarMenuItem key={item.title} className="w-full">
                <SidebarMenuButton 
                  asChild 
                  isActive={isActive(item.url)}
                  className="w-full min-w-0 overflow-hidden"
                >
                  <Link 
                    to={item.url} 
                    className={`flex items-center gap-3 w-full min-w-0 px-3 py-2 rounded-lg transition-colors ${
                      isActive(item.url) 
                        ? 'text-white bg-gradient-to-r from-cyan-500 to-teal-500 font-semibold shadow-md' 
                        : 'text-cyan-600 bg-white hover:text-teal-700 hover:bg-gradient-to-r hover:from-cyan-50 hover:to-teal-50 font-medium'
                    }`}
                  >
                    <Icon size={16} className="flex-shrink-0" />
                    <span className="truncate text-sm">{item.title}</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
            );
          })}
        </SidebarMenu>
      </SidebarGroupContent>
    </SidebarGroup>
  );
}
