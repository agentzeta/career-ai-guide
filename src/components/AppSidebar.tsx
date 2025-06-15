
import React from 'react';
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
} from '@/components/ui/sidebar';
import { Brain } from 'lucide-react';
import { SidebarNavigation } from './sidebar/SidebarNavigation';
import { SidebarNewsFeed } from './sidebar/SidebarNewsFeed';
import { SidebarNewsletter } from './sidebar/SidebarNewsletter';
import { SidebarUserSection } from './sidebar/SidebarUserSection';

export function AppSidebar() {
  return (
    <Sidebar className="w-64">
      <SidebarHeader>
        <div className="flex items-center space-x-2 px-2 py-2">
          <Brain className="text-blue-600" size={24} />
          <span className="text-lg font-light text-blue-900">CareerAI Pro</span>
        </div>
      </SidebarHeader>
      
      <SidebarContent>
        <SidebarNavigation />
        <SidebarNewsFeed />
        <SidebarNewsletter />
      </SidebarContent>
      
      <SidebarFooter>
        <SidebarUserSection />
      </SidebarFooter>
    </Sidebar>
  );
}
