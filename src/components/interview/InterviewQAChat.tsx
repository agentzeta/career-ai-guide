
import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { MessageCircle, Send, Loader2 } from 'lucide-react';
import { supabase } from '@/integrations/supabase/client';
import { useToast } from '@/hooks/use-toast';

interface QAMessage {
  id: string;
  type: 'question' | 'answer';
  content: string;
  timestamp: Date;
}

interface InterviewQAChatProps {
  analysisResults: any;
}

export default function InterviewQAChat({ analysisResults }: InterviewQAChatProps) {
  const [messages, setMessages] = useState<QAMessage[]>([]);
  const [currentQuestion, setCurrentQuestion] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const handleSubmitQuestion = async () => {
    if (!currentQuestion.trim() || isLoading) return;

    const questionId = Date.now().toString();
    const newQuestion: QAMessage = {
      id: questionId,
      type: 'question',
      content: currentQuestion.trim(),
      timestamp: new Date()
    };

    setMessages(prev => [...prev, newQuestion]);
    setCurrentQuestion('');
    setIsLoading(true);

    try {
      const { data, error } = await supabase.functions.invoke('interview-qa', {
        body: {
          question: newQuestion.content,
          analysisContext: analysisResults
        }
      });

      if (error) {
        throw new Error(error.message);
      }

      const answer: QAMessage = {
        id: `${questionId}-answer`,
        type: 'answer',
        content: data.answer,
        timestamp: new Date()
      };

      setMessages(prev => [...prev, answer]);
    } catch (error) {
      console.error('Error getting Q&A response:', error);
      toast({
        title: "Error",
        description: "Failed to get response. Please try again.",
        variant: "destructive"
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmitQuestion();
    }
  };

  return (
    <div className="border border-gray-200 rounded-lg">
      <div className="flex items-center gap-3 p-4 border-b border-gray-200 bg-gray-50">
        <MessageCircle className="w-5 h-5 text-blue-600" />
        <h3 className="font-medium text-gray-900">Ask Questions About Your Interview</h3>
      </div>
      
      <div className="p-4 space-y-4">
        {messages.length === 0 ? (
          <div className="text-center py-8 text-gray-500">
            <MessageCircle className="w-12 h-12 mx-auto mb-3 text-gray-300" />
            <p className="text-sm">Ask any questions about your interview performance, tips for improvement, or general interview advice.</p>
          </div>
        ) : (
          <div className="space-y-4 max-h-96 overflow-y-auto">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex ${message.type === 'question' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[80%] p-3 rounded-lg ${
                    message.type === 'question'
                      ? 'bg-blue-100 text-blue-900'
                      : 'bg-gray-100 text-gray-900'
                  }`}
                >
                  <p className="text-sm whitespace-pre-wrap">{message.content}</p>
                  <p className="text-xs opacity-70 mt-1">
                    {message.timestamp.toLocaleTimeString()}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}

        <div className="flex gap-2">
          <Textarea
            value={currentQuestion}
            onChange={(e) => setCurrentQuestion(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="Ask about your performance, improvement tips, or any interview questions..."
            className="flex-1 min-h-[80px] resize-none"
            disabled={isLoading}
          />
          <Button
            onClick={handleSubmitQuestion}
            disabled={!currentQuestion.trim() || isLoading}
            className="self-end"
          >
            {isLoading ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : (
              <Send className="w-4 h-4" />
            )}
          </Button>
        </div>

        {messages.length === 0 && (
          <div className="bg-blue-50 p-3 rounded-lg">
            <h4 className="font-medium text-blue-900 mb-2 text-sm">Example questions you can ask:</h4>
            <ul className="text-xs text-blue-800 space-y-1">
              <li>• "How can I improve my eye contact during video interviews?"</li>
              <li>• "What should I focus on to sound more confident?"</li>
              <li>• "Can you give me specific tips based on my performance?"</li>
              <li>• "How do I structure better answers using the STAR method?"</li>
            </ul>
          </div>
        )}
      </div>
    </div>
  );
}
