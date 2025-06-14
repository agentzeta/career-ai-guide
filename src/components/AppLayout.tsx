
import React from 'react';
import { SidebarProvider, SidebarInset, SidebarTrigger } from '@/components/ui/sidebar';
import { AppSidebar } from './AppSidebar';

interface AppLayoutProps {
  children: React.ReactNode;
}

const AppLayout: React.FC<AppLayoutProps> = ({ children }) => {
  return (
    <SidebarProvider>
      <div className="min-h-screen flex w-full bg-gray-50">
        <AppSidebar />
        <SidebarInset className="flex-1">
          <div className="flex flex-col min-h-screen">
            <header className="sticky top-0 z-10 bg-white border-b border-gray-200 shadow-sm px-4 py-3">
              <div className="flex items-center justify-between">
                <SidebarTrigger />
                <div className="text-sm text-gray-500">
                  Welcome to CareerAI Pro
                </div>
              </div>
            </header>
            <main className="flex-1 p-6 bg-white">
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
