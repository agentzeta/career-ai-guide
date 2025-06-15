
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Save, X } from 'lucide-react';

interface NotebookEntryFormProps {
  type: 'link' | 'note' | 'interview' | 'reminder';
  formData: {
    title: string;
    content: string;
    url: string;
    priority: 'low' | 'medium' | 'high';
  };
  onFormDataChange: (data: any) => void;
  onSubmit: () => void;
  onCancel: () => void;
}

export default function NotebookEntryForm({
  type,
  formData,
  onFormDataChange,
  onSubmit,
  onCancel
}: NotebookEntryFormProps) {
  const isDisabled = !formData.title || (!formData.content && !formData.url);

  return (
    <Card className="mb-6 border-2 border-blue-200">
      <CardHeader className="pb-4">
        <CardTitle className="flex items-center justify-between">
          <span>Add New {type.charAt(0).toUpperCase() + type.slice(1)}</span>
          <Button 
            variant="ghost" 
            size="sm" 
            onClick={onCancel}
            className="text-gray-500 hover:text-gray-700"
          >
            <X className="w-4 h-4" />
          </Button>
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Title *</label>
          <Input
            placeholder={`Enter ${type} title...`}
            value={formData.title}
            onChange={(e) => onFormDataChange({...formData, title: e.target.value})}
            className="w-full"
          />
        </div>
        
        {type === 'link' ? (
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">URL *</label>
            <Input
              placeholder="https://example.com"
              value={formData.url}
              onChange={(e) => onFormDataChange({...formData, url: e.target.value})}
              className="w-full"
            />
          </div>
        ) : (
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              {type === 'note' ? 'Content' : type === 'interview' ? 'Interview Details' : 'Reminder Details'} *
            </label>
            <Textarea
              placeholder={`Enter ${type} details...`}
              value={formData.content}
              onChange={(e) => onFormDataChange({...formData, content: e.target.value})}
              className="min-h-32 w-full"
            />
          </div>
        )}

        {(type === 'reminder' || type === 'interview') && (
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Priority</label>
            <select
              value={formData.priority}
              onChange={(e) => onFormDataChange({...formData, priority: e.target.value as 'low' | 'medium' | 'high'})}
              className="w-full p-2 border border-gray-300 rounded-md"
            >
              <option value="low">Low</option>
              <option value="medium">Medium</option>
              <option value="high">High</option>
            </select>
          </div>
        )}

        <div className="flex gap-3">
          <Button 
            onClick={onSubmit}
            disabled={isDisabled}
            className="bg-blue-600 hover:bg-blue-700 text-white"
          >
            <Save className="w-4 h-4 mr-2" />
            Save {type.charAt(0).toUpperCase() + type.slice(1)}
          </Button>
          <Button 
            variant="outline" 
            onClick={onCancel}
          >
            Cancel
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
