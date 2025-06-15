
import React, { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Sparkles, Loader2, Heart, Star } from 'lucide-react';

const InspireMeSection: React.FC = () => {
  const [inspiration, setInspiration] = useState<string>('');
  const [isGenerating, setIsGenerating] = useState(false);

  const generateInspiration = async () => {
    setIsGenerating(true);
    
    // Simulate AI generation - in real app, this would call your AI service
    setTimeout(() => {
      const inspirations = [
        "🚀 Every expert was once a beginner. Your learning journey is a testament to your commitment to growth. Remember, the skills you're building today are the foundation of tomorrow's opportunities!",
        "✨ Success isn't just about reaching the destination—it's about who you become along the way. Each lesson learned, each challenge overcome, makes you stronger and more capable.",
        "🌟 Your career journey is unique to you. Don't compare your progress to others. Focus on your growth, celebrate small wins, and trust the process. You're exactly where you need to be.",
        "💡 The future belongs to those who never stop learning. By investing in yourself today, you're creating infinite possibilities for tomorrow. Keep pushing forward!",
        "🎯 Every skill you master opens new doors. Every challenge you face builds resilience. You're not just learning—you're transforming into the professional you're meant to be."
      ];
      
      const randomInspiration = inspirations[Math.floor(Math.random() * inspirations.length)];
      setInspiration(randomInspiration);
      setIsGenerating(false);
    }, 2000);
  };

  return (
    <Card className="p-6 bg-gradient-to-br from-purple-50 to-pink-50 border-purple-200">
      <div className="text-center mb-6">
        <div className="flex items-center justify-center mb-4">
          <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full flex items-center justify-center">
            <Heart className="w-6 h-6 text-white" />
          </div>
        </div>
        <h3 className="text-xl font-semibold text-purple-900 mb-2">Need Some Inspiration?</h3>
        <p className="text-purple-700">Let AI motivate you on your learning journey</p>
      </div>

      <div className="text-center mb-6">
        <Button
          onClick={generateInspiration}
          disabled={isGenerating}
          className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white px-6 py-3 rounded-lg"
        >
          {isGenerating ? (
            <>
              <Loader2 className="w-4 h-4 mr-2 animate-spin" />
              Generating Inspiration...
            </>
          ) : (
            <>
              <Sparkles className="w-4 h-4 mr-2" />
              Inspire Me
            </>
          )}
        </Button>
      </div>

      {inspiration && (
        <div className="bg-white p-6 rounded-lg border border-purple-200 shadow-sm">
          <div className="flex items-start space-x-3">
            <Star className="w-5 h-5 text-yellow-500 mt-1 flex-shrink-0" />
            <p className="text-gray-700 leading-relaxed">{inspiration}</p>
          </div>
        </div>
      )}
    </Card>
  );
};

export default InspireMeSection;
