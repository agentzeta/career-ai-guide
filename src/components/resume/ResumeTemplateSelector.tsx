
import React from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Crown, Star, Zap } from 'lucide-react';

interface Template {
  id: string;
  name: string;
  category: string;
  preview: string;
  isPremium: boolean;
  rating: number;
  description: string;
  colorScheme: string;
}

interface ResumeTemplateSelectorProps {
  onTemplateSelect: (templateId: string) => void;
  selectedTemplate?: string;
}

const ResumeTemplateSelector: React.FC<ResumeTemplateSelectorProps> = ({
  onTemplateSelect,
  selectedTemplate
}) => {
  const templates: Template[] = [
    {
      id: 'modern-minimal',
      name: 'Modern Minimal',
      category: 'Professional',
      preview: '/placeholder.svg',
      isPremium: false,
      rating: 4.8,
      description: 'Clean, modern design perfect for tech professionals',
      colorScheme: 'blue'
    },
    {
      id: 'executive-classic',
      name: 'Executive Classic',
      category: 'Corporate',
      preview: '/placeholder.svg',
      isPremium: true,
      rating: 4.9,
      description: 'Traditional layout for senior executive positions',
      colorScheme: 'gray'
    },
    {
      id: 'creative-bold',
      name: 'Creative Bold',
      category: 'Creative',
      preview: '/placeholder.svg',
      isPremium: true,
      rating: 4.7,
      description: 'Eye-catching design for creative professionals',
      colorScheme: 'purple'
    },
    {
      id: 'startup-modern',
      name: 'Startup Modern',
      category: 'Startup',
      preview: '/placeholder.svg',
      isPremium: false,
      rating: 4.6,
      description: 'Dynamic layout perfect for startup environments',
      colorScheme: 'emerald'
    },
    {
      id: 'academic-formal',
      name: 'Academic Formal',
      category: 'Academic',
      preview: '/placeholder.svg',
      isPremium: false,
      rating: 4.5,
      description: 'Formal structure ideal for academic positions',
      colorScheme: 'indigo'
    },
    {
      id: 'designer-portfolio',
      name: 'Designer Portfolio',
      category: 'Design',
      preview: '/placeholder.svg',
      isPremium: true,
      rating: 4.9,
      description: 'Showcase your design work with this visual layout',
      colorScheme: 'pink'
    }
  ];

  const categories = ['All', 'Professional', 'Creative', 'Corporate', 'Startup', 'Academic', 'Design'];
  const [selectedCategory, setSelectedCategory] = React.useState('All');

  const filteredTemplates = selectedCategory === 'All' 
    ? templates 
    : templates.filter(t => t.category === selectedCategory);

  return (
    <div className="space-y-8">
      <div className="text-center">
        <h2 className="text-3xl font-light text-gray-900 mb-4">Choose Your Template</h2>
        <p className="text-xl text-gray-600">Select a design that reflects your professional style</p>
      </div>

      {/* Category Filter */}
      <div className="flex flex-wrap justify-center gap-3">
        {categories.map((category) => (
          <Button
            key={category}
            variant={selectedCategory === category ? "default" : "outline"}
            onClick={() => setSelectedCategory(category)}
            className={selectedCategory === category ? "bg-gray-900 text-white" : ""}
          >
            {category}
          </Button>
        ))}
      </div>

      {/* Templates Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredTemplates.map((template) => (
          <Card 
            key={template.id}
            className={`group cursor-pointer transition-all duration-300 hover:shadow-lg border-2 ${
              selectedTemplate === template.id 
                ? 'border-blue-500 shadow-lg' 
                : 'border-gray-200 hover:border-gray-300'
            }`}
            onClick={() => onTemplateSelect(template.id)}
          >
            <div className="relative">
              {/* Template Preview */}
              <div className="aspect-[3/4] bg-gray-50 rounded-t-lg overflow-hidden">
                <img 
                  src={template.preview} 
                  alt={template.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                {template.isPremium && (
                  <div className="absolute top-3 right-3">
                    <Badge className="bg-yellow-100 text-yellow-800 border-yellow-200">
                      <Crown className="w-3 h-3 mr-1" />
                      Premium
                    </Badge>
                  </div>
                )}
                {selectedTemplate === template.id && (
                  <div className="absolute inset-0 bg-blue-500 bg-opacity-20 flex items-center justify-center">
                    <div className="bg-blue-500 text-white rounded-full p-2">
                      <Zap className="w-6 h-6" />
                    </div>
                  </div>
                )}
              </div>

              {/* Template Info */}
              <div className="p-6">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="font-medium text-gray-900">{template.name}</h3>
                  <div className="flex items-center">
                    <Star className="w-4 h-4 text-yellow-400 fill-current" />
                    <span className="text-sm text-gray-600 ml-1">{template.rating}</span>
                  </div>
                </div>
                <p className="text-sm text-gray-600 mb-3">{template.description}</p>
                <Badge variant="secondary" className="text-xs">
                  {template.category}
                </Badge>
              </div>
            </div>
          </Card>
        ))}
      </div>

      <div className="text-center">
        <Button
          disabled={!selectedTemplate}
          className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3"
        >
          Continue with Selected Template
        </Button>
      </div>
    </div>
  );
};

export default ResumeTemplateSelector;
