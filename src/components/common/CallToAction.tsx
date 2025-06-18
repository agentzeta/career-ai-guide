
import React from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { ArrowRight } from 'lucide-react';

interface CallToActionProps {
  title: string;
  description: string;
  primaryAction: {
    label: string;
    onClick: () => void;
  };
  secondaryAction?: {
    label: string;
    onClick: () => void;
  };
  className?: string;
}

const CallToAction: React.FC<CallToActionProps> = ({ 
  title, 
  description, 
  primaryAction, 
  secondaryAction,
  className = ""
}) => {
  return (
    <Card className={`p-8 bg-gradient-to-r from-blue-50 to-purple-50 border border-blue-200 text-center mb-8 ${className}`}>
      <h2 className="text-2xl font-semibold text-gray-900 mb-4">{title}</h2>
      <p className="text-gray-600 mb-6 max-w-2xl mx-auto">{description}</p>
      <div className="flex flex-col sm:flex-row gap-4 justify-center">
        <Button 
          size="lg" 
          onClick={primaryAction.onClick}
          className="bg-blue-600 hover:bg-blue-700 text-white px-8"
        >
          {primaryAction.label}
          <ArrowRight className="w-5 h-5 ml-2" />
        </Button>
        {secondaryAction && (
          <Button 
            variant="outline" 
            size="lg"
            onClick={secondaryAction.onClick}
            className="border-gray-300"
          >
            {secondaryAction.label}
          </Button>
        )}
      </div>
    </Card>
  );
};

export default CallToAction;
