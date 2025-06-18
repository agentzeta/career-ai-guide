
import React from 'react';
import { ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useNavigate } from 'react-router-dom';

interface BreadcrumbItem {
  label: string;
  path?: string;
  current?: boolean;
}

interface BreadcrumbNavProps {
  items: BreadcrumbItem[];
  onStepBack?: () => void;
  showBackButton?: boolean;
}

const BreadcrumbNav: React.FC<BreadcrumbNavProps> = ({ items, onStepBack, showBackButton = true }) => {
  const navigate = useNavigate();

  return (
    <div className="flex items-center justify-between mb-6 p-4 bg-white/80 backdrop-blur-sm rounded-lg border border-gray-200">
      <nav className="flex items-center space-x-2">
        {items.map((item, index) => (
          <div key={index} className="flex items-center">
            {index > 0 && <ChevronRight className="w-4 h-4 text-gray-400 mx-2" />}
            <span 
              className={`text-sm ${
                item.current 
                  ? 'text-blue-600 font-medium' 
                  : item.path 
                    ? 'text-gray-600 hover:text-blue-600 cursor-pointer'
                    : 'text-gray-400'
              }`}
              onClick={() => item.path && navigate(item.path)}
            >
              {item.label}
            </span>
          </div>
        ))}
      </nav>
      
      {showBackButton && onStepBack && (
        <Button 
          variant="outline" 
          size="sm"
          onClick={onStepBack}
          className="border-gray-300 text-gray-600 hover:bg-gray-50"
        >
          Previous Step
        </Button>
      )}
    </div>
  );
};

export default BreadcrumbNav;
