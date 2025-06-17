
import React from 'react';
import {
  SidebarGroup,
  SidebarGroupContent,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from '@/components/ui/sidebar';
import { User, LogOut } from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';
import { useToast } from '@/hooks/use-toast';

export function SidebarUserSection() {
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

  const displayName = user?.user_metadata?.username || 
                      user?.user_metadata?.full_name || 
                      user?.email?.split('@')[0] || 
                      'User';

  return (
    <SidebarGroup>
      <SidebarGroupContent>
        <SidebarMenu>
          {user && (
            <SidebarMenuItem>
              <div className="flex items-center gap-3 w-full min-w-0 px-3 py-2 rounded-lg text-cyan-600 bg-white font-medium">
                <User size={16} className="flex-shrink-0" />
                <span className="truncate text-sm lowercase">{displayName}</span>
              </div>
            </SidebarMenuItem>
          )}
          <SidebarMenuItem>
            <SidebarMenuButton 
              onClick={handleSignOut} 
              className="w-full min-w-0 overflow-hidden"
            >
              <div className="flex items-center gap-3 w-full min-w-0 px-3 py-2 rounded-lg transition-colors text-cyan-600 bg-white hover:text-teal-700 hover:bg-gradient-to-r hover:from-cyan-50 hover:to-teal-50 font-medium">
                <LogOut size={16} className="flex-shrink-0" />
                <span className="truncate text-sm lowercase">sign out</span>
              </div>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarGroupContent>
    </SidebarGroup>
  );
}
