
import React from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Plus, Trash2, ExternalLink } from 'lucide-react';

interface NotebookEntry {
  id: string;
  type: 'link' | 'note' | 'interview' | 'reminder';
  title: string;
  content: string;
  url?: string;
  priority?: 'low' | 'medium' | 'high';
  date: Date;
}

interface NotebookSectionProps {
  type: 'link' | 'note' | 'interview' | 'reminder';
  title: string;
  icon: React.ComponentType<{ className?: string }>;
  entries: NotebookEntry[];
  onAdd: () => void;
  onDelete: (id: string) => void;
  bgColor: string;
  borderColor: string;
  textColor: string;
  buttonColor: string;
}

export default function NotebookSection({
  type,
  title,
  icon: Icon,
  entries,
  onAdd,
  onDelete,
  bgColor,
  borderColor,
  textColor,
  buttonColor
}: NotebookSectionProps) {
  const getPriorityBadgeColor = (priority?: string) => {
    switch (priority) {
      case 'high': return 'bg-red-100 text-red-800';
      case 'medium': return 'bg-yellow-100 text-yellow-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="space-y-6">
      <div className={`flex justify-between items-center p-4 bg-gradient-to-r ${bgColor} rounded-lg border ${borderColor}`}>
        <h2 className={`text-xl font-semibold ${textColor} flex items-center`}>
          <Icon className="w-5 h-5 mr-2" />
          {title}
        </h2>
        <Button 
          onClick={onAdd}
          className={`${buttonColor} text-white`}
        >
          <Plus className="w-4 h-4 mr-2" />
          Add {type.charAt(0).toUpperCase() + type.slice(1)}
        </Button>
      </div>
      
      <div className="space-y-3">
        {entries.map((entry) => (
          <Card key={entry.id} className={`p-4 ${bgColor.replace('from-', 'bg-').replace('to-', '').split(' ')[0].replace('100', '50')} border ${borderColor}`}>
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-2">
                  <h4 className={`font-medium ${textColor.replace('900', '900')}`}>{entry.title}</h4>
                  {entry.priority && (
                    <Badge className={getPriorityBadgeColor(entry.priority)}>
                      {entry.priority}
                    </Badge>
                  )}
                </div>
                
                {type === 'link' ? (
                  <a 
                    href={entry.url || entry.content} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className={`${textColor.replace('900', '600')} hover:underline flex items-center`}
                  >
                    {entry.url || entry.content}
                    <ExternalLink className="w-3 h-3 ml-1" />
                  </a>
                ) : (
                  <p className={`${textColor.replace('900', '800')} whitespace-pre-wrap`}>{entry.content}</p>
                )}
                
                <p className="text-xs text-gray-500 mt-2">{entry.date.toLocaleDateString()}</p>
              </div>
              <Button 
                variant="ghost" 
                size="sm"
                onClick={() => onDelete(entry.id)}
                className="text-red-600 hover:text-red-800"
              >
                <Trash2 className="w-4 h-4" />
              </Button>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
