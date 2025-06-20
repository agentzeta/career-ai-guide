import React, { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  Mail, 
  Sparkles, 
  Download, 
  Copy, 
  Edit3, 
  Save,
  RefreshCw,
  Building2,
  User,
  Target,
  FileText,
  Printer
} from 'lucide-react';

interface CoverLetterData {
  jobTitle: string;
  companyName: string;
  hiringManager: string;
  personalInfo: {
    name: string;
    email: string;
    phone: string;
  };
  content: {
    opening: string;
    body: string;
    closing: string;
  };
  tone: 'professional' | 'enthusiastic' | 'creative' | 'technical';
}

const CoverLetterBuilder: React.FC = () => {
  const [step, setStep] = useState<'setup' | 'generate' | 'edit'>('setup');
  const [coverLetterData, setCoverLetterData] = useState<CoverLetterData>({
    jobTitle: '',
    companyName: '',
    hiringManager: '',
    personalInfo: {
      name: '',
      email: '',
      phone: ''
    },
    content: {
      opening: '',
      body: '',
      closing: ''
    },
    tone: 'professional'
  });
  const [isGenerating, setIsGenerating] = useState(false);
  const [isExporting, setIsExporting] = useState(false);

  const handleGenerate = async () => {
    setIsGenerating(true);
    // Simulate AI generation
    setTimeout(() => {
      setCoverLetterData(prev => ({
        ...prev,
        content: {
          opening: `Dear ${prev.hiringManager || 'Hiring Manager'},\n\nI am writing to express my strong interest in the ${prev.jobTitle} position at ${prev.companyName}. With my background in technology and passion for innovation, I am excited about the opportunity to contribute to your team's success.`,
          body: `Throughout my career, I have developed expertise in areas directly relevant to this role. My experience includes leading cross-functional teams, implementing scalable solutions, and driving results in fast-paced environments. What particularly draws me to ${prev.companyName} is your commitment to innovation and excellence in the industry.\n\nI am particularly excited about the opportunity to bring my skills in problem-solving and strategic thinking to help ${prev.companyName} achieve its goals. My track record of delivering successful projects and collaborating effectively with diverse teams positions me well to make a meaningful impact in this role.`,
          closing: `I would welcome the opportunity to discuss how my background and enthusiasm can contribute to ${prev.companyName}'s continued success. Thank you for considering my application. I look forward to hearing from you.\n\nSincerely,\n${prev.personalInfo.name}`
        }
      }));
      setStep('edit');
      setIsGenerating(false);
    }, 2000);
  };

  const handleSave = () => {
    console.log('Saving cover letter...', coverLetterData);
    // TODO: Implement save functionality
  };

  const handleDownload = async () => {
    setIsExporting(true);
    try {
      // Simulate PDF generation
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // Create downloadable file
      const content = `
        ${coverLetterData.content.opening}
        
        ${coverLetterData.content.body}
        
        ${coverLetterData.content.closing}
      `;
      
      const element = document.createElement('a');
      const file = new Blob([content], { type: 'text/plain' });
      element.href = URL.createObjectURL(file);
      element.download = `cover_letter_${Date.now()}.txt`;
      document.body.appendChild(element);
      element.click();
      document.body.removeChild(element);
    } catch (error) {
      console.error('Download failed:', error);
    } finally {
      setIsExporting(false);
    }
  };

  if (step === 'setup') {
    return (
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-8">
          <div className="flex items-center justify-center mb-4">
            <Mail className="w-12 h-12 text-blue-600 mr-3" />
            <h2 className="text-3xl font-light text-gray-900">Create Cover Letter</h2>
          </div>
          <p className="text-lg text-gray-600">Let AI craft a compelling cover letter tailored to your target role</p>
        </div>

        <Card className="p-8">
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Job Title</label>
                <input
                  type="text"
                  className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="e.g., Senior Software Engineer"
                  value={coverLetterData.jobTitle}
                  onChange={(e) => setCoverLetterData(prev => ({ ...prev, jobTitle: e.target.value }))}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Company Name</label>
                <input
                  type="text"
                  className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="e.g., TechCorp Inc."
                  value={coverLetterData.companyName}
                  onChange={(e) => setCoverLetterData(prev => ({ ...prev, companyName: e.target.value }))}
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Hiring Manager (Optional)</label>
              <input
                type="text"
                className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="e.g., Jane Smith"
                value={coverLetterData.hiringManager}
                onChange={(e) => setCoverLetterData(prev => ({ ...prev, hiringManager: e.target.value }))}
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Writing Tone</label>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                {(['professional', 'enthusiastic', 'creative', 'technical'] as const).map((tone) => (
                  <Button
                    key={tone}
                    variant={coverLetterData.tone === tone ? 'default' : 'outline'}
                    onClick={() => setCoverLetterData(prev => ({ ...prev, tone }))}
                    className="capitalize"
                  >
                    {tone}
                  </Button>
                ))}
              </div>
            </div>

            <div className="pt-6 border-t border-gray-200">
              <Button
                onClick={handleGenerate}
                disabled={!coverLetterData.jobTitle || !coverLetterData.companyName || isGenerating}
                className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3"
              >
                {isGenerating ? (
                  <>
                    <RefreshCw className="w-4 h-4 mr-2 animate-spin" />
                    Generating Your Cover Letter...
                  </>
                ) : (
                  <>
                    <Sparkles className="w-4 h-4 mr-2" />
                    Generate AI Cover Letter
                  </>
                )}
              </Button>
            </div>
          </div>
        </Card>
      </div>
    );
  }

  if (step === 'edit') {
    return (
      <div className="max-w-6xl mx-auto">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-light text-gray-900">Edit Your Cover Letter</h2>
          <div className="flex gap-3">
            <Button variant="outline" onClick={() => setStep('setup')}>
              <Edit3 className="w-4 h-4 mr-2" />
              Edit Details
            </Button>
            <Button variant="outline" onClick={handleSave}>
              <Save className="w-4 h-4 mr-2" />
              Save
            </Button>
            <Button variant="outline" onClick={() => window.print()}>
              <Printer className="w-4 h-4 mr-2" />
              Print
            </Button>
            <Button variant="outline" onClick={handleDownload} disabled={isExporting} className="bg-blue-600 hover:bg-blue-700 text-white">
              <Download className="w-4 h-4 mr-2" />
              {isExporting ? 'Generating PDF...' : 'Download PDF'}
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Editor */}
          <div className="space-y-6">
            <Card className="p-6">
              <h3 className="font-medium text-gray-900 mb-4">Opening Paragraph</h3>
              <textarea
                className="w-full h-32 border border-gray-300 rounded-lg p-4 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                value={coverLetterData.content.opening}
                onChange={(e) => setCoverLetterData(prev => ({
                  ...prev,
                  content: { ...prev.content, opening: e.target.value }
                }))}
              />
            </Card>

            <Card className="p-6">
              <h3 className="font-medium text-gray-900 mb-4">Body Paragraphs</h3>
              <textarea
                className="w-full h-48 border border-gray-300 rounded-lg p-4 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                value={coverLetterData.content.body}
                onChange={(e) => setCoverLetterData(prev => ({
                  ...prev,
                  content: { ...prev.content, body: e.target.value }
                }))}
              />
            </Card>

            <Card className="p-6">
              <h3 className="font-medium text-gray-900 mb-4">Closing Paragraph</h3>
              <textarea
                className="w-full h-32 border border-gray-300 rounded-lg p-4 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                value={coverLetterData.content.closing}
                onChange={(e) => setCoverLetterData(prev => ({
                  ...prev,
                  content: { ...prev.content, closing: e.target.value }
                }))}
              />
            </Card>
          </div>

          {/* Preview */}
          <div>
            <Card className="p-8 bg-white shadow-lg">
              <div className="space-y-6 text-gray-800 leading-relaxed">
                <div className="text-right text-sm text-gray-600">
                  {new Date().toLocaleDateString()}
                </div>
                
                <div className="whitespace-pre-line">
                  {coverLetterData.content.opening}
                </div>
                
                <div className="whitespace-pre-line">
                  {coverLetterData.content.body}
                </div>
                
                <div className="whitespace-pre-line">
                  {coverLetterData.content.closing}
                </div>
              </div>
            </Card>
          </div>
        </div>
      </div>
    );
  }

  return null;
};

export default CoverLetterBuilder;
