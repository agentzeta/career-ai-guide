
import React from "react";
import { ExternalLink, Lock } from "lucide-react";

interface PlatformGridProps {
  resourceLinks: Array<{name: string, url: string, color: string, embeddable?: boolean}>;
  onPlatformClick: (platform: {name: string, url: string}) => void;
  title: string;
  gridClass?: string;
}

export default function PlatformGrid({ 
  resourceLinks, 
  onPlatformClick, 
  title, 
  gridClass = "grid-cols-2 md:grid-cols-4 lg:grid-cols-5" 
}: PlatformGridProps) {
  return (
    <div className="text-center mb-12">
      <h2 className="text-xl font-light text-blue-900 mb-6">{title}</h2>
      <div className={`grid ${gridClass} gap-4`}>
        {resourceLinks.map(link => (
          <button 
            key={link.url} 
            onClick={() => link.embeddable !== false && onPlatformClick({name: link.name, url: link.url})}
            className={`p-4 border rounded-lg transition-all text-center group relative ${link.color} ${
              link.embeddable === false ? 'opacity-60 cursor-not-allowed' : 'cursor-pointer'
            }`}
            disabled={link.embeddable === false}
          >
            <span className={`text-gray-800 font-medium ${
              link.embeddable === false ? 'text-gray-500' : 'group-hover:text-black'
            }`}>
              {link.name}
            </span>
            {link.embeddable === false ? (
              <div className="flex items-center justify-center mt-2">
                <Lock className="w-4 h-4 text-gray-400" />
                <span className="text-xs text-gray-400 ml-1">Not embeddable</span>
              </div>
            ) : (
              <ExternalLink className="w-4 h-4 text-gray-600 mx-auto mt-2" />
            )}
          </button>
        ))}
      </div>
    </div>
  );
}
