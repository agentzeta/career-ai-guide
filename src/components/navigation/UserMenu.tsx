
import React from 'react';
import { Button } from '@/components/ui/button';
import { User, LogOut } from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';
import { useToast } from '@/hooks/use-toast';

export const UserMenu: React.FC = () => {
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
    <div className="hidden lg:flex flex-col items-end space-y-1 flex-shrink-0 absolute top-2 right-4">
      {user && (
        <div className="flex items-center space-x-2 px-2 py-1 bg-gradient-to-r from-cyan-50 to-teal-50 rounded-lg border border-cyan-200">
          <User size={12} className="text-cyan-600" />
          <span className="text-xs text-cyan-700 font-medium lowercase">
            {displayName}
          </span>
        </div>
      )}
      <Button
        variant="ghost"
        size="sm"
        onClick={handleSignOut}
        className="text-cyan-600 hover:text-teal-700 hover:bg-gradient-to-r hover:from-cyan-50 hover:to-teal-50 border-2 border-transparent hover:border-cyan-200 transition-all text-xs h-6 px-2"
      >
        <LogOut size={12} className="mr-1" />
        <span className="lowercase">sign out</span>
      </Button>
    </div>
  );
};
