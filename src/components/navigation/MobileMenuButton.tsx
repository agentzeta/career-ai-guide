
import React from 'react';
import { Button } from '@/components/ui/button';
import { Menu, X } from 'lucide-react';

interface MobileMenuButtonProps {
  isOpen: boolean;
  onClick: () => void;
}

export const MobileMenuButton: React.FC<MobileMenuButtonProps> = ({ isOpen, onClick }) => {
  return (
    <div className="lg:hidden">
      <Button
        variant="ghost"
        size="sm"
        onClick={onClick}
        className="text-cyan-600 hover:text-teal-700 hover:bg-gradient-to-r hover:from-cyan-50 hover:to-teal-50"
      >
        {isOpen ? <X size={20} /> : <Menu size={20} />}
      </Button>
    </div>
  );
};
