
import React, { useState, useEffect } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { useToast } from '@/hooks/use-toast';
import { Eye, EyeOff, Key, CheckCircle, AlertCircle } from 'lucide-react';

interface APIKey {
  name: string;
  displayName: string;
  description: string;
  required: boolean;
  placeholder: string;
}

const apiKeys: APIKey[] = [
  {
    name: 'openai',
    displayName: 'OpenAI',
    description: 'For GPT models and ChatGPT functionality',
    required: true,
    placeholder: 'sk-...'
  },
  {
    name: 'anthropic',
    displayName: 'Anthropic',
    description: 'For Claude models and advanced reasoning',
    required: false,
    placeholder: 'sk-ant-...'
  },
  {
    name: 'gemini',
    displayName: 'Google Gemini',
    description: 'For Gemini Pro and multimodal capabilities',
    required: false,
    placeholder: 'AIza...'
  },
  {
    name: 'perplexity',
    displayName: 'Perplexity',
    description: 'For real-time search and research capabilities',
    required: false,
    placeholder: 'pplx-...'
  },
  {
    name: 'llama',
    displayName: 'Meta Llama',
    description: 'For Llama models via Together AI or similar',
    required: false,
    placeholder: 'llama-...'
  },
  {
    name: 'deepseek',
    displayName: 'DeepSeek',
    description: 'For DeepSeek models and coding assistance',
    required: false,
    placeholder: 'sk-...'
  }
];

export function APIKeyManager() {
  const [keys, setKeys] = useState<Record<string, string>>({});
  const [showKeys, setShowKeys] = useState<Record<string, boolean>>({});
  const { toast } = useToast();

  useEffect(() => {
    // Load saved API keys from localStorage
    const savedKeys = localStorage.getItem('user_api_keys');
    if (savedKeys) {
      setKeys(JSON.parse(savedKeys));
    }
  }, []);

  const handleKeyChange = (keyName: string, value: string) => {
    setKeys(prev => ({ ...prev, [keyName]: value }));
  };

  const handleSave = () => {
    localStorage.setItem('user_api_keys', JSON.stringify(keys));
    toast({
      title: "API Keys Saved",
      description: "Your API keys have been securely stored locally.",
    });
  };

  const toggleShowKey = (keyName: string) => {
    setShowKeys(prev => ({ ...prev, [keyName]: !prev[keyName] }));
  };

  const getKeyStatus = (keyName: string) => {
    const key = keys[keyName];
    return key && key.length > 10;
  };

  return (
    <Card className="p-6">
      <div className="space-y-6">
        <div className="flex items-center space-x-3">
          <Key className="w-6 h-6 text-blue-600" />
          <div>
            <h3 className="text-xl font-semibold text-gray-900">API Key Management</h3>
            <p className="text-sm text-gray-600">Manage your AI provider API keys for enhanced functionality</p>
          </div>
        </div>

        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
          <div className="flex items-start space-x-3">
            <AlertCircle className="w-5 h-5 text-blue-600 mt-0.5" />
            <div className="text-sm text-blue-800">
              <p className="font-medium mb-1">Security Notice</p>
              <p>API keys are stored locally in your browser and never sent to our servers. Required keys ensure uninterrupted service when our credits are exhausted.</p>
            </div>
          </div>
        </div>

        <div className="space-y-4">
          {apiKeys.map((apiKey) => (
            <div key={apiKey.name} className="border border-gray-200 rounded-lg p-4">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center space-x-3">
                  <h4 className="font-medium text-gray-900">{apiKey.displayName}</h4>
                  {apiKey.required && (
                    <Badge variant="destructive" className="text-xs">Required</Badge>
                  )}
                  {getKeyStatus(apiKey.name) && (
                    <CheckCircle className="w-4 h-4 text-green-600" />
                  )}
                </div>
              </div>
              
              <p className="text-sm text-gray-600 mb-3">{apiKey.description}</p>
              
              <div className="space-y-2">
                <Label htmlFor={apiKey.name} className="text-sm font-medium">
                  API Key
                </Label>
                <div className="relative">
                  <Input
                    id={apiKey.name}
                    type={showKeys[apiKey.name] ? 'text' : 'password'}
                    value={keys[apiKey.name] || ''}
                    onChange={(e) => handleKeyChange(apiKey.name, e.target.value)}
                    placeholder={apiKey.placeholder}
                    className="pr-10"
                  />
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    className="absolute right-1 top-1 h-8 w-8 p-0"
                    onClick={() => toggleShowKey(apiKey.name)}
                  >
                    {showKeys[apiKey.name] ? (
                      <EyeOff className="w-4 h-4" />
                    ) : (
                      <Eye className="w-4 h-4" />
                    )}
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="flex justify-end">
          <Button onClick={handleSave} className="bg-blue-600 hover:bg-blue-700">
            Save API Keys
          </Button>
        </div>
      </div>
    </Card>
  );
}
