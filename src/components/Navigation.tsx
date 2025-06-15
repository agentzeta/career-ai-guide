
import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { 
  Sparkles, 
  Menu, 
  X,
  Home,
  Award,
  Target,
  Video,
  Wrench,
  Briefcase,
  BookOpen,
  Notebook,
  User,
  LogOut,
  Users,
  Star,
  Zap
} from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';
import { useToast } from '@/hooks/use-toast';

const Navigation = () => {
  const [isOpen, setIsOpen] = useState(false);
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

  // Navigation items with small caps and turquoise theme
  const navigation = [
    { name: 'home', href: '/dashboard', icon: Home },
    { name: 'assess your skills', href: '/skills', icon: Award },
    { name: 'create learning path', href: '/learning-path', icon: Target },
    { name: 'interview practice', href: '/interview', icon: Video },
    { name: 'career tools', href: '/resume-builder', icon: Wrench },
    { name: 'browse jobs & apply', href: '/jobs', icon: Briefcase },
    { name: 'learning resources', href: '/learning-resources', icon: BookOpen },
    { name: 'my career notebook', href: '/career-notebook', icon: Notebook },
    { name: 'community', href: '/community', icon: Users },
  ];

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

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-md border-b-2 border-cyan-200 shadow-lg">
      <div className="max-w-full mx-auto px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex items-center flex-shrink-0">
            <Link to="/dashboard" className="flex items-center space-x-3 group">
              {/* Enhanced logo container */}
              <div className="relative">
                <div className="relative w-10 h-10 bg-gradient-to-br from-cyan-400 via-teal-500 to-blue-600 rounded-xl shadow-md transform group-hover:rotate-3 transition-all duration-300 group-hover:shadow-lg">
                  <div className="absolute inset-1 bg-gradient-to-br from-white/30 to-transparent rounded-lg"></div>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <Sparkles className="text-white drop-shadow-sm group-hover:scale-110 transition-transform" size={20} />
                  </div>
                  <Star className="absolute -top-0.5 -left-0.5 w-2.5 h-2.5 text-yellow-400 animate-pulse opacity-80" />
                  <Zap className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 text-orange-400 animate-bounce opacity-80" style={{ animationDelay: '0.5s' }} />
                  <div className="absolute -inset-0.5 bg-gradient-to-r from-cyan-400 to-teal-400 rounded-xl opacity-0 group-hover:opacity-20 transition-opacity animate-pulse"></div>
                </div>
                <div className="absolute top-0 right-0 w-1.5 h-1.5 bg-gradient-to-r from-pink-400 to-rose-400 rounded-full animate-pulse opacity-70" style={{ animationDelay: '1s' }}></div>
              </div>
              
              <div className="flex flex-col">
                <span className="text-xl font-black bg-gradient-to-r from-cyan-600 via-teal-600 to-cyan-700 bg-clip-text text-transparent group-hover:from-teal-600 group-hover:to-cyan-600 transition-all leading-none tracking-wider lowercase">
                  your talent
                </span>
                <span className="text-[10px] text-cyan-500 font-semibold hidden sm:block tracking-[0.15em] uppercase">
                  ai career platform
                </span>
              </div>
            </Link>
          </div>

          {/* Desktop Navigation - Spread out evenly */}
          <div className="hidden lg:flex items-center justify-center flex-1 mx-8">
            <div className="flex items-center space-x-6">
              {navigation.map((item) => {
                const Icon = item.icon;
                const active = isActive(item.href);
                return (
                  <Link
                    key={item.name}
                    to={item.href}
                    className={`flex items-center space-x-2 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 whitespace-nowrap ${
                      active
                        ? 'bg-gradient-to-r from-cyan-100 to-teal-100 text-cyan-800 border-2 border-cyan-300 shadow-md'
                        : 'text-cyan-600 hover:text-teal-700 hover:bg-gradient-to-r hover:from-cyan-50 hover:to-teal-50 hover:border-2 hover:border-cyan-200 border-2 border-transparent'
                    }`}
                  >
                    <Icon size={16} />
                    <span className="lowercase">{item.name}</span>
                  </Link>
                );
              })}
            </div>
          </div>

          {/* User Menu - Pushed to edge with vertical stacking */}
          <div className="hidden lg:flex flex-col items-end space-y-1 flex-shrink-0">
            {user && (
              <div className="flex items-center space-x-2 px-3 py-1 bg-gradient-to-r from-cyan-50 to-teal-50 rounded-lg border border-cyan-200">
                <User size={14} className="text-cyan-600" />
                <span className="text-xs text-cyan-700 font-medium lowercase">
                  {displayName}
                </span>
              </div>
            )}
            <Button
              variant="ghost"
              size="sm"
              onClick={handleSignOut}
              className="text-cyan-600 hover:text-teal-700 hover:bg-gradient-to-r hover:from-cyan-50 hover:to-teal-50 border-2 border-transparent hover:border-cyan-200 transition-all text-xs h-7"
            >
              <LogOut size={14} className="mr-1" />
              <span className="lowercase">sign out</span>
            </Button>
          </div>

          {/* Mobile menu button */}
          <div className="lg:hidden">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setIsOpen(!isOpen)}
              className="text-cyan-600 hover:text-teal-700 hover:bg-gradient-to-r hover:from-cyan-50 hover:to-teal-50"
            >
              {isOpen ? <X size={20} /> : <Menu size={20} />}
            </Button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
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
                    onClick={() => setIsOpen(false)}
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
                    setIsOpen(false);
                  }}
                >
                  <LogOut size={16} className="mr-2" />
                  sign out
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navigation;
