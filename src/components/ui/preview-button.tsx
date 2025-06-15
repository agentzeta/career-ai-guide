
import React from 'react';
import { Button } from '@/components/ui/button';
import { Eye } from 'lucide-react';

interface PreviewButtonProps {
  onClick?: () => void;
  className?: string;
}

const PreviewButton: React.FC<PreviewButtonProps> = ({ onClick, className }) => {
  const handlePreview = () => {
    window.location.reload();
    if (onClick) onClick();
  };

  return (
    <Button
      onClick={handlePreview}
      variant="outline"
      size="sm"
      className={`fixed bottom-4 right-4 z-50 bg-white border-2 border-blue-500 text-blue-600 hover:bg-blue-50 shadow-lg ${className}`}
    >
      <Eye className="w-4 h-4 mr-2" />
      Preview
    </Button>
  );
};

export default PreviewButton;
