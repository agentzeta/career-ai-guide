
import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  Home, 
  User, 
  BookOpen, 
  Target, 
  Video, 
  GraduationCap,
  Menu,
  X,
  Briefcase,
  FileText
} from 'lucide-react';

const Navigation = () => {
  const location = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navigationItems = [
    { path: '/dashboard', icon: Home, label: 'Dashboard' },
    { path: '/skills', icon: Target, label: 'Skills' },
    { path: '/learning-path', icon: BookOpen, label: 'Learning Path' },
    { path: '/learning-resources', icon: GraduationCap, label: 'Learning Resources' }, // Renamed
    { path: '/interview', icon: Video, label: 'Interview Practice' },
    { path: '/jobs', icon: Briefcase, label: 'Jobs' },
    { path: '/resume-builder', icon: FileText, label: 'Resume Builder' },
  ];

  const isActivePath = (path: string) => location.pathname === path;

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 backdrop-blur-xl bg-background/80 border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link to="/dashboard" className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-gradient-to-r from-openai-green to-openai-purple rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-sm">C</span>
            </div>
            <span className="text-xl font-bold gradient-text">CareerAI Pro</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-1">
            {navigationItems.map((item) => (
              <Link key={item.path} to={item.path}>
                <Button 
                  variant={isActivePath(item.path) ? "secondary" : "ghost"}
                  className={`flex items-center space-x-2 ${
                    isActivePath(item.path) 
                      ? 'bg-openai-green/20 text-openai-green' 
                      : 'hover:bg-white/5'
                  }`}
                >
                  <item.icon size={16} />
                  <span>{item.label}</span>
                  {item.path === '/skills' && (
                    <Badge className="bg-openai-purple text-xs">New</Badge>
                  )}
                </Button>
              </Link>
            ))}
          </div>

          {/* User Profile */}
          <div className="hidden md:flex items-center space-x-4">
            <Button variant="ghost" size="sm">
              <User size={16} className="mr-2" />
              Profile
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <Button
            variant="ghost"
            size="sm"
            className="md:hidden"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </Button>
        </div>

        {/* Mobile Navigation */}
        {isMobileMenuOpen && (
          <div className="md:hidden py-4 border-t border-white/10">
            <div className="flex flex-col space-y-2">
              {navigationItems.map((item) => (
                <Link 
                  key={item.path} 
                  to={item.path}
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  <Button 
                    variant={isActivePath(item.path) ? "secondary" : "ghost"}
                    className={`w-full justify-start ${
                      isActivePath(item.path) 
                        ? 'bg-openai-green/20 text-openai-green' 
                        : 'hover:bg-white/5'
                    }`}
                  >
                    <item.icon size={16} className="mr-3" />
                    {item.label}
                    {item.path === '/skills' && (
                      <Badge className="ml-auto bg-openai-purple text-xs">New</Badge>
                    )}
                  </Button>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navigation;
