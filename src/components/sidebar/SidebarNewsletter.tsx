
import React, { useState } from 'react';
import {
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
} from '@/components/ui/sidebar';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Mail } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

export function SidebarNewsletter() {
  const [email, setEmail] = useState('');
  const [isSubscribed, setIsSubscribed] = useState(false);
  const { toast } = useToast();

  const handleSubscribe = () => {
    if (email.trim()) {
      setIsSubscribed(true);
      setEmail('');
      toast({
        title: "Subscribed!",
        description: "You'll receive weekly AI updates."
      });
    }
  };

  return (
    <SidebarGroup>
      <SidebarGroupLabel className="text-blue-700">Newsletter</SidebarGroupLabel>
      <SidebarGroupContent>
        {isSubscribed ? (
          <div className="text-center py-3 bg-green-25 rounded-lg border border-green-100">
            <div className="text-sm text-green-600 mb-1">✓ Subscribed!</div>
            <p className="text-xs text-gray-500">Weekly AI updates</p>
          </div>
        ) : (
          <div className="space-y-2">
            <p className="text-xs text-gray-600">Get weekly AI & robotics updates</p>
            <Input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="text-sm h-8"
            />
            <Button 
              onClick={handleSubscribe}
              size="sm"
              className="w-full h-8"
              disabled={!email.trim()}
            >
              <Mail className="w-3 h-3 mr-1" />
              Subscribe
            </Button>
          </div>
        )}
      </SidebarGroupContent>
    </SidebarGroup>
  );
}
