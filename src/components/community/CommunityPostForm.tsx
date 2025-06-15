
import React from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Send } from 'lucide-react';

interface CommunityPostFormProps {
  newPost: {
    type: 'general' | 'learning-journey' | 'notion-notes' | 'question';
    content: string;
    notionLink: string;
    tags: string;
  };
  setNewPost: (post: any) => void;
  onAddPost: () => void;
}

const CommunityPostForm = ({ newPost, setNewPost, onAddPost }: CommunityPostFormProps) => {
  return (
    <div className="space-y-3 mb-4 p-3 bg-white rounded-lg border border-blue-100">
      <div className="flex gap-1 flex-wrap">
        <Button
          size="sm"
          variant={newPost.type === 'general' ? 'default' : 'outline'}
          onClick={() => setNewPost({...newPost, type: 'general'})}
          className="text-xs bg-gray-50 text-gray-700 border-gray-200 hover:bg-gray-100"
        >
          General
        </Button>
        <Button
          size="sm"
          variant={newPost.type === 'learning-journey' ? 'default' : 'outline'}
          onClick={() => setNewPost({...newPost, type: 'learning-journey'})}
          className="text-xs bg-blue-50 text-blue-700 border-blue-200 hover:bg-blue-100"
        >
          Learning Journey
        </Button>
        <Button
          size="sm"
          variant={newPost.type === 'notion-notes' ? 'default' : 'outline'}
          onClick={() => setNewPost({...newPost, type: 'notion-notes'})}
          className="text-xs bg-purple-50 text-purple-700 border-purple-200 hover:bg-purple-100"
        >
          Study Notes
        </Button>
        <Button
          size="sm"
          variant={newPost.type === 'question' ? 'default' : 'outline'}
          onClick={() => setNewPost({...newPost, type: 'question'})}
          className="text-xs bg-orange-50 text-orange-700 border-orange-200 hover:bg-orange-100"
        >
          Question
        </Button>
      </div>

      <Textarea
        placeholder="Share your thoughts, learning journey, or ask a question..."
        value={newPost.content}
        onChange={(e) => setNewPost({...newPost, content: e.target.value})}
        rows={2}
        className="text-sm"
      />

      {newPost.type === 'notion-notes' && (
        <Input
          placeholder="Notion link (optional)..."
          value={newPost.notionLink}
          onChange={(e) => setNewPost({...newPost, notionLink: e.target.value})}
          className="text-sm"
        />
      )}

      <Input
        placeholder="Tags (comma separated)..."
        value={newPost.tags}
        onChange={(e) => setNewPost({...newPost, tags: e.target.value})}
        className="text-sm"
      />

      <Button onClick={onAddPost} className="bg-blue-100 hover:bg-blue-200 text-blue-800 border border-blue-200 text-sm w-full">
        <Send className="w-3 h-3 mr-1" />
        Post
      </Button>
    </div>
  );
};

export default CommunityPostForm;
