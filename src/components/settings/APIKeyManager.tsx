
import React, { useState, useEffect } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { useToast } from '@/hooks/use-toast';
import { Eye, EyeOff, Key, CheckCircle, AlertCircle, Shield } from 'lucide-react';
import { secureStorage } from '@/utils/secureStorage';
import { validateInput, sanitizeInput } from '@/lib/security-validation';

interface APIKey {
  name: string;
  displayName: string;
  description: string;
  placeholder: string;
}

const apiKeys: APIKey[] = [
  {
    name: 'openai',
    displayName: 'OpenAI',
    description: 'For GPT models and ChatGPT functionality',
    placeholder: 'sk-...'
  },
  {
    name: 'anthropic',
    displayName: 'Anthropic',
    description: 'For Claude models and advanced reasoning',
    placeholder: 'sk-ant-...'
  },
  {
    name: 'gemini',
    displayName: 'Google Gemini',
    description: 'For Gemini Pro and multimodal capabilities',
    placeholder: 'AIza...'
  },
  {
    name: 'perplexity',
    displayName: 'Perplexity',
    description: 'For real-time search and research capabilities',
    placeholder: 'pplx-...'
  },
  {
    name: 'llama',
    displayName: 'Meta Llama',
    description: 'For Llama models via Together AI or similar',
    placeholder: 'llama-...'
  },
  {
    name: 'deepseek',
    displayName: 'DeepSeek',
    description: 'For DeepSeek models and coding assistance',
    placeholder: 'sk-...'
  }
];

export function APIKeyManager() {
  const [keys, setKeys] = useState<Record<string, string>>({});
  const [showKeys, setShowKeys] = useState<Record<string, boolean>>({});
  const [loading, setLoading] = useState(true);
  const { toast } = useToast();

  useEffect(() => {
    // Load saved API keys from secure storage
    const loadKeys = async () => {
      const loadedKeys: Record<string, string> = {};
      for (const apiKey of apiKeys) {
        const savedKey = await secureStorage.getSecureItem(`api_key_${apiKey.name}`);
        if (savedKey) {
          loadedKeys[apiKey.name] = savedKey;
        }
      }
      setKeys(loadedKeys);
      setLoading(false);
    };
    
    loadKeys();
  }, []);

  const handleKeyChange = (keyName: string, value: string) => {
    // Validate and sanitize input
    const sanitizedValue = sanitizeInput(value);
    setKeys(prev => ({ ...prev, [keyName]: sanitizedValue }));
  };

  const handleSave = async () => {
    try {
      setLoading(true);
      
      // Validate all keys before saving
      for (const [keyName, keyValue] of Object.entries(keys)) {
        if (keyValue && !validateInput(keyValue, 'text')) {
          toast({
            title: "Invalid API Key",
            description: `The ${keyName} API key contains invalid characters.`,
            variant: "destructive"
          });
          setLoading(false);
          return;
        }
      }

      // Save keys securely
      for (const [keyName, keyValue] of Object.entries(keys)) {
        if (keyValue) {
          await secureStorage.setSecureItem(`api_key_${keyName}`, keyValue);
        } else {
          secureStorage.removeSecureItem(`api_key_${keyName}`);
        }
      }

      toast({
        title: "API Keys Saved",
        description: "Your API keys have been securely encrypted and stored.",
      });
    } catch (error) {
      toast({
        title: "Save Failed",
        description: "Failed to save API keys. Please try again.",
        variant: "destructive"
      });
    } finally {
      setLoading(false);
    }
  };

  const toggleShowKey = (keyName: string) => {
    setShowKeys(prev => ({ ...prev, [keyName]: !prev[keyName] }));
  };

  const getKeyStatus = (keyName: string) => {
    const key = keys[keyName];
    return key && key.length > 10;
  };

  if (loading) {
    return (
      <Card className="p-6">
        <div className="flex items-center justify-center py-8">
          <div className="w-8 h-8 border-2 border-gray-300 border-t-blue-600 rounded-full animate-spin" />
        </div>
      </Card>
    );
  }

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
              <p className="font-medium mb-1">Optional Configuration</p>
              <p>All API keys are optional. If you don't provide any keys, you can still use our platform with limited AI features when our credits are available. Adding your own keys ensures uninterrupted access to AI functionality.</p>
            </div>
          </div>
        </div>

        <div className="bg-green-50 border border-green-200 rounded-lg p-4">
          <div className="flex items-start space-x-3">
            <Shield className="w-5 h-5 text-green-600 mt-0.5" />
            <div className="text-sm text-green-800">
              <p className="font-medium mb-1">Enhanced Security</p>
              <p>Your API keys are now encrypted using AES-256 encryption and stored securely in your browser. Keys are validated and sanitized before storage.</p>
            </div>
          </div>
        </div>

        <div className="space-y-4">
          {apiKeys.map((apiKey) => (
            <div key={apiKey.name} className="border border-gray-200 rounded-lg p-4">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center space-x-3">
                  <h4 className="font-medium text-gray-900">{apiKey.displayName}</h4>
                  <Badge variant="secondary" className="text-xs">Optional</Badge>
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
          <Button 
            onClick={handleSave} 
            disabled={loading}
            className="bg-blue-600 hover:bg-blue-700"
          >
            {loading ? 'Saving...' : 'Save API Keys'}
          </Button>
        </div>
      </div>
    </Card>
  );
}
