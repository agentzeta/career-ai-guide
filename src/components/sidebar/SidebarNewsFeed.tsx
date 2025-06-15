
import React, { useState, useEffect } from 'react';
import {
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
} from '@/components/ui/sidebar';

interface NewsItem {
  id: number;
  title: string;
  source: string;
  publishedAt: string;
}

export function SidebarNewsFeed() {
  const [newsItems, setNewsItems] = useState<NewsItem[]>([]);

  // Mock news data for horizontal scroll
  const mockNews: NewsItem[] = [
    {
      id: 1,
      title: "OpenAI Releases GPT-5 with Enhanced Reasoning",
      source: "TechCrunch",
      publishedAt: "2h ago"
    },
    {
      id: 2,
      title: "Boston Dynamics Robot Achieves Human-Level Dexterity",
      source: "MIT Tech Review",
      publishedAt: "4h ago"
    },
    {
      id: 3,
      title: "Microsoft Copilot Gets Multi-Agent Capabilities",
      source: "The Verge",
      publishedAt: "6h ago"
    },
    {
      id: 4,
      title: "Tesla Optimus Robot Begins Factory Testing",
      source: "Reuters",
      publishedAt: "8h ago"
    }
  ];

  useEffect(() => {
    setNewsItems(mockNews);
  }, []);

  return (
    <SidebarGroup>
      <SidebarGroupLabel className="text-blue-700">AI News Feed</SidebarGroupLabel>
      <SidebarGroupContent>
        <div className="h-32 overflow-hidden relative bg-gradient-to-r from-blue-25 to-purple-25 rounded-lg border border-blue-50">
          <div className="flex animate-scroll-right space-x-4 py-2">
            {[...newsItems, ...newsItems].map((item, index) => (
              <div key={`${item.id}-${index}`} className="flex-shrink-0 bg-white rounded-md p-2 border border-blue-100 min-w-[180px] max-w-[200px]">
                <h4 className="text-xs font-medium text-gray-800 mb-1 line-clamp-2">{item.title}</h4>
                <div className="flex justify-between text-xs text-gray-500">
                  <span>{item.source}</span>
                  <span>{item.publishedAt}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </SidebarGroupContent>
    </SidebarGroup>
  );
}
