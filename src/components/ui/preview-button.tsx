
import React from 'react';
import { Button } from '@/components/ui/button';
import { Eye } from 'lucide-react';

interface PreviewButtonProps {
  onClick?: () => void;
  className?: string;
}

const PreviewButton: React.FC<PreviewButtonProps> = ({ onClick, className }) => {
  const handlePreview = () => {
    console.log('Preview button clicked - refreshing view');
    // Force a page refresh to show latest changes
    window.location.reload();
    if (onClick) onClick();
  };

  return (
    <Button
      onClick={handlePreview}
      variant="outline"
      size="sm"
      className={`fixed bottom-4 right-4 z-50 bg-white border-2 border-green-500 text-green-600 hover:bg-green-50 shadow-lg ${className}`}
    >
      <Eye className="w-4 h-4 mr-2" />
      Test Changes
    </Button>
  );
};

export default PreviewButton;
