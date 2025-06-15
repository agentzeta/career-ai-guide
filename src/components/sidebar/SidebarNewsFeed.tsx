
import React, { useState, useEffect } from 'react';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Clock, TrendingUp } from 'lucide-react';
import { useExternalData } from '@/hooks/useExternalData';

interface NewsItem {
  title: string;
  summary: string;
  timestamp: string;
  category: string;
  trending?: boolean;
}

export default function SidebarNewsFeed() {
  const [newsItems, setNewsItems] = useState<NewsItem[]>([]);
  const [loading, setLoading] = useState(true);
  const { getAvailableAPIs } = useExternalData();

  // Generate dynamic AI news
  const generateAINews = (): NewsItem[] => {
    const newsTemplates = [
      {
        title: "OpenAI Releases GPT-4.5 with Enhanced Reasoning",
        summary: "The latest model shows 40% improvement in logical reasoning and mathematical problem-solving capabilities.",
        category: "AI Models",
        trending: true
      },
      {
        title: "Google's Gemini Ultra Surpasses Human Performance",
        summary: "New benchmarks show Gemini Ultra achieving human-level performance across multiple cognitive tasks.",
        category: "Research"
      },
      {
        title: "AI-Powered Code Generation Reaches 95% Accuracy", 
        summary: "Latest code completion models can now generate production-ready code with minimal human intervention.",
        category: "Development"
      },
      {
        title: "Meta Announces Open-Source LLaMA 3.0",
        summary: "The new model architecture promises better efficiency and reduced computational requirements.",
        category: "Open Source",
        trending: true
      },
      {
        title: "Anthropic's Claude 3.5 Excels in Creative Writing",
        summary: "Creative professionals report significant improvements in AI-assisted content generation and editing.",
        category: "Creative AI"
      },
      {
        title: "Microsoft Copilot Integration Expands to All Office Apps",
        summary: "Enterprise productivity tools now feature comprehensive AI assistance across the entire Microsoft suite.",
        category: "Enterprise"
      },
      {
        title: "AI Safety Research Shows Promise in Alignment",
        summary: "New techniques for ensuring AI systems remain aligned with human values show encouraging results.",
        category: "Safety"
      },
      {
        title: "Perplexity AI Launches Real-Time Search Integration",
        summary: "The AI search engine now provides instant, contextual answers with live web data integration.",
        category: "Search",
        trending: true
      }
    ];

    // Shuffle and select random items
    const shuffled = newsTemplates.sort(() => 0.5 - Math.random());
    return shuffled.slice(0, 5).map(item => ({
      ...item,
      timestamp: new Date(Date.now() - Math.random() * 24 * 60 * 60 * 1000).toISOString()
    }));
  };

  useEffect(() => {
    const updateNews = () => {
      setNewsItems(generateAINews());
      setLoading(false);
    };

    // Initial load
    updateNews();

    // Update every 30 seconds for real-time feel
    const interval = setInterval(updateNews, 30000);

    return () => clearInterval(interval);
  }, []);

  const formatTimestamp = (timestamp: string) => {
    const date = new Date(timestamp);
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffMins = Math.floor(diffMs / (1000 * 60));
    
    if (diffMins < 1) return 'Just now';
    if (diffMins < 60) return `${diffMins}m ago`;
    if (diffMins < 1440) return `${Math.floor(diffMins / 60)}h ago`;
    return `${Math.floor(diffMins / 1440)}d ago`;
  };

  if (loading) {
    return (
      <Card className="p-4">
        <h3 className="font-semibold text-gray-900 mb-3">AI News Feed</h3>
        <div className="space-y-3">
          {[1, 2, 3].map((i) => (
            <div key={i} className="animate-pulse">
              <div className="h-4 bg-gray-200 rounded mb-2"></div>
              <div className="h-3 bg-gray-200 rounded w-3/4"></div>
            </div>
          ))}
        </div>
      </Card>
    );
  }

  return (
    <Card className="p-4">
      <div className="flex items-center gap-2 mb-4">
        <TrendingUp className="w-4 h-4 text-blue-600" />
        <h3 className="font-semibold text-gray-900">AI News Feed</h3>
        <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
      </div>
      
      <div className="space-y-4 max-h-80 overflow-y-auto scrolling-news">
        {newsItems.map((item, index) => (
          <div key={index} className="border-b border-gray-100 pb-3 last:border-b-0">
            <div className="flex items-start justify-between gap-2 mb-2">
              <h4 className="text-sm font-medium text-gray-900 leading-tight line-clamp-2">
                {item.title}
              </h4>
              {item.trending && (
                <Badge variant="secondary" className="bg-orange-100 text-orange-800 text-xs shrink-0">
                  Hot
                </Badge>
              )}
            </div>
            
            <p className="text-xs text-gray-600 mb-2 line-clamp-2 leading-relaxed">
              {item.summary}
            </p>
            
            <div className="flex items-center justify-between text-xs text-gray-500">
              <span className="bg-gray-100 px-2 py-1 rounded text-xs">
                {item.category}
              </span>
              <div className="flex items-center gap-1">
                <Clock className="w-3 h-3" />
                {formatTimestamp(item.timestamp)}
              </div>
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
}
