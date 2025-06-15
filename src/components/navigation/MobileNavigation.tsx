
import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { 
  Home,
  Award,
  Target,
  Video,
  Wrench,
  Briefcase,
  BookOpen,
  Notebook,
  Users,
  User,
  LogOut,
  GraduationCap
} from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';
import { useToast } from '@/hooks/use-toast';

const navigation = [
  { name: 'home', href: '/dashboard', icon: Home },
  { name: 'assess your skills', href: '/skills', icon: Award },
  { name: 'create learning path', href: '/learning-path', icon: Target },
  { name: 'interview practice', href: '/interview', icon: Video },
  { name: 'career tools', href: '/resume-builder', icon: Wrench },
  { name: 'browse jobs & apply', href: '/jobs', icon: Briefcase },
  { name: 'internships', href: '/internships', icon: GraduationCap },
  { name: 'learning resources', href: '/learning-resources', icon: BookOpen },
  { name: 'my career notebook', href: '/career-notebook', icon: Notebook },
  { name: 'community', href: '/community', icon: Users },
];

interface MobileNavigationProps {
  isOpen: boolean;
  onClose: () => void;
}

export const MobileNavigation: React.FC<MobileNavigationProps> = ({ isOpen, onClose }) => {
  const location = useLocation();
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

  const isActive = (path: string) => {
    // Handle dashboard route for Home
    if (path === '/dashboard' && (location.pathname === '/dashboard' || location.pathname === '/')) {
      return true;
    }
    return location.pathname === path;
  };

  const displayName = user?.user_metadata?.username || 
                      user?.user_metadata?.full_name || 
                      user?.email?.split('@')[0] || 
                      'User';

  if (!isOpen) return null;

  return (
    <div className="lg:hidden">
      <div className="px-2 pt-2 pb-3 space-y-1 border-t-2 border-cyan-200 bg-gradient-to-b from-cyan-50/80 to-teal-50/80 backdrop-blur-sm">
        {navigation.map((item) => {
          const Icon = item.icon;
          const active = isActive(item.href);
          return (
            <Link
              key={item.name}
              to={item.href}
              className={`flex items-center space-x-2 px-3 py-2 rounded-lg text-base font-medium transition-all lowercase ${
                active
                  ? 'bg-gradient-to-r from-cyan-100 to-teal-100 text-cyan-800 border border-cyan-300'
                  : 'text-cyan-600 hover:text-teal-700 hover:bg-gradient-to-r hover:from-cyan-50 hover:to-teal-50 hover:border hover:border-cyan-200'
              }`}
              onClick={onClose}
            >
              <Icon size={18} />
              <span>{item.name}</span>
            </Link>
          );
        })}
        <div className="border-t-2 border-cyan-200 pt-2 mt-2">
          {user && (
            <div className="px-3 py-2 text-sm text-cyan-700 bg-gradient-to-r from-cyan-50 to-teal-50 rounded-lg mx-1 mb-2 border border-cyan-200 lowercase">
              <User size={16} className="inline mr-2" />
              {displayName}
            </div>
          )}
          <Button
            variant="ghost"
            className="w-full justify-start text-cyan-600 hover:text-teal-700 hover:bg-gradient-to-r hover:from-cyan-50 hover:to-teal-50 lowercase"
            onClick={() => {
              handleSignOut();
              onClose();
            }}
          >
            <LogOut size={16} className="mr-2" />
            sign out
          </Button>
        </div>
      </div>
    </div>
  );
};
