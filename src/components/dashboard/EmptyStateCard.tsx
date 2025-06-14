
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
  gradientColor?: string;
}

const EmptyStateCard: React.FC<EmptyStateCardProps> = ({ 
  icon: Icon, 
  title, 
  description, 
  actionText, 
  actionHref,
  color = "text-purple-400",
  gradientColor = "from-purple-400 to-purple-600"
}) => (
  <div className="text-center py-12 bg-gradient-to-br from-purple-50 to-pink-50 rounded-lg border border-purple-100">
    <div className={`w-16 h-16 bg-gradient-to-br ${gradientColor} rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg`}>
      <Icon className="w-8 h-8 text-white" />
    </div>
    <h3 className="text-lg font-medium text-gray-900 mb-2">{title}</h3>
    <p className="text-gray-600 mb-6 max-w-sm mx-auto">{description}</p>
    <Link to={actionHref}>
      <Button className={`bg-gradient-to-r ${gradientColor} hover:shadow-lg transition-all duration-200 text-white border-0`}>
        {actionText}
        <ArrowRight className="w-4 h-4 ml-2" />
      </Button>
    </Link>
  </div>
);

export default EmptyStateCard;
