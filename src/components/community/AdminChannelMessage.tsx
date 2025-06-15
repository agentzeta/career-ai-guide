
import React from 'react';
import { Button } from '@/components/ui/button';
import { ExternalLink, Trash2 } from 'lucide-react';

interface AdminChannelMessageProps {
  message: {
    id: number;
    type: 'announcement' | 'resource' | 'link';
    title: string;
    content: string;
    link?: string;
    author: string;
    timestamp: string;
    isAdmin: boolean;
  };
  onDelete: (id: number) => void;
  getMessageTypeColor: (type: string) => string;
}

const AdminChannelMessage = ({ message, onDelete, getMessageTypeColor }: AdminChannelMessageProps) => {
  return (
    <div className={`p-3 rounded-lg border text-sm ${getMessageTypeColor(message.type)}`}>
      <div className="flex justify-between items-start mb-1">
        <h4 className="font-medium text-sm">{message.title}</h4>
        <Button
          size="sm"
          variant="ghost"
          onClick={() => onDelete(message.id)}
          className="text-red-400 hover:text-red-600 hover:bg-red-25 h-6 w-6 p-0"
        >
          <Trash2 className="w-3 h-3" />
        </Button>
      </div>
      <p className="text-xs mb-2">{message.content}</p>
      {message.link && (
        <a 
          href={message.link} 
          target="_blank" 
          rel="noopener noreferrer"
          className="text-blue-600 hover:text-blue-800 text-xs flex items-center"
        >
          <ExternalLink className="w-3 h-3 mr-1" />
          View Resource
        </a>
      )}
      <div className="flex justify-between items-center mt-2 text-xs text-gray-500">
        <span>{message.author}</span>
        <span>{message.timestamp}</span>
      </div>
    </div>
  );
};

export default AdminChannelMessage;
