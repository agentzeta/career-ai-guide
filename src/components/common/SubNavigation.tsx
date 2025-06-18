
import React from 'react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

interface SubNavItem {
  id: string;
  label: string;
  completed?: boolean;
  current?: boolean;
}

interface SubNavigationProps {
  items: SubNavItem[];
  activeItem: string;
  onItemSelect: (itemId: string) => void;
  className?: string;
}

const SubNavigation: React.FC<SubNavigationProps> = ({ 
  items, 
  activeItem, 
  onItemSelect, 
  className = "" 
}) => {
  return (
    <div className={`flex flex-wrap gap-2 mb-6 p-4 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg border border-blue-200 ${className}`}>
      {items.map((item) => (
        <Button
          key={item.id}
          variant={activeItem === item.id ? "default" : "outline"}
          size="sm"
          onClick={() => onItemSelect(item.id)}
          className={`relative ${
            activeItem === item.id 
              ? "bg-blue-600 text-white" 
              : "border-blue-200 text-blue-700 hover:bg-blue-50"
          }`}
        >
          {item.label}
          {item.completed && (
            <Badge variant="secondary" className="ml-2 bg-green-100 text-green-700 text-xs">
              ✓
            </Badge>
          )}
        </Button>
      ))}
    </div>
  );
};

export default SubNavigation;
