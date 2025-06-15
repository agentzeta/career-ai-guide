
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
    <Sidebar className="w-64 bg-white border-r-2 border-cyan-200 shadow-lg">
      <SidebarHeader className="border-b border-cyan-200 bg-gradient-to-r from-cyan-50 to-teal-50 backdrop-blur-sm">
        <div className="flex items-center space-x-3 px-3 py-4">
          <div className="relative">
            <Sparkles className="text-cyan-600" size={28} />
            <div className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-gradient-to-r from-cyan-400 to-teal-400 rounded-full animate-pulse"></div>
          </div>
          <div className="flex flex-col">
            <span className="text-xl font-black bg-gradient-to-r from-cyan-600 via-teal-600 to-cyan-700 bg-clip-text text-transparent leading-none tracking-wider lowercase">
              your talent
            </span>
            <span className="text-[10px] text-cyan-500 font-semibold tracking-[0.15em] uppercase mt-0.5">
              ai career platform
            </span>
          </div>
        </div>
      </SidebarHeader>
      
      <SidebarContent className="bg-white">
        <SidebarNavigation />
        <SidebarNewsFeed />
        <SidebarNewsletter />
      </SidebarContent>
      
      <SidebarFooter className="border-t border-cyan-200 bg-gradient-to-r from-cyan-50 to-teal-50 backdrop-blur-sm">
        <SidebarUserSection />
      </SidebarFooter>
    </Sidebar>
  );
}
