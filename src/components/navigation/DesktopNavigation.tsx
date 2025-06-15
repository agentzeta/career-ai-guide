
import React from 'react';
import { Link, useLocation } from 'react-router-dom';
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
  GraduationCap,
} from 'lucide-react';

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

export const DesktopNavigation: React.FC = () => {
  const location = useLocation();

  const isActive = (path: string) => {
    // Handle dashboard route for Home
    if (path === '/dashboard' && (location.pathname === '/dashboard' || location.pathname === '/')) {
      return true;
    }
    return location.pathname === path;
  };

  return (
    <div className="hidden lg:flex items-center justify-center flex-1 mx-4 pr-32"> {/* Add padding-right to avoid overlap */}
      <div className="flex items-center space-x-1.5 overflow-x-auto">
        {navigation.map((item) => {
          const Icon = item.icon;
          const active = isActive(item.href);
          return (
            <Link
              key={item.name}
              to={item.href}
              className={`flex items-center space-x-1 px-2 py-1.5 rounded-lg text-xs font-medium transition-all duration-200 whitespace-nowrap ${
                active
                  ? 'bg-gradient-to-r from-cyan-100 to-teal-100 text-cyan-800 border-2 border-cyan-300 shadow-md'
                  : 'text-cyan-600 hover:text-teal-700 hover:bg-gradient-to-r hover:from-cyan-50 hover:to-teal-50 hover:border-2 hover:border-cyan-200 border-2 border-transparent'
              }`}
            >
              <Icon size={12} />
              <span className="lowercase">{item.name}</span>
            </Link>
          );
        })}
      </div>
    </div>
  );
};
