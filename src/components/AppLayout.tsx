
import React from 'react';
import { SidebarProvider, SidebarInset, SidebarTrigger } from '@/components/ui/sidebar';
import { AppSidebar } from './AppSidebar';
import Navigation from './Navigation';
import QuickActionsSidebar from './common/QuickActionsSidebar';
import { ThemeProvider } from './common/DarkModeToggle';

interface AppLayoutProps {
  children: React.ReactNode;
}

const AppLayout: React.FC<AppLayoutProps> = ({ children }) => {
  return (
    <ThemeProvider>
      <SidebarProvider>
        <div className="min-h-screen flex w-full bg-gradient-to-br from-cyan-50/30 to-teal-50/30 dark:from-gray-900 dark:to-gray-800">
          <AppSidebar />
          <SidebarInset className="flex-1">
            <div className="flex flex-col min-h-screen">
              {/* Top Navigation */}
              <Navigation />
              
              {/* Main Content with top padding for fixed navigation */}
              <main className="flex-1 pt-16 p-6 bg-white/60 backdrop-blur-sm dark:bg-gray-900/60">
                <div className="max-w-7xl mx-auto">
                  {children}
                </div>
              </main>
              
              <footer className="bg-gradient-to-r from-cyan-50 to-teal-50 dark:from-gray-800 dark:to-gray-700 border-t-2 border-cyan-200 dark:border-gray-600 py-4 px-6">
                <div className="max-w-7xl mx-auto text-center text-sm text-cyan-700 dark:text-gray-300">
                  © 2025 Your Talent. Ace your career one step at a time, with AI intelligence.
                </div>
              </footer>
            </div>
          </SidebarInset>
          <QuickActionsSidebar />
        </div>
      </SidebarProvider>
    </ThemeProvider>
  );
};

export default AppLayout;
