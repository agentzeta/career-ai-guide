
import React, { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Sparkles, Search } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { supabase } from '@/integrations/supabase/client';

const AskAIHelp: React.FC = () => {
  const [aiQuestion, setAiQuestion] = useState('');
  const [aiResponse, setAiResponse] = useState('');
  const [isAiLoading, setIsAiLoading] = useState(false);
  const { toast } = useToast();

  const handleAiHelp = async () => {
    if (!aiQuestion.trim()) return;
    
    setIsAiLoading(true);
    try {
      const { data, error } = await supabase.functions.invoke('ask-ai-help', {
        body: { question: aiQuestion }
      });

      if (error) {
        throw new Error(error.message);
      }

      setAiResponse(data.response);
      
      toast({
        title: "AI Help",
        description: "Got some personalized advice for you!"
      });
    } catch (error) {
      console.error('AI Help Error:', error);
      toast({
        title: "Error",
        description: "Failed to get AI help. Please try again.",
        variant: "destructive"
      });
    } finally {
      setIsAiLoading(false);
    }
  };

  return (
    <Card className="p-6 bg-gradient-to-r from-purple-50 to-pink-50 border-purple-200">
      <div className="space-y-4">
        <div className="flex items-center space-x-2">
          <Sparkles className="w-5 h-5 text-purple-600" />
          <h3 className="text-lg font-semibold text-gray-900">Ask AI for Help</h3>
        </div>
        
        <div className="flex space-x-3">
          <Input
            placeholder="Ask for career advice, tips, or guidance..."
            value={aiQuestion}
            onChange={(e) => setAiQuestion(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleAiHelp()}
            className="flex-1"
          />
          <Button 
            onClick={handleAiHelp}
            disabled={isAiLoading || !aiQuestion.trim()}
            className="bg-purple-600 hover:bg-purple-700 text-white"
          >
            {isAiLoading ? (
              <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
            ) : (
              <Search className="w-4 h-4" />
            )}
          </Button>
        </div>

        {aiResponse && (
          <div className="mt-4 p-4 bg-white rounded-lg border border-purple-200">
            <div className="flex items-start space-x-3">
              <Sparkles className="w-5 h-5 text-purple-600 mt-0.5 flex-shrink-0" />
              <p className="text-gray-700 leading-relaxed">{aiResponse}</p>
            </div>
          </div>
        )}
      </div>
    </Card>
  );
};

export default AskAIHelp;
