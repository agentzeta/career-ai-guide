
import React, { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Compass, Loader2, Search, Lightbulb } from 'lucide-react';

const ExploreNewSection: React.FC = () => {
  const [keywords, setKeywords] = useState('');
  const [exploration, setExploration] = useState<string>('');
  const [isGenerating, setIsGenerating] = useState(false);

  const exploreKeywords = async () => {
    if (!keywords.trim()) return;
    
    setIsGenerating(true);
    
    // Simulate AI generation - in real app, this would call your AI service
    setTimeout(() => {
      const explorations = {
        'space': "🚀 The cosmos is vast and full of mysteries! Did you know that space technology has led to innovations like memory foam, water purification systems, and even cordless tools? Exploring space science could open doors to aerospace engineering, astrophysics, or even space tourism industries!",
        'music': "🎵 Music is the universal language that transcends boundaries! The intersection of music and technology is creating exciting career paths in audio engineering, music therapy, AI-generated compositions, and even neuromusicology. Your musical curiosity could lead to surprising career opportunities!",
        'art': "🎨 Art isn't just creativity—it's problem-solving, visual communication, and innovation! Digital art, UX/UI design, art therapy, and creative technology are booming fields. Your artistic interests could complement any career path by enhancing your creative thinking skills!",
        'cooking': "👨‍🍳 The culinary world has exploded with innovation! Food science, nutritional technology, restaurant management systems, and sustainable agriculture are growing fields. Your passion for cooking could lead to careers in food tech, nutrition consulting, or hospitality technology!",
        'gaming': "🎮 Gaming is one of the fastest-growing industries! Game development, esports management, virtual reality, and gamification of education are creating countless opportunities. Your gaming interests could translate into careers in software development, psychology, or digital marketing!"
      };
      
      const defaultExploration = `🌟 "${keywords}" is a fascinating area to explore! This interest could connect to various career paths through creative thinking, problem-solving skills, and innovative applications. Consider how this passion might intersect with technology, education, research, or entrepreneurship. Your curiosity is your superpower!`;
      
      const keywordLower = keywords.toLowerCase();
      let response = defaultExploration;
      
      for (const [key, value] of Object.entries(explorations)) {
        if (keywordLower.includes(key)) {
          response = value;
          break;
        }
      }
      
      setExploration(response);
      setIsGenerating(false);
    }, 2000);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      exploreKeywords();
    }
  };

  return (
    <Card className="p-6 bg-gradient-to-br from-emerald-50 to-teal-50 border-emerald-200">
      <div className="text-center mb-6">
        <div className="flex items-center justify-center mb-4">
          <div className="w-12 h-12 bg-gradient-to-br from-emerald-500 to-teal-500 rounded-full flex items-center justify-center">
            <Compass className="w-6 h-6 text-white" />
          </div>
        </div>
        <h3 className="text-xl font-semibold text-emerald-900 mb-2">Explore Something New</h3>
        <p className="text-emerald-700">Enter any topic that sparks your curiosity</p>
      </div>

      <div className="space-y-4 mb-6">
        <div className="flex space-x-3">
          <Input
            placeholder="e.g., space, music, art, cooking, gaming..."
            value={keywords}
            onChange={(e) => setKeywords(e.target.value)}
            onKeyPress={handleKeyPress}
            className="flex-1"
          />
          <Button
            onClick={exploreKeywords}
            disabled={isGenerating || !keywords.trim()}
            className="bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white px-6"
          >
            {isGenerating ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : (
              <Search className="w-4 h-4" />
            )}
          </Button>
        </div>
      </div>

      {exploration && (
        <div className="bg-white p-6 rounded-lg border border-emerald-200 shadow-sm">
          <div className="flex items-start space-x-3">
            <Lightbulb className="w-5 h-5 text-yellow-500 mt-1 flex-shrink-0" />
            <div>
              <h4 className="font-medium text-emerald-900 mb-2">AI Exploration</h4>
              <p className="text-gray-700 leading-relaxed">{exploration}</p>
            </div>
          </div>
        </div>
      )}
    </Card>
  );
};

export default ExploreNewSection;
