
import React from 'react';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

interface EmptyStateCardProps {
  icon: any;
  title: string;
  description: string;
  actionText: string;
  actionHref: string;
  color?: string;
}

const EmptyStateCard: React.FC<EmptyStateCardProps> = ({ 
  icon: Icon, 
  title, 
  description, 
  actionText, 
  actionHref,
  color = "text-gray-400"
}) => (
  <div className="text-center py-12">
    <Icon className={`w-16 h-16 ${color} mx-auto mb-4`} />
    <h3 className="text-lg font-medium text-gray-900 mb-2">{title}</h3>
    <p className="text-gray-600 mb-6 max-w-sm mx-auto">{description}</p>
    <Link to={actionHref}>
      <Button className="bg-blue-600 hover:bg-blue-700">
        {actionText}
        <ArrowRight className="w-4 h-4 ml-2" />
      </Button>
    </Link>
  </div>
);

export default EmptyStateCard;
