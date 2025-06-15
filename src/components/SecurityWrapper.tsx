
import React, { useEffect } from 'react';
import { SecurityProvider } from '@/contexts/SecurityContext';
import { useToast } from '@/hooks/use-toast';

interface SecurityWrapperProps {
  children: React.ReactNode;
}

const SecurityWrapper: React.FC<SecurityWrapperProps> = ({ children }) => {
  const { toast } = useToast();

  useEffect(() => {
    // Check for secure connection
    if (window.location.protocol !== 'https:' && window.location.hostname !== 'localhost') {
      toast({
        title: "Insecure Connection",
        description: "Please use HTTPS for secure access to this application.",
        variant: "destructive"
      });
    }

    // Disable right-click context menu in production
    if (process.env.NODE_ENV === 'production') {
      const handleContextMenu = (e: MouseEvent) => {
        e.preventDefault();
      };
      
      document.addEventListener('contextmenu', handleContextMenu);
      
      return () => {
        document.removeEventListener('contextmenu', handleContextMenu);
      };
    }
  }, [toast]);

  return (
    <SecurityProvider>
      {children}
    </SecurityProvider>
  );
};

export default SecurityWrapper;
