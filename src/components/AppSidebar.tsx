
import React from 'react';
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
} from '@/components/ui/sidebar';
import { Sparkles } from 'lucide-react';
import { SidebarNavigation } from './sidebar/SidebarNavigation';
import SidebarNewsFeed from './sidebar/SidebarNewsFeed';
import { SidebarNewsletter } from './sidebar/SidebarNewsletter';
import { SidebarUserSection } from './sidebar/SidebarUserSection';

export function AppSidebar() {
  return (
    <Sidebar className="w-64 bg-gradient-to-b from-cyan-50 to-teal-50 border-r-2 border-cyan-200">
      <SidebarHeader className="border-b border-cyan-200 bg-white/50 backdrop-blur-sm">
        <div className="flex items-center space-x-2 px-3 py-3">
          <div className="relative">
            <Sparkles className="text-cyan-600" size={28} />
            <div className="absolute -top-1 -right-1 w-3 h-3 bg-gradient-to-r from-cyan-400 to-teal-400 rounded-full animate-pulse"></div>
          </div>
          <div className="flex flex-col">
            <span className="text-xl font-bold bg-gradient-to-r from-cyan-600 to-teal-600 bg-clip-text text-transparent">
              Your Talent
            </span>
            <span className="text-xs text-cyan-500 font-medium">AI-Powered Career Growth</span>
          </div>
        </div>
      </SidebarHeader>
      
      <SidebarContent className="bg-gradient-to-b from-cyan-50/50 to-teal-50/50">
        <SidebarNavigation />
        <SidebarNewsFeed />
        <SidebarNewsletter />
      </SidebarContent>
      
      <SidebarFooter className="border-t border-cyan-200 bg-white/30 backdrop-blur-sm">
        <SidebarUserSection />
      </SidebarFooter>
    </Sidebar>
  );
}
