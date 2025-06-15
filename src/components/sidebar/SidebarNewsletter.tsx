
import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card } from '@/components/ui/card';
import { Mail, Send, CheckCircle } from 'lucide-react';

export const SidebarNewsletter = () => {
  const [email, setEmail] = useState('');
  const [isSubscribed, setIsSubscribed] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;

    setIsLoading(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    setIsSubscribed(true);
    setIsLoading(false);
    setEmail('');
  };

  if (isSubscribed) {
    return (
      <Card className="mx-4 mb-4 p-4 bg-gradient-to-r from-teal-50 to-cyan-50 border-2 border-teal-200">
        <div className="flex items-center space-x-2 text-teal-700">
          <CheckCircle className="w-5 h-5" />
          <span className="text-sm font-medium">Successfully subscribed!</span>
        </div>
      </Card>
    );
  }

  return (
    <Card className="mx-4 mb-4 p-4 bg-gradient-to-br from-cyan-50 to-teal-50 border-2 border-cyan-200 shadow-md">
      <div className="flex items-center space-x-2 mb-3">
        <Mail className="w-5 h-5 text-cyan-600" />
        <h3 className="text-sm font-semibold text-cyan-800">Career Newsletter</h3>
      </div>
      <p className="text-xs text-cyan-700 mb-3 leading-relaxed">
        Get weekly AI-powered career insights, job market trends, and personalized growth tips.
      </p>
      <form onSubmit={handleSubscribe} className="space-y-2">
        <Input
          type="email"
          placeholder="Enter your email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="text-xs h-8 border-cyan-300 focus:border-teal-400 focus:ring-teal-400 bg-white/80"
          required
        />
        <Button
          type="submit"
          disabled={isLoading}
          className="w-full h-8 text-xs bg-gradient-to-r from-cyan-500 to-teal-500 hover:from-cyan-600 hover:to-teal-600 text-white font-medium shadow-sm transition-all"
        >
          {isLoading ? (
            <div className="flex items-center space-x-1">
              <div className="animate-spin w-3 h-3 border border-white border-t-transparent rounded-full"></div>
              <span>Subscribing...</span>
            </div>
          ) : (
            <>
              <Send className="w-3 h-3 mr-1" />
              Subscribe
            </>
          )}
        </Button>
      </form>
    </Card>
  );
};
