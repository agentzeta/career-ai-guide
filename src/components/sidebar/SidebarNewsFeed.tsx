
import React, { useState, useEffect } from 'react';
import {
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
} from '@/components/ui/sidebar';
import { useExternalData } from '@/hooks/useExternalData';

interface NewsItem {
  id: number;
  title: string;
  source: string;
  publishedAt: string;
  summary?: string;
}

export function SidebarNewsFeed() {
  const [newsItems, setNewsItems] = useState<NewsItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const { callDataIntegrator } = useExternalData();

  // Fetch AI news from external sources
  const fetchAINews = async () => {
    try {
      setIsLoading(true);
      const response = await callDataIntegrator('fetch_ai_news', {
        topics: ['artificial intelligence', 'machine learning', 'robotics', 'AI agents'],
        limit: 6
      });
      
      if (response.data && Array.isArray(response.data)) {
        setNewsItems(response.data);
      } else {
        // Fallback to mock data if API fails
        setNewsItems(generateMockNews());
      }
    } catch (error) {
      console.error('Failed to fetch AI news:', error);
      setNewsItems(generateMockNews());
    } finally {
      setIsLoading(false);
    }
  };

  // Generate unique mock news items
  const generateMockNews = (): NewsItem[] => {
    const topics = [
      "OpenAI Releases GPT-5 with Enhanced Reasoning",
      "Boston Dynamics Robot Achieves Human-Level Dexterity",
      "Microsoft Copilot Gets Multi-Agent Capabilities", 
      "Tesla Optimus Robot Begins Factory Testing",
      "Google DeepMind's AlphaCode 3 Revolutionizes Programming",
      "Anthropic Claude 4 Shows Breakthrough in Scientific Research",
      "Meta AI Announces New Multimodal Foundation Model",
      "NVIDIA H200 GPUs Power Next-Gen AI Training",
      "Stability AI Releases Open-Source Video Generation Model",
      "Apple Intelligence Integration Reaches 1B Devices"
    ];

    const sources = ["TechCrunch", "MIT Tech Review", "The Verge", "Reuters", "Nature", "Wired", "IEEE Spectrum"];
    
    return topics.slice(0, 6).map((title, index) => ({
      id: Date.now() + index,
      title,
      source: sources[index % sources.length],
      publishedAt: `${Math.floor(Math.random() * 12) + 1}h ago`,
      summary: `Latest developments in ${title.split(' ')[0].toLowerCase()} technology showing significant progress.`
    }));
  };

  // Initial fetch and set up real-time updates
  useEffect(() => {
    fetchAINews();
    
    // Update news every 5 minutes
    const interval = setInterval(fetchAINews, 5 * 60 * 1000);
    
    return () => clearInterval(interval);
  }, []);

  if (isLoading) {
    return (
      <SidebarGroup>
        <SidebarGroupLabel className="text-blue-700">AI News Feed</SidebarGroupLabel>
        <SidebarGroupContent>
          <div className="h-32 overflow-hidden relative bg-gradient-to-r from-blue-25 to-purple-25 rounded-lg border border-blue-50 flex items-center justify-center">
            <div className="text-sm text-gray-500">Loading latest AI news...</div>
          </div>
        </SidebarGroupContent>
      </SidebarGroup>
    );
  }

  return (
    <SidebarGroup>
      <SidebarGroupLabel className="text-blue-700">AI News Feed</SidebarGroupLabel>
      <SidebarGroupContent>
        <div className="h-36 overflow-hidden relative bg-gradient-to-r from-blue-25 to-purple-25 rounded-lg border border-blue-50">
          <div className="flex animate-scroll-right space-x-3 py-3 px-2">
            {newsItems.map((item) => (
              <div 
                key={item.id} 
                className="flex-shrink-0 bg-white rounded-md p-3 border border-blue-100 min-w-[200px] max-w-[220px] shadow-sm"
              >
                <h4 className="text-xs font-medium text-gray-800 mb-2 line-clamp-2 leading-tight">
                  {item.title}
                </h4>
                <div className="flex justify-between items-center text-xs text-gray-500 mt-2">
                  <span className="truncate flex-1 mr-2">{item.source}</span>
                  <span className="flex-shrink-0">{item.publishedAt}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </SidebarGroupContent>
    </SidebarGroup>
  );
}
