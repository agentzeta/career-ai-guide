
import React, { useState, useEffect } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Newspaper, Mail, ExternalLink, RefreshCw } from 'lucide-react';

interface NewsItem {
  id: number;
  title: string;
  summary: string;
  source: string;
  url: string;
  publishedAt: string;
  category: 'AI' | 'Robotics' | 'Technology';
}

const NewsFeedColumn = () => {
  const [newsItems, setNewsItems] = useState<NewsItem[]>([]);
  const [email, setEmail] = useState('');
  const [isSubscribed, setIsSubscribed] = useState(false);
  const [isRefreshing, setIsRefreshing] = useState(false);

  // Mock news data - in a real app, this would come from an AI agent
  const mockNews: NewsItem[] = [
    {
      id: 1,
      title: "OpenAI Releases GPT-5 with Enhanced Reasoning",
      summary: "New model shows significant improvements in complex problem-solving and multi-step reasoning tasks.",
      source: "TechCrunch",
      url: "#",
      publishedAt: "2 hours ago",
      category: "AI"
    },
    {
      id: 2,
      title: "Boston Dynamics Robot Achieves Human-Level Dexterity",
      summary: "Latest Atlas robot demonstrates unprecedented manipulation skills in manufacturing environments.",
      source: "MIT Technology Review",
      url: "#",
      publishedAt: "4 hours ago",
      category: "Robotics"
    },
    {
      id: 3,
      title: "Microsoft Copilot Gets Multi-Agent Capabilities",
      summary: "Enterprise users can now deploy teams of AI agents for complex workflow automation.",
      source: "The Verge",
      url: "#",
      publishedAt: "6 hours ago",
      category: "AI"
    },
    {
      id: 4,
      title: "Tesla Optimus Robot Begins Factory Testing",
      summary: "Humanoid robots are being tested in real production environments at Tesla's Fremont facility.",
      source: "Reuters",
      url: "#",
      publishedAt: "8 hours ago",
      category: "Robotics"
    },
    {
      id: 5,
      title: "Google DeepMind's AlphaCode 3 Revolutionizes Programming",
      summary: "AI system can now write complex software applications with minimal human input.",
      source: "Nature",
      url: "#",
      publishedAt: "10 hours ago",
      category: "AI"
    }
  ];

  useEffect(() => {
    // Simulate fetching news from AI agent
    setNewsItems(mockNews);
  }, []);

  const handleRefresh = () => {
    setIsRefreshing(true);
    // Simulate API call
    setTimeout(() => {
      setNewsItems([...mockNews].sort(() => Math.random() - 0.5));
      setIsRefreshing(false);
    }, 1000);
  };

  const handleSubscribe = () => {
    if (email.trim()) {
      setIsSubscribed(true);
      setEmail('');
      // In real app, would call API to subscribe user
    }
  };

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'AI': return 'bg-blue-25 text-blue-700';
      case 'Robotics': return 'bg-purple-25 text-purple-700';
      default: return 'bg-green-25 text-green-700';
    }
  };

  return (
    <div className="w-80 flex-shrink-0 bg-white border-r border-gray-200 flex flex-col">
      {/* Header */}
      <div className="p-4 border-b border-gray-200">
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center">
            <Newspaper className="w-5 h-5 text-blue-500 mr-2" />
            <h2 className="text-lg font-semibold text-gray-800">AI News Feed</h2>
          </div>
          <Button
            variant="ghost"
            size="sm"
            onClick={handleRefresh}
            disabled={isRefreshing}
          >
            <RefreshCw className={`w-4 h-4 ${isRefreshing ? 'animate-spin' : ''}`} />
          </Button>
        </div>
        <p className="text-sm text-gray-500">Latest updates on AI, Agents & Robotics</p>
      </div>

      {/* News Feed */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4" style={{ maxHeight: 'calc(100vh - 300px)' }}>
        {newsItems.map((item) => (
          <Card key={item.id} className="p-3 border border-gray-100 hover:shadow-sm transition-shadow">
            <div className="flex items-start justify-between mb-2">
              <span className={`text-xs px-2 py-1 rounded-full ${getCategoryColor(item.category)}`}>
                {item.category}
              </span>
              <span className="text-xs text-gray-400">{item.publishedAt}</span>
            </div>
            <h3 className="text-sm font-medium text-gray-800 mb-2 leading-tight">
              {item.title}
            </h3>
            <p className="text-xs text-gray-600 mb-2 leading-relaxed">
              {item.summary}
            </p>
            <div className="flex items-center justify-between">
              <span className="text-xs text-gray-500">{item.source}</span>
              <Button variant="ghost" size="sm" className="h-6 px-2">
                <ExternalLink className="w-3 h-3" />
              </Button>
            </div>
          </Card>
        ))}
      </div>

      {/* Newsletter Subscription */}
      <div className="p-4 border-t border-gray-200">
        <div className="flex items-center mb-3">
          <Mail className="w-4 h-4 text-blue-500 mr-2" />
          <h3 className="text-sm font-semibold text-gray-800">Newsletter</h3>
        </div>
        
        {isSubscribed ? (
          <div className="text-center py-3">
            <div className="text-sm text-green-600 mb-1">✓ Subscribed!</div>
            <p className="text-xs text-gray-500">You'll receive weekly AI updates</p>
          </div>
        ) : (
          <div className="space-y-2">
            <p className="text-xs text-gray-600">Get weekly AI & robotics updates</p>
            <Input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="text-sm"
            />
            <Button 
              onClick={handleSubscribe}
              size="sm"
              className="w-full"
              disabled={!email.trim()}
            >
              Subscribe
            </Button>
          </div>
        )}
      </div>
    </div>
  );
};

export default NewsFeedColumn;
