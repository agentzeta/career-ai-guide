
import React from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Plus } from 'lucide-react';

interface AdminChannelFormProps {
  newMessage: {
    type: 'announcement' | 'resource' | 'link';
    title: string;
    content: string;
    link: string;
  };
  setNewMessage: (message: any) => void;
  onAddMessage: () => void;
}

const AdminChannelForm = ({ newMessage, setNewMessage, onAddMessage }: AdminChannelFormProps) => {
  return (
    <div className="space-y-3 mb-4 p-3 bg-white rounded-lg border border-green-100">
      <div className="flex gap-1 flex-wrap">
        <Button
          size="sm"
          variant={newMessage.type === 'announcement' ? 'default' : 'outline'}
          onClick={() => setNewMessage({...newMessage, type: 'announcement'})}
          className="text-xs bg-green-50 text-green-700 border-green-200 hover:bg-green-100"
        >
          Announcement
        </Button>
        <Button
          size="sm"
          variant={newMessage.type === 'resource' ? 'default' : 'outline'}
          onClick={() => setNewMessage({...newMessage, type: 'resource'})}
          className="text-xs bg-blue-50 text-blue-700 border-blue-200 hover:bg-blue-100"
        >
          Resource
        </Button>
        <Button
          size="sm"
          variant={newMessage.type === 'link' ? 'default' : 'outline'}
          onClick={() => setNewMessage({...newMessage, type: 'link'})}
          className="text-xs bg-purple-50 text-purple-700 border-purple-200 hover:bg-purple-100"
        >
          Link
        </Button>
      </div>
      
      <Input
        placeholder="Message title..."
        value={newMessage.title}
        onChange={(e) => setNewMessage({...newMessage, title: e.target.value})}
        className="text-sm"
      />
      
      <Textarea
        placeholder="Message content..."
        value={newMessage.content}
        onChange={(e) => setNewMessage({...newMessage, content: e.target.value})}
        rows={2}
        className="text-sm"
      />
      
      {(newMessage.type === 'resource' || newMessage.type === 'link') && (
        <Input
          placeholder="Link URL..."
          value={newMessage.link}
          onChange={(e) => setNewMessage({...newMessage, link: e.target.value})}
          className="text-sm"
        />
      )}
      
      <Button onClick={onAddMessage} className="bg-green-100 hover:bg-green-200 text-green-800 border border-green-200 text-sm w-full">
        <Plus className="w-3 h-3 mr-1" />
        Post Message
      </Button>
    </div>
  );
};

export default AdminChannelForm;
