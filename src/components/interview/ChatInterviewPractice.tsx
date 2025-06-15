import React, { useState, useEffect, useRef } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ArrowLeft, Send, MessageCircle, Brain, CheckCircle } from 'lucide-react';
import { supabase } from '@/integrations/supabase/client';
import { useToast } from '@/hooks/use-toast';

interface Message {
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
}

interface ChatInterviewPracticeProps {
  onBack: () => void;
}

export default function ChatInterviewPractice({ onBack }: ChatInterviewPracticeProps) {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [sessionId, setSessionId] = useState<string | null>(null);
  const [interviewStarted, setInterviewStarted] = useState(false);
  const [interviewEnded, setInterviewEnded] = useState(false);
  const [feedback, setFeedback] = useState<string | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const { toast } = useToast();

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const startInterview = async () => {
    setLoading(true);
    try {
      console.log('Starting chat interview...');
      
      const { data, error } = await supabase.functions.invoke('chat-interview', {
        body: { action: 'start_interview' }
      });

      console.log('Chat interview response:', data, error);

      if (error) {
        console.error('Interview start error:', error);
        throw new Error(error.message || 'Failed to start interview');
      }

      if (!data || !data.message) {
        throw new Error('Invalid response from interview service');
      }

      setMessages([{
        role: 'assistant',
        content: data.message.content,
        timestamp: new Date()
      }]);
      setSessionId(data.sessionId);
      setInterviewStarted(true);
      
      toast({
        title: "Interview Started",
        description: "Your AI interview has begun. Answer the questions to the best of your ability.",
      });
    } catch (error) {
      console.error('Failed to start interview:', error);
      toast({
        title: "Error",
        description: error instanceof Error ? error.message : "Failed to start interview. Please try again.",
        variant: "destructive"
      });
    } finally {
      setLoading(false);
    }
  };

  const sendMessage = async () => {
    if (!input.trim() || loading) return;

    const userMessage: Message = {
      role: 'user',
      content: input.trim(),
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setLoading(true);

    try {
      const conversationMessages = [...messages, userMessage].map(m => ({
        role: m.role,
        content: m.content
      }));

      console.log('Sending message to chat interview:', conversationMessages);

      const { data, error } = await supabase.functions.invoke('chat-interview', {
        body: { 
          action: 'send_message',
          messages: conversationMessages
        }
      });

      console.log('Message response:', data, error);

      if (error) {
        throw new Error(error.message || 'Failed to send message');
      }

      if (!data || !data.message) {
        throw new Error('Invalid response from interview service');
      }

      setMessages(prev => [...prev, {
        role: 'assistant',
        content: data.message.content,
        timestamp: new Date()
      }]);
    } catch (error) {
      console.error('Failed to send message:', error);
      toast({
        title: "Error",
        description: error instanceof Error ? error.message : "Failed to send message. Please try again.",
        variant: "destructive"
      });
    } finally {
      setLoading(false);
    }
  };

  const endInterview = async () => {
    setLoading(true);
    try {
      const conversationMessages = messages.map(m => ({
        role: m.role,
        content: m.content
      }));

      console.log('Ending interview with messages:', conversationMessages);

      const { data, error } = await supabase.functions.invoke('chat-interview', {
        body: { 
          action: 'end_interview',
          messages: conversationMessages
        }
      });

      console.log('End interview response:', data, error);

      if (error) {
        throw new Error(error.message || 'Failed to end interview');
      }

      setFeedback(data.feedback);
      setInterviewEnded(true);
      
      toast({
        title: "Interview Complete",
        description: "Your feedback is ready!",
      });
    } catch (error) {
      console.error('Failed to end interview:', error);
      toast({
        title: "Error",
        description: error instanceof Error ? error.message : "Failed to end interview. Please try again.",
        variant: "destructive"
      });
    } finally {
      setLoading(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  if (interviewEnded && feedback) {
    return (
      <div className="max-w-4xl mx-auto p-6">
        <div className="flex items-center gap-4 mb-6">
          <Button 
            variant="outline" 
            onClick={onBack}
            className="flex items-center gap-2"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Practice Modes
          </Button>
          
          <Badge variant="secondary" className="bg-green-100 text-green-800">
            <CheckCircle className="w-4 h-4 mr-1" />
            Interview Completed
          </Badge>
        </div>

        <Card className="p-8">
          <div className="text-center space-y-6">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto">
              <Brain className="w-8 h-8 text-green-600" />
            </div>
            
            <h2 className="text-2xl font-light text-gray-900">Interview Feedback</h2>
            
            <div className="bg-gray-50 rounded-lg p-6 text-left">
              <div className="whitespace-pre-wrap text-gray-700 leading-relaxed">
                {feedback}
              </div>
            </div>
            
            <div className="flex gap-4 justify-center">
              <Button onClick={onBack} variant="outline">
                Try Another Interview
              </Button>
              <Button onClick={() => window.location.reload()}>
                Start New Session
              </Button>
            </div>
          </div>
        </Card>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto p-6">
      <div className="flex items-center gap-4 mb-6">
        <Button 
          variant="outline" 
          onClick={onBack}
          className="flex items-center gap-2"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Practice Modes
        </Button>
        
        <Badge variant="secondary" className="bg-blue-100 text-blue-800">
          <MessageCircle className="w-4 h-4 mr-1" />
          Chat Interview
        </Badge>
      </div>

      <Card className="p-8">
        {!interviewStarted ? (
          <div className="text-center space-y-6">
            <MessageCircle className="w-16 h-16 text-blue-600 mx-auto" />
            <h2 className="text-2xl font-light text-gray-900">Ready to Start Your Chat Interview?</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              This is an AI-powered text-based interview where you'll answer questions through chat. 
              You'll receive real-time feedback and detailed analysis at the end.
            </p>
            
            <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
              <h3 className="font-medium text-blue-900 mb-2">What to expect:</h3>
              <ul className="text-sm text-blue-800 space-y-1 text-left max-w-md mx-auto">
                <li>• Professional interview questions</li>
                <li>• Real-time AI feedback</li>
                <li>• Comprehensive performance analysis</li>
                <li>• Improvement recommendations</li>
              </ul>
            </div>
            
            <Button 
              onClick={startInterview}
              disabled={loading}
              className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3"
            >
              {loading ? 'Starting...' : 'Start Chat Interview'}
            </Button>
          </div>
        ) : (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-medium text-gray-900">Chat Interview Session</h3>
              <Button 
                onClick={endInterview}
                disabled={loading}
                variant="outline"
                className="text-red-600 hover:text-red-700"
              >
                End Interview & Get Feedback
              </Button>
            </div>

            <div className="h-96 overflow-y-auto border border-gray-200 rounded-lg p-4 bg-gray-50 space-y-4">
              {messages.map((message, index) => (
                <div
                  key={index}
                  className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[80%] px-4 py-2 rounded-lg ${
                      message.role === 'user'
                        ? 'bg-blue-600 text-white'
                        : 'bg-white text-gray-900 border border-gray-200'
                    }`}
                  >
                    <div className="whitespace-pre-wrap">{message.content}</div>
                    <div className={`text-xs mt-1 ${
                      message.role === 'user' ? 'text-blue-100' : 'text-gray-500'
                    }`}>
                      {message.timestamp.toLocaleTimeString()}
                    </div>
                  </div>
                </div>
              ))}
              
              {loading && (
                <div className="flex justify-start">
                  <div className="bg-white border border-gray-200 rounded-lg px-4 py-2">
                    <div className="flex items-center space-x-2">
                      <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                      <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                      <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                    </div>
                  </div>
                </div>
              )}
              
              <div ref={messagesEndRef} />
            </div>

            <div className="flex gap-3">
              <textarea
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Type your response..."
                className="flex-1 border border-gray-300 rounded-lg px-4 py-3 resize-none focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                rows={2}
                disabled={loading}
              />
              <Button
                onClick={sendMessage}
                disabled={loading || !input.trim()}
                className="bg-blue-600 hover:bg-blue-700 px-6"
              >
                <Send className="w-4 h-4" />
              </Button>
            </div>
          </div>
        )}
      </Card>
    </div>
  );
}
