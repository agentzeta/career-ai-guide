
import React from 'react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { User, Crown, Briefcase, Settings } from 'lucide-react';
import { useEnhancedAuth } from '@/contexts/EnhancedAuthContext';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';

const UserModeIndicator: React.FC = () => {
  const { userRole, switchUserMode, hasPermission } = useEnhancedAuth();

  if (!userRole) return null;

  const getModeIcon = (mode: string) => {
    switch (mode) {
      case 'admin':
        return <Crown className="w-3 h-3" />;
      case 'recruiter':
        return <Briefcase className="w-3 h-3" />;
      default:
        return <User className="w-3 h-3" />;
    }
  };

  const getModeColor = (mode: string) => {
    switch (mode) {
      case 'admin':
        return 'bg-red-100 text-red-800 border-red-200';
      case 'recruiter':
        return 'bg-blue-100 text-blue-800 border-blue-200';
      default:
        return 'bg-green-100 text-green-800 border-green-200';
    }
  };

  const getModeLabel = (mode: string) => {
    switch (mode) {
      case 'admin':
        return 'Admin';
      case 'recruiter':
        return 'Recruiter';
      default:
        return 'Candidate';
    }
  };

  return (
    <div className="flex items-center space-x-2">
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="ghost" size="sm" className="h-8 px-2">
            <Badge className={`${getModeColor(userRole)} hover:opacity-80 cursor-pointer`}>
              {getModeIcon(userRole)}
              <span className="ml-1 text-xs font-medium">
                {getModeLabel(userRole)} Mode
              </span>
            </Badge>
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="w-48">
          <DropdownMenuItem 
            onClick={() => switchUserMode('user')}
            className="cursor-pointer"
          >
            <User className="w-4 h-4 mr-2" />
            Switch to Candidate
          </DropdownMenuItem>
          <DropdownMenuItem 
            onClick={() => switchUserMode('recruiter')}
            className="cursor-pointer"
          >
            <Briefcase className="w-4 h-4 mr-2" />
            Switch to Recruiter
          </DropdownMenuItem>
          {hasPermission('manage_users') && (
            <DropdownMenuItem 
              onClick={() => switchUserMode('admin')}
              className="cursor-pointer"
            >
              <Crown className="w-4 h-4 mr-2" />
              Switch to Admin
            </DropdownMenuItem>
          )}
          <DropdownMenuSeparator />
          <DropdownMenuItem className="text-xs text-gray-500">
            <Settings className="w-3 h-3 mr-2" />
            Mode Settings
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  );
};

export default UserModeIndicator;
