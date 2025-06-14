
import React from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Crown, Star, Zap } from 'lucide-react';

interface Template {
  id: string;
  name: string;
  category: string;
  isPremium: boolean;
  rating: number;
  description: string;
  colorScheme: string;
}

interface ResumeTemplateSelectorProps {
  onTemplateSelect: (templateId: string) => void;
  selectedTemplate?: string;
}

// Sample resume data for previews
const sampleResumeData = {
  name: "Sarah Johnson",
  title: "Senior Software Engineer",
  email: "sarah.johnson@email.com",
  phone: "(555) 123-4567",
  location: "San Francisco, CA",
  skills: ["React", "TypeScript", "Node.js", "Python", "AWS"],
  experience: [
    {
      company: "TechCorp Inc.",
      position: "Senior Software Engineer",
      duration: "2021 - Present",
      description: "Led development of scalable web applications"
    },
    {
      company: "StartupXYZ",
      position: "Full Stack Developer",
      duration: "2019 - 2021",
      description: "Built responsive web apps using React and Node.js"
    }
  ],
  education: {
    degree: "B.S. Computer Science",
    school: "University of California",
    year: "2019"
  }
};

const ResumeTemplatePreview: React.FC<{ templateId: string; className?: string }> = ({ 
  templateId, 
  className = "" 
}) => {
  const getTemplatePreview = (id: string) => {
    const baseClasses = "bg-white p-4 text-xs leading-tight h-full overflow-hidden";
    
    switch (id) {
      case 'modern-minimal':
        return (
          <div className={`${baseClasses} border-l-4 border-blue-500 ${className}`}>
            <div className="flex items-start gap-3 mb-3">
              <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                <span className="text-blue-600 font-semibold text-xs">SJ</span>
              </div>
              <div>
                <h3 className="font-bold text-gray-900 text-sm">{sampleResumeData.name}</h3>
                <p className="text-blue-600 font-medium text-xs">{sampleResumeData.title}</p>
                <p className="text-gray-600 text-xs">{sampleResumeData.email}</p>
              </div>
            </div>
            
            <div className="space-y-2">
              <div>
                <h4 className="font-semibold text-blue-600 text-xs mb-1">EXPERIENCE</h4>
                <div className="space-y-1">
                  <div>
                    <p className="font-medium text-xs">{sampleResumeData.experience[0].company}</p>
                    <p className="text-xs text-gray-600">{sampleResumeData.experience[0].position}</p>
                    <p className="text-xs text-gray-500">{sampleResumeData.experience[0].duration}</p>
                  </div>
                </div>
              </div>
              
              <div>
                <h4 className="font-semibold text-blue-600 text-xs mb-1">SKILLS</h4>
                <div className="flex flex-wrap gap-1">
                  {sampleResumeData.skills.slice(0, 3).map((skill, i) => (
                    <span key={i} className="bg-blue-100 text-blue-800 px-1 py-0.5 rounded text-xs">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        );
      
      case 'executive-classic':
        return (
          <div className={`${baseClasses} border-t-4 border-gray-700 ${className}`}>
            <div className="text-center mb-3 border-b border-gray-300 pb-2">
              <h3 className="font-bold text-gray-900 text-sm">{sampleResumeData.name}</h3>
              <p className="text-gray-600 text-xs">{sampleResumeData.title}</p>
              <p className="text-gray-500 text-xs">{sampleResumeData.email} | {sampleResumeData.phone}</p>
            </div>
            
            <div className="space-y-2">
              <div>
                <h4 className="font-semibold text-gray-700 text-xs mb-1 uppercase tracking-wide">Experience</h4>
                <div className="pl-2">
                  <p className="font-medium text-xs">{sampleResumeData.experience[0].company}</p>
                  <p className="text-xs text-gray-600">{sampleResumeData.experience[0].position}</p>
                  <p className="text-xs text-gray-500">{sampleResumeData.experience[0].duration}</p>
                </div>
              </div>
              
              <div>
                <h4 className="font-semibold text-gray-700 text-xs mb-1 uppercase tracking-wide">Education</h4>
                <div className="pl-2">
                  <p className="text-xs">{sampleResumeData.education.degree}</p>
                  <p className="text-xs text-gray-600">{sampleResumeData.education.school}</p>
                </div>
              </div>
            </div>
          </div>
        );
      
      case 'creative-bold':
        return (
          <div className={`${baseClasses} bg-gradient-to-br from-purple-50 to-pink-50 ${className}`}>
            <div className="flex items-start gap-2 mb-3">
              <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-500 rounded-xl flex items-center justify-center">
                <span className="text-white font-bold text-xs">SJ</span>
              </div>
              <div>
                <h3 className="font-bold text-purple-700 text-sm">{sampleResumeData.name}</h3>
                <p className="text-pink-600 font-medium text-xs">{sampleResumeData.title}</p>
                <p className="text-purple-600 text-xs">{sampleResumeData.location}</p>
              </div>
            </div>
            
            <div className="bg-white/60 rounded-lg p-2 mb-2">
              <h4 className="font-semibold text-purple-600 text-xs mb-1">EXPERIENCE</h4>
              <p className="text-xs font-medium">{sampleResumeData.experience[0].company}</p>
              <p className="text-xs text-gray-600">{sampleResumeData.experience[0].position}</p>
            </div>
            
            <div className="grid grid-cols-2 gap-1">
              <div className="bg-purple-100 rounded p-1">
                <h5 className="font-semibold text-purple-600 text-xs">Skills</h5>
                <p className="text-xs">{sampleResumeData.skills.slice(0, 2).join(', ')}</p>
              </div>
              <div className="bg-pink-100 rounded p-1">
                <h5 className="font-semibold text-pink-600 text-xs">Education</h5>
                <p className="text-xs">{sampleResumeData.education.degree}</p>
              </div>
            </div>
          </div>
        );
      
      case 'startup-modern':
        return (
          <div className={`${baseClasses} border-2 border-emerald-300 rounded-lg ${className}`}>
            <div className="flex justify-between items-start mb-3">
              <div>
                <h3 className="font-bold text-emerald-700 text-sm">{sampleResumeData.name}</h3>
                <p className="text-gray-600 text-xs">{sampleResumeData.title}</p>
                <div className="flex items-center gap-1 mt-1">
                  <div className="w-2 h-2 bg-emerald-500 rounded-full"></div>
                  <p className="text-emerald-600 text-xs">{sampleResumeData.location}</p>
                </div>
              </div>
              <div className="w-8 h-8 bg-emerald-100 rounded-full flex items-center justify-center">
                <span className="text-emerald-600 text-xs font-bold">SJ</span>
              </div>
            </div>
            
            <div className="bg-emerald-50 border-l-2 border-emerald-400 p-2 mb-2">
              <h4 className="font-semibold text-emerald-600 text-xs mb-1">EXPERIENCE</h4>
              <p className="text-xs font-medium">{sampleResumeData.experience[0].company}</p>
              <p className="text-xs text-emerald-700">{sampleResumeData.experience[0].position}</p>
            </div>
            
            <div className="grid grid-cols-2 gap-2">
              <div>
                <h4 className="font-semibold text-emerald-600 text-xs mb-1">Skills</h4>
                <p className="text-xs">{sampleResumeData.skills.slice(0, 2).join(', ')}</p>
              </div>
              <div>
                <h4 className="font-semibold text-emerald-600 text-xs mb-1">Education</h4>
                <p className="text-xs">{sampleResumeData.education.school}</p>
              </div>
            </div>
          </div>
        );
      
      case 'academic-formal':
        return (
          <div className={`${baseClasses} ${className}`}>
            <div className="text-center border-b-2 border-indigo-300 pb-2 mb-3">
              <h3 className="font-bold text-indigo-800 text-sm">{sampleResumeData.name}</h3>
              <p className="text-gray-600 text-xs">{sampleResumeData.title}</p>
              <p className="text-gray-500 text-xs">{sampleResumeData.email}</p>
            </div>
            
            <div className="space-y-2">
              <div>
                <h4 className="font-semibold text-indigo-700 text-xs border-b border-indigo-300 mb-1">EDUCATION</h4>
                <div className="pl-3">
                  <p className="text-xs font-medium">{sampleResumeData.education.degree}</p>
                  <p className="text-xs text-gray-600">{sampleResumeData.education.school}, {sampleResumeData.education.year}</p>
                </div>
              </div>
              
              <div>
                <h4 className="font-semibold text-indigo-700 text-xs border-b border-indigo-300 mb-1">EXPERIENCE</h4>
                <div className="pl-3">
                  <p className="text-xs font-medium">{sampleResumeData.experience[0].company}</p>
                  <p className="text-xs text-gray-600">{sampleResumeData.experience[0].position}</p>
                </div>
              </div>
            </div>
          </div>
        );
      
      case 'designer-portfolio':
        return (
          <div className={`${baseClasses} bg-gradient-to-br from-pink-50 to-rose-50 ${className}`}>
            <div className="flex items-center gap-2 mb-3">
              <div className="w-12 h-12 bg-gradient-to-br from-pink-500 to-rose-500 rounded-xl flex items-center justify-center">
                <span className="text-white font-bold text-xs">SJ</span>
              </div>
              <div>
                <h3 className="font-bold text-pink-700 text-sm">{sampleResumeData.name}</h3>
                <p className="text-rose-600 text-xs">{sampleResumeData.title}</p>
                <p className="text-pink-500 text-xs">{sampleResumeData.email}</p>
              </div>
            </div>
            
            <div className="bg-white/70 rounded-lg p-2 mb-2">
              <div className="grid grid-cols-3 gap-1 mb-2">
                <div className="aspect-square bg-gradient-to-br from-pink-300 to-rose-300 rounded"></div>
                <div className="aspect-square bg-gradient-to-br from-rose-300 to-pink-400 rounded"></div>
                <div className="aspect-square bg-gradient-to-br from-pink-400 to-rose-400 rounded"></div>
              </div>
              <h4 className="font-semibold text-pink-600 text-xs mb-1">Portfolio</h4>
              <p className="text-xs">Creative design projects</p>
            </div>
            
            <div>
              <h4 className="font-semibold text-rose-600 text-xs mb-1">Skills</h4>
              <div className="grid grid-cols-2 gap-1">
                {sampleResumeData.skills.slice(0, 4).map((skill, i) => (
                  <span key={i} className="text-xs bg-pink-100 px-1 rounded">{skill}</span>
                ))}
              </div>
            </div>
          </div>
        );
      
      default:
        return (
          <div className={`${baseClasses} bg-gray-100 ${className}`}>
            <h3 className="font-bold text-gray-800 text-sm mb-2">{sampleResumeData.name}</h3>
            <p className="text-xs text-gray-600 mb-2">{sampleResumeData.title}</p>
            <div className="space-y-1">
              <p className="text-xs text-gray-500">Experience: {sampleResumeData.experience[0].company}</p>
              <p className="text-xs text-gray-500">Education: {sampleResumeData.education.degree}</p>
              <p className="text-xs text-gray-500">Skills: {sampleResumeData.skills.slice(0, 3).join(', ')}</p>
            </div>
          </div>
        );
    }
  };

  return (
    <div className="aspect-[3/4] overflow-hidden rounded-lg border border-gray-200 shadow-sm">
      {getTemplatePreview(templateId)}
    </div>
  );
};

const ResumeTemplateSelector: React.FC<ResumeTemplateSelectorProps> = ({
  onTemplateSelect,
  selectedTemplate
}) => {
  const templates: Template[] = [
    {
      id: 'modern-minimal',
      name: 'Modern Minimal',
      category: 'Professional',
      isPremium: false,
      rating: 4.8,
      description: 'Clean, modern design perfect for tech professionals',
      colorScheme: 'blue'
    },
    {
      id: 'executive-classic',
      name: 'Executive Classic',
      category: 'Corporate',
      isPremium: true,
      rating: 4.9,
      description: 'Traditional layout for senior executive positions',
      colorScheme: 'gray'
    },
    {
      id: 'creative-bold',
      name: 'Creative Bold',
      category: 'Creative',
      isPremium: true,
      rating: 4.7,
      description: 'Eye-catching design for creative professionals',
      colorScheme: 'purple'
    },
    {
      id: 'startup-modern',
      name: 'Startup Modern',
      category: 'Startup',
      isPremium: false,
      rating: 4.6,
      description: 'Dynamic layout perfect for startup environments',
      colorScheme: 'emerald'
    },
    {
      id: 'academic-formal',
      name: 'Academic Formal',
      category: 'Academic',
      isPremium: false,
      rating: 4.5,
      description: 'Formal structure ideal for academic positions',
      colorScheme: 'indigo'
    },
    {
      id: 'designer-portfolio',
      name: 'Designer Portfolio',
      category: 'Design',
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
    <div className="space-y-6 max-w-7xl mx-auto px-4">
      <div className="text-center">
        <h2 className="text-3xl font-light text-gray-900 mb-3">Choose Your Template</h2>
        <p className="text-lg text-gray-600">Select a design that reflects your professional style</p>
      </div>

      {/* Category Filter */}
      <div className="flex flex-wrap justify-center gap-2">
        {categories.map((category) => (
          <Button
            key={category}
            variant={selectedCategory === category ? "default" : "outline"}
            size="sm"
            onClick={() => setSelectedCategory(category)}
            className={selectedCategory === category ? "bg-gray-900 text-white" : ""}
          >
            {category}
          </Button>
        ))}
      </div>

      {/* Templates Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredTemplates.map((template) => (
          <Card 
            key={template.id}
            className={`group cursor-pointer transition-all duration-300 hover:shadow-lg border-2 ${
              selectedTemplate === template.id 
                ? 'border-blue-500 shadow-lg ring-2 ring-blue-200' 
                : 'border-gray-200 hover:border-gray-300'
            }`}
            onClick={() => onTemplateSelect(template.id)}
          >
            <div className="relative">
              {/* Template Preview */}
              <div className="relative">
                <ResumeTemplatePreview 
                  templateId={template.id}
                  className="group-hover:scale-105 transition-transform duration-300"
                />
                {template.isPremium && (
                  <div className="absolute top-2 right-2">
                    <Badge className="bg-yellow-100 text-yellow-800 border-yellow-200 text-xs">
                      <Crown className="w-3 h-3 mr-1" />
                      Premium
                    </Badge>
                  </div>
                )}
                {selectedTemplate === template.id && (
                  <div className="absolute inset-0 bg-blue-500 bg-opacity-20 flex items-center justify-center rounded-lg">
                    <div className="bg-blue-500 text-white rounded-full p-2">
                      <Zap className="w-5 h-5" />
                    </div>
                  </div>
                )}
              </div>

              {/* Template Info */}
              <div className="p-4">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="font-medium text-gray-900 text-sm">{template.name}</h3>
                  <div className="flex items-center">
                    <Star className="w-3 h-3 text-yellow-400 fill-current" />
                    <span className="text-xs text-gray-600 ml-1">{template.rating}</span>
                  </div>
                </div>
                <p className="text-xs text-gray-600 mb-2 line-clamp-2">{template.description}</p>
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
          onClick={() => selectedTemplate && onTemplateSelect(selectedTemplate)}
          className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3"
        >
          Continue with Selected Template
        </Button>
      </div>
    </div>
  );
};

export default ResumeTemplateSelector;
