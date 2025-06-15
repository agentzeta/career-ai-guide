
import React from 'react';
import { SidebarProvider, SidebarInset, SidebarTrigger } from '@/components/ui/sidebar';
import { AppSidebar } from './AppSidebar';
import Navigation from './Navigation';
import NewsFeedColumn from './NewsFeedColumn';

interface AppLayoutProps {
  children: React.ReactNode;
}

const AppLayout: React.FC<AppLayoutProps> = ({ children }) => {
  return (
    <SidebarProvider>
      <div className="min-h-screen flex w-full bg-gray-50">
        <AppSidebar />
        <NewsFeedColumn />
        <SidebarInset className="flex-1">
          <div className="flex flex-col min-h-screen">
            {/* Top Navigation */}
            <Navigation />
            
            {/* Main Content with top padding for fixed navigation */}
            <main className="flex-1 pt-16 p-6 bg-white">
              <div className="max-w-7xl mx-auto">
                {children}
              </div>
            </main>
            
            <footer className="bg-gray-50 border-t border-gray-200 py-4 px-6">
              <div className="max-w-7xl mx-auto text-center text-sm text-gray-500">
                © 2024 CareerAI Pro. Empowering careers with AI intelligence.
              </div>
            </footer>
          </div>
        </SidebarInset>
      </div>
    </SidebarProvider>
  );
};

export default AppLayout;
