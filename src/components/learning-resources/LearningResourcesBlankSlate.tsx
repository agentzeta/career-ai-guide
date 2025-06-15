
import React from "react";
import Navigation from "@/components/Navigation";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Target, ExternalLink } from "lucide-react";

interface LearningResourcesBlankSlateProps {
  resourceLinks: Array<{name: string, url: string, color: string}>;
  onPlatformClick: (platform: {name: string, url: string}) => void;
}

export default function LearningResourcesBlankSlate({ 
  resourceLinks, 
  onPlatformClick 
}: LearningResourcesBlankSlateProps) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50">
      <Navigation />
      <main className="pt-4">
        <div className="max-w-2xl mx-auto px-4 text-center">
          <div className="mb-8">
            <h1 className="text-3xl font-light text-blue-900 mb-4">Discover Learning Resources</h1>
            <p className="text-lg text-blue-700 font-light leading-relaxed">
              Create your learning path first to get AI-curated resources perfectly matched to your goals and current skill level.
            </p>
          </div>
          <div className="space-y-4">
            <Button 
              size="lg"
              className="bg-blue-600 text-white hover:bg-blue-700 px-8 py-3 text-base font-medium"
              onClick={() => window.location.href = '/learning-path'}
            >
              Create Learning Path
            </Button>
            <p className="text-sm text-blue-600">
              Get personalized course recommendations • Curated by AI
            </p>
          </div>
          
          <div className="mt-16">
            <h2 className="text-xl font-light text-blue-900 mb-6">Popular Learning Platforms</h2>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {resourceLinks.map(link => (
                <button 
                  key={link.url} 
                  onClick={() => onPlatformClick({name: link.name, url: link.url})}
                  className={`p-4 border rounded-lg transition-all text-center group ${link.color}`}
                >
                  <span className="text-gray-800 font-medium group-hover:text-black">{link.name}</span>
                  <ExternalLink className="w-4 h-4 text-gray-600 mx-auto mt-2" />
                </button>
              ))}
            </div>
          </div>

          {/* Call to Action Section */}
          <div className="mt-16 mb-12">
            <Card className="p-8 bg-gradient-to-r from-blue-600 to-purple-600 text-white border-0">
              <div className="text-center">
                <Target className="w-12 h-12 mx-auto mb-4 text-white" />
                <h3 className="text-2xl font-light mb-4">Ready to Start Your Career Journey?</h3>
                <p className="text-blue-100 mb-6 max-w-lg mx-auto">
                  Join thousands of professionals who've accelerated their careers with AI-powered learning paths and personalized recommendations.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Button 
                    size="lg"
                    className="bg-white text-blue-600 hover:bg-blue-50 px-8 py-3 font-medium"
                    onClick={() => window.location.href = '/learning-path'}
                  >
                    Create Learning Path
                  </Button>
                  <Button 
                    size="lg"
                    variant="outline"
                    className="border-white text-white hover:bg-white hover:text-blue-600 px-8 py-3 font-medium"
                    onClick={() => window.location.href = '/skills'}
                  >
                    Take Skills Assessment
                  </Button>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </main>
    </div>
  );
}
