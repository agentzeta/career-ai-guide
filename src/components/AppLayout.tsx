
import React from 'react';
import { SidebarProvider, SidebarInset, SidebarTrigger } from '@/components/ui/sidebar';
import { AppSidebar } from './AppSidebar';
import Navigation from './Navigation';

interface AppLayoutProps {
  children: React.ReactNode;
}

const AppLayout: React.FC<AppLayoutProps> = ({ children }) => {
  return (
    <SidebarProvider>
      <div className="min-h-screen flex w-full bg-gradient-to-br from-cyan-50/30 to-teal-50/30">
        <AppSidebar />
        <SidebarInset className="flex-1">
          <div className="flex flex-col min-h-screen">
            {/* Top Navigation */}
            <Navigation />
            
            {/* Main Content with top padding for fixed navigation */}
            <main className="flex-1 pt-16 p-6 bg-white/60 backdrop-blur-sm">
              <div className="max-w-7xl mx-auto">
                {children}
              </div>
            </main>
            
            <footer className="bg-gradient-to-r from-cyan-50 to-teal-50 border-t-2 border-cyan-200 py-4 px-6">
              <div className="max-w-7xl mx-auto text-center text-sm text-cyan-700">
                © 2025 Your Talent. Ace your career one step at a time, with AI intelligence.
              </div>
            </footer>
          </div>
        </SidebarInset>
      </div>
    </SidebarProvider>
  );
};

export default AppLayout;
