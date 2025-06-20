
import React, { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { 
  Mail, 
  Image, 
  Video, 
  Sparkles, 
  Upload, 
  Palette,
  Eye,
  Send,
  Save,
  Bot,
  Wand2
} from 'lucide-react';

interface AdvancedEmailCampaignCreatorProps {
  onBack: () => void;
}

const AdvancedEmailCampaignCreator: React.FC<AdvancedEmailCampaignCreatorProps> = ({ onBack }) => {
  const [campaign, setCampaign] = useState({
    name: '',
    subject: '',
    content: '',
    template: 'modern',
    images: [] as string[],
    videos: [] as string[],
    mailingList: '',
    scheduleDate: '',
    scheduleTime: ''
  });

  const [showAIAssistant, setShowAIAssistant] = useState(false);
  const [aiPrompt, setAiPrompt] = useState('');
  const [draggedItem, setDraggedItem] = useState<string | null>(null);

  const templates = [
    { id: 'modern', name: 'Modern', preview: '/api/placeholder/200/150' },
    { id: 'classic', name: 'Classic', preview: '/api/placeholder/200/150' },
    { id: 'newsletter', name: 'Newsletter', preview: '/api/placeholder/200/150' },
    { id: 'promotional', name: 'Promotional', preview: '/api/placeholder/200/150' }
  ];

  const designElements = [
    { type: 'text', label: 'Text Block', icon: '📝' },
    { type: 'image', label: 'Image', icon: '🖼️' },
    { type: 'video', label: 'Video', icon: '🎥' },
    { type: 'button', label: 'Button', icon: '🔘' },
    { type: 'divider', label: 'Divider', icon: '➖' }
  ];

  const handleFileUpload = (type: 'image' | 'video', event: React.ChangeEvent<HTMLInputElement>) => {
    const files = event.target.files;
    if (files) {
      const fileURLs = Array.from(files).map(file => URL.createObjectURL(file));
      if (type === 'image') {
        setCampaign(prev => ({ ...prev, images: [...prev.images, ...fileURLs] }));
      } else {
        setCampaign(prev => ({ ...prev, videos: [...prev.videos, ...fileURLs] }));
      }
    }
  };

  const generateWithAI = async () => {
    // Simulate AI content generation
    const generatedContent = `
      <h2>Welcome to our exciting new campaign!</h2>
      <p>We're thrilled to share some amazing updates with you...</p>
      <div style="text-align: center; margin: 20px 0;">
        <a href="#" style="background: #007bff; color: white; padding: 12px 24px; text-decoration: none; border-radius: 5px;">
          Learn More
        </a>
      </div>
    `;
    setCampaign(prev => ({ ...prev, content: generatedContent }));
  };

  const onDragStart = (e: React.DragEvent, elementType: string) => {
    setDraggedItem(elementType);
  };

  const onDrop = (e: React.DragEvent) => {
    e.preventDefault();
    if (draggedItem) {
      // Add the dropped element to the email content
      const newElement = `<div class="email-element ${draggedItem}">[${draggedItem.toUpperCase()} ELEMENT]</div>`;
      setCampaign(prev => ({ ...prev, content: prev.content + newElement }));
      setDraggedItem(null);
    }
  };

  const onDragOver = (e: React.DragEvent) => {
    e.preventDefault();
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold">Advanced Email Campaign Creator</h2>
        <div className="space-x-2">
          <Button variant="outline" onClick={onBack}>Back</Button>
          <Button variant="outline" onClick={() => setShowAIAssistant(!showAIAssistant)}>
            <Bot className="w-4 h-4 mr-2" />
            AI Assistant
          </Button>
          <Button variant="outline">
            <Eye className="w-4 h-4 mr-2" />
            Preview
          </Button>
          <Button variant="outline">
            <Save className="w-4 h-4 mr-2" />
            Save Draft
          </Button>
          <Button>
            <Send className="w-4 h-4 mr-2" />
            Send Campaign
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-12 gap-6">
        {/* Design Elements Sidebar */}
        <div className="col-span-2">
          <Card className="p-4">
            <h3 className="font-semibold mb-4">Design Elements</h3>
            <div className="space-y-2">
              {designElements.map((element) => (
                <div
                  key={element.type}
                  draggable
                  onDragStart={(e) => onDragStart(e, element.type)}
                  className="p-3 border rounded cursor-move hover:bg-gray-50 transition-colors"
                >
                  <div className="text-center">
                    <div className="text-2xl mb-1">{element.icon}</div>
                    <div className="text-xs">{element.label}</div>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-6">
              <h4 className="font-medium mb-2">Media Upload</h4>
              <div className="space-y-2">
                <label className="flex items-center justify-center p-2 border border-dashed rounded cursor-pointer hover:bg-gray-50">
                  <Image className="w-4 h-4 mr-2" />
                  <span className="text-sm">Upload Image</span>
                  <input
                    type="file"
                    accept="image/*"
                    multiple
                    className="hidden"
                    onChange={(e) => handleFileUpload('image', e)}
                  />
                </label>
                <label className="flex items-center justify-center p-2 border border-dashed rounded cursor-pointer hover:bg-gray-50">
                  <Video className="w-4 h-4 mr-2" />
                  <span className="text-sm">Upload Video</span>
                  <input
                    type="file"
                    accept="video/*"
                    multiple
                    className="hidden"
                    onChange={(e) => handleFileUpload('video', e)}
                  />
                </label>
              </div>
            </div>
          </Card>
        </div>

        {/* Main Editor */}
        <div className="col-span-7">
          <Card className="p-6">
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-2">Campaign Name</label>
                <Input
                  value={campaign.name}
                  onChange={(e) => setCampaign(prev => ({ ...prev, name: e.target.value }))}
                  placeholder="Enter campaign name..."
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Subject Line</label>
                <div className="flex gap-2">
                  <Input
                    value={campaign.subject}
                    onChange={(e) => setCampaign(prev => ({ ...prev, subject: e.target.value }))}
                    placeholder="Enter email subject..."
                    className="flex-1"
                  />
                  <Button variant="outline" size="sm" onClick={generateWithAI}>
                    <Wand2 className="w-4 h-4" />
                  </Button>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Email Content</label>
                <div
                  className="min-h-[400px] border rounded-lg p-4 bg-white"
                  onDrop={onDrop}
                  onDragOver={onDragOver}
                >
                  <div dangerouslySetInnerHTML={{ __html: campaign.content || '<p>Drag elements here or start typing...</p>' }} />
                </div>
              </div>

              <div className="flex gap-2">
                <Button variant="outline" onClick={generateWithAI}>
                  <Sparkles className="w-4 h-4 mr-2" />
                  Generate with AI
                </Button>
                <Button variant="outline">
                  <Palette className="w-4 h-4 mr-2" />
                  Design Tools
                </Button>
              </div>
            </div>
          </Card>
        </div>

        {/* Templates & Settings */}
        <div className="col-span-3">
          <div className="space-y-4">
            <Card className="p-4">
              <h3 className="font-semibold mb-4">Templates</h3>
              <div className="grid grid-cols-2 gap-2">
                {templates.map((template) => (
                  <div
                    key={template.id}
                    onClick={() => setCampaign(prev => ({ ...prev, template: template.id }))}
                    className={`p-2 border rounded cursor-pointer ${
                      campaign.template === template.id ? 'border-blue-500 bg-blue-50' : 'border-gray-200'
                    }`}
                  >
                    <div className="aspect-video bg-gray-100 rounded mb-2"></div>
                    <div className="text-xs text-center">{template.name}</div>
                  </div>
                ))}
              </div>
            </Card>

            <Card className="p-4">
              <h3 className="font-semibold mb-4">Campaign Settings</h3>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium mb-2">Mailing List</label>
                  <select className="w-full p-2 border rounded">
                    <option>Newsletter Subscribers</option>
                    <option>Career Updates</option>
                    <option>Course Announcements</option>
                  </select>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="block text-sm font-medium mb-1">Date</label>
                    <Input type="date" className="text-sm" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-1">Time</label>
                    <Input type="time" className="text-sm" />
                  </div>
                </div>
              </div>
            </Card>

            {campaign.images.length > 0 && (
              <Card className="p-4">
                <h3 className="font-semibold mb-4">Uploaded Images</h3>
                <div className="grid grid-cols-2 gap-2">
                  {campaign.images.map((image, index) => (
                    <div key={index} className="aspect-square bg-gray-100 rounded overflow-hidden">
                      <img src={image} alt={`Upload ${index}`} className="w-full h-full object-cover" />
                    </div>
                  ))}
                </div>
              </Card>
            )}
          </div>
        </div>
      </div>

      {/* AI Assistant Panel */}
      {showAIAssistant && (
        <Card className="p-6 bg-gradient-to-r from-purple-50 to-blue-50">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold flex items-center">
              <Bot className="w-5 h-5 mr-2 text-purple-600" />
              AI Marketing Assistant
            </h3>
            <Button variant="ghost" size="sm" onClick={() => setShowAIAssistant(false)}>✕</Button>
          </div>
          <div className="space-y-4">
            <div className="flex gap-2">
              <Input
                value={aiPrompt}
                onChange={(e) => setAiPrompt(e.target.value)}
                placeholder="Ask AI to help with content, research, or suggestions..."
                className="flex-1"
              />
              <Button>
                <Sparkles className="w-4 h-4 mr-2" />
                Ask AI
              </Button>
            </div>
            <div className="flex gap-2 flex-wrap">
              <Badge variant="outline" className="cursor-pointer">Generate subject lines</Badge>
              <Badge variant="outline" className="cursor-pointer">Create call-to-action</Badge>
              <Badge variant="outline" className="cursor-pointer">Research industry trends</Badge>
              <Badge variant="outline" className="cursor-pointer">Optimize for mobile</Badge>
            </div>
          </div>
        </Card>
      )}
    </div>
  );
};

export default AdvancedEmailCampaignCreator;
