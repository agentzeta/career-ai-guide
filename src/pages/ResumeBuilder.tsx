
import React, { useState, useRef } from "react";
import Navigation from '@/components/Navigation';
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { 
  FileText, 
  Upload, 
  Sparkles, 
  Download, 
  Edit3, 
  Plus,
  Eye,
  Save,
  Trash2,
  Copy,
  Palette
} from "lucide-react";

const ResumeBuilder = () => {
  const [currentStep, setCurrentStep] = useState('welcome'); // welcome, upload, choose-template, build, edit, preview
  const [selectedTemplate, setSelectedTemplate] = useState<string | null>(null);
  const [savedResumes, setSavedResumes] = useState([]);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const resumeTemplates = [
    {
      id: 'modern',
      name: 'Modern Professional',
      description: 'Clean, contemporary design perfect for tech and creative roles',
      preview: '/placeholder.svg',
      color: 'blue'
    },
    {
      id: 'classic',
      name: 'Classic Executive',
      description: 'Traditional layout ideal for corporate and finance positions',
      preview: '/placeholder.svg',
      color: 'gray'
    },
    {
      id: 'creative',
      name: 'Creative Portfolio',
      description: 'Bold design showcasing creativity for design and marketing roles',
      preview: '/placeholder.svg',
      color: 'purple'
    },
    {
      id: 'minimal',
      name: 'Minimal Clean',
      description: 'Simple, elegant layout focusing on content over design',
      preview: '/placeholder.svg',
      color: 'emerald'
    }
  ];

  const getTemplateColor = (color: string) => {
    switch (color) {
      case 'blue': return 'border-blue-200 hover:border-blue-300 bg-blue-50';
      case 'purple': return 'border-purple-200 hover:border-purple-300 bg-purple-50';
      case 'emerald': return 'border-emerald-200 hover:border-emerald-300 bg-emerald-50';
      default: return 'border-gray-200 hover:border-gray-300 bg-gray-50';
    }
  };

  const WelcomeStep = () => (
    <div className="text-center max-w-4xl mx-auto">
      <div className="flex items-center justify-center mb-8">
        <Sparkles className="w-12 h-12 text-blue-600 mr-4" />
        <h1 className="text-5xl font-light text-gray-900">Resume Builder</h1>
      </div>
      <p className="text-2xl text-gray-600 mb-12 leading-relaxed">
        Create a professional resume that gets you noticed by top employers
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
        <Card className="p-8 border-0 shadow-sm hover:shadow-md transition-shadow cursor-pointer" 
              onClick={() => setCurrentStep('upload')}>
          <Upload className="w-16 h-16 text-blue-600 mx-auto mb-6" />
          <h3 className="text-2xl font-medium text-gray-900 mb-4">Upload Existing Resume</h3>
          <p className="text-gray-600 leading-relaxed">
            Have a resume already? Upload it and we'll help you improve and customize it
          </p>
        </Card>

        <Card className="p-8 border-0 shadow-sm hover:shadow-md transition-shadow cursor-pointer"
              onClick={() => setCurrentStep('choose-template')}>
          <Edit3 className="w-16 h-16 text-emerald-600 mx-auto mb-6" />
          <h3 className="text-2xl font-medium text-gray-900 mb-4">Build from Scratch</h3>
          <p className="text-gray-600 leading-relaxed">
            Start fresh with our AI-powered builder and professional templates
          </p>
        </Card>
      </div>

      <div className="bg-gray-50 rounded-2xl p-8 border">
        <h4 className="text-xl font-medium text-gray-900 mb-4">✨ What makes our builder special?</h4>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
          <div>
            <h5 className="font-medium text-gray-900 mb-2">AI-Powered Content</h5>
            <p className="text-gray-600 text-sm">Get intelligent suggestions for content, keywords, and formatting</p>
          </div>
          <div>
            <h5 className="font-medium text-gray-900 mb-2">ATS-Optimized</h5>
            <p className="text-gray-600 text-sm">Ensures your resume passes through applicant tracking systems</p>
          </div>
          <div>
            <h5 className="font-medium text-gray-900 mb-2">Multiple Formats</h5>
            <p className="text-gray-600 text-sm">Export in PDF, Word, or share directly with employers</p>
          </div>
        </div>
      </div>
    </div>
  );

  const UploadStep = () => (
    <div className="max-w-2xl mx-auto text-center">
      <h2 className="text-3xl font-light text-gray-900 mb-8">Upload Your Resume</h2>
      
      <Card className="p-12 border-2 border-dashed border-gray-300 hover:border-blue-400 transition-colors">
        <FileText className="w-16 h-16 text-gray-400 mx-auto mb-6" />
        <h3 className="text-xl font-medium text-gray-900 mb-4">Drop your resume here</h3>
        <p className="text-gray-600 mb-6">Supports PDF, DOC, DOCX files up to 10MB</p>
        
        <input
          ref={fileInputRef}
          type="file"
          accept=".pdf,.doc,.docx"
          className="hidden"
        />
        
        <Button 
          onClick={() => fileInputRef.current?.click()}
          className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg"
        >
          <Upload className="w-5 h-5 mr-2" />
          Choose File
        </Button>
      </Card>

      <div className="mt-8">
        <Button variant="outline" onClick={() => setCurrentStep('welcome')} className="mr-4">
          Back
        </Button>
        <Button onClick={() => setCurrentStep('choose-template')}>
          Skip Upload
        </Button>
      </div>
    </div>
  );

  const ChooseTemplateStep = () => (
    <div className="max-w-6xl mx-auto">
      <div className="text-center mb-12">
        <h2 className="text-3xl font-light text-gray-900 mb-4">Choose Your Template</h2>
        <p className="text-xl text-gray-600">Select a design that matches your industry and style</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {resumeTemplates.map((template) => (
          <Card 
            key={template.id} 
            className={`p-6 cursor-pointer transition-all duration-200 border-2 ${
              selectedTemplate === template.id 
                ? `border-${template.color}-500 ${getTemplateColor(template.color)}` 
                : 'border-gray-200 hover:border-gray-300'
            }`}
            onClick={() => setSelectedTemplate(template.id)}
          >
            <div className="aspect-[3/4] bg-white rounded-lg border mb-4 flex items-center justify-center">
              <img src={template.preview} alt={template.name} className="w-full h-full object-cover rounded" />
            </div>
            <h3 className="font-medium text-gray-900 mb-2">{template.name}</h3>
            <p className="text-sm text-gray-600">{template.description}</p>
            {selectedTemplate === template.id && (
              <Badge className="mt-3 bg-blue-100 text-blue-800">Selected</Badge>
            )}
          </Card>
        ))}
      </div>

      <div className="text-center">
        <Button variant="outline" onClick={() => setCurrentStep('welcome')} className="mr-4">
          Back
        </Button>
        <Button 
          onClick={() => setCurrentStep('build')}
          disabled={!selectedTemplate}
          className="bg-blue-600 hover:bg-blue-700 text-white"
        >
          Continue with Template
        </Button>
      </div>
    </div>
  );

  const BuildStep = () => (
    <div className="max-w-4xl mx-auto">
      <div className="text-center mb-12">
        <h2 className="text-3xl font-light text-gray-900 mb-4">Let's Build Your Resume</h2>
        <p className="text-xl text-gray-600">We'll guide you through each section step by step</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="space-y-6">
          <Card className="p-6 border-0 shadow-sm">
            <h3 className="text-xl font-medium text-gray-900 mb-6">Personal Information</h3>
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="firstName">First Name</Label>
                  <Input id="firstName" placeholder="John" />
                </div>
                <div>
                  <Label htmlFor="lastName">Last Name</Label>
                  <Input id="lastName" placeholder="Doe" />
                </div>
              </div>
              <div>
                <Label htmlFor="email">Email</Label>
                <Input id="email" type="email" placeholder="john.doe@email.com" />
              </div>
              <div>
                <Label htmlFor="phone">Phone</Label>
                <Input id="phone" placeholder="+1 (555) 123-4567" />
              </div>
            </div>
          </Card>

          <Card className="p-6 border-0 shadow-sm">
            <h3 className="text-xl font-medium text-gray-900 mb-6">Professional Summary</h3>
            <div className="space-y-4">
              <textarea 
                className="w-full p-3 border border-gray-300 rounded-lg resize-none h-32"
                placeholder="Write a compelling summary of your professional experience and goals..."
              />
              <Button variant="outline" className="text-blue-600 border-blue-200">
                <Sparkles className="w-4 h-4 mr-2" />
                Generate with AI
              </Button>
            </div>
          </Card>
        </div>

        <div className="lg:sticky lg:top-6">
          <Card className="p-6 border-0 shadow-sm">
            <h3 className="text-xl font-medium text-gray-900 mb-4">Live Preview</h3>
            <div className="aspect-[3/4] bg-gray-100 rounded-lg border-2 border-dashed border-gray-300 flex items-center justify-center">
              <div className="text-center">
                <Eye className="w-12 h-12 text-gray-400 mx-auto mb-2" />
                <p className="text-gray-500">Your resume preview will appear here</p>
              </div>
            </div>
          </Card>
        </div>
      </div>

      <div className="text-center mt-8">
        <Button variant="outline" onClick={() => setCurrentStep('choose-template')} className="mr-4">
          Back
        </Button>
        <Button 
          onClick={() => setCurrentStep('edit')}
          className="bg-blue-600 hover:bg-blue-700 text-white"
        >
          Continue to Editor
        </Button>
      </div>
    </div>
  );

  const renderCurrentStep = () => {
    switch (currentStep) {
      case 'welcome': return <WelcomeStep />;
      case 'upload': return <UploadStep />;
      case 'choose-template': return <ChooseTemplateStep />;
      case 'build': return <BuildStep />;
      default: return <WelcomeStep />;
    }
  };

  return (
    <div className="min-h-screen bg-white">
      <Navigation />
      
      <main className="pt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          {renderCurrentStep()}
        </div>
      </main>
    </div>
  );
};

export default ResumeBuilder;
