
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
  );
}
