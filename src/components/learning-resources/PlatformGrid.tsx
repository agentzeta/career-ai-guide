
import React from "react";
import { ExternalLink } from "lucide-react";

interface PlatformGridProps {
  resourceLinks: Array<{name: string, url: string, color: string}>;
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
            onClick={() => onPlatformClick({name: link.name, url: link.url})}
            className={`p-4 border rounded-lg transition-all text-center group ${link.color}`}
          >
            <span className="text-gray-800 font-medium group-hover:text-black">{link.name}</span>
            <ExternalLink className="w-4 h-4 text-gray-600 mx-auto mt-2" />
          </button>
        ))}
      </div>
    </div>
  );
}
