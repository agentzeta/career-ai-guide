
import React from 'react';
import { Badge } from '@/components/ui/badge';
import { Heart, Reply, BookOpen } from 'lucide-react';

interface CommunityPostProps {
  post: {
    id: number;
    type: string;
    author: string;
    content: string;
    tags?: string[];
    timestamp: string;
    likes: number;
    replies: number;
    avatar: string;
    notionLink?: string;
  };
  getPostTypeColor: (type: string) => string;
}

const CommunityPost = ({ post, getPostTypeColor }: CommunityPostProps) => {
  return (
    <div className="p-3 bg-white rounded-lg border border-gray-100 hover:shadow-sm transition-shadow">
      <div className="flex items-start gap-3">
        <div className="w-8 h-8 bg-gradient-to-br from-blue-100 to-purple-100 rounded-full flex items-center justify-center text-blue-800 text-xs font-bold">
          {post.avatar}
        </div>
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-2">
            <span className="font-medium text-gray-900 text-sm">{post.author}</span>
            <Badge className={`text-xs ${getPostTypeColor(post.type)}`}>
              {post.type.replace('-', ' ')}
            </Badge>
            <span className="text-xs text-gray-500">{post.timestamp}</span>
          </div>
          
          <p className="text-gray-700 mb-2 text-sm">{post.content}</p>
          
          {post.notionLink && (
            <a 
              href={post.notionLink} 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-purple-600 hover:text-purple-800 text-sm flex items-center mb-2"
            >
              <BookOpen className="w-3 h-3 mr-1" />
              View Notion Notes
            </a>
          )}
          
          {post.tags && post.tags.length > 0 && (
            <div className="flex gap-1 mb-2 flex-wrap">
              {post.tags.map((tag, index) => (
                <Badge key={index} variant="secondary" className="text-xs bg-gray-50 text-gray-600">
                  {tag}
                </Badge>
              ))}
            </div>
          )}
          
          <div className="flex items-center gap-4 text-sm text-gray-500">
            <button className="flex items-center gap-1 hover:text-red-500 transition-colors text-xs">
              <Heart className="w-3 h-3" />
              {post.likes}
            </button>
            <button className="flex items-center gap-1 hover:text-blue-500 transition-colors text-xs">
              <Reply className="w-3 h-3" />
              {post.replies} replies
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CommunityPost;
