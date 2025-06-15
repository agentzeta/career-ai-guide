
import React, { useState, useEffect } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { useToast } from '@/hooks/use-toast';
import { Eye, EyeOff, Key, CheckCircle, AlertCircle, Shield } from 'lucide-react';
import { encryptedAPIKeyStorage } from '@/utils/encryptedStorage';
import { useSecurityEnhanced } from '@/hooks/useSecurityEnhanced';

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
  const [saving, setSaving] = useState(false);
  const { toast } = useToast();
  const { validateInput, checkRateLimit } = useSecurityEnhanced();

  useEffect(() => {
    loadKeys();
  }, []);

  const loadKeys = async () => {
    try {
      const loadedKeys = await encryptedAPIKeyStorage.getAllAPIKeys();
      setKeys(loadedKeys);
    } catch (error) {
      toast({
        title: "Load Failed",
        description: "Failed to load API keys from secure storage.",
        variant: "destructive"
      });
    } finally {
      setLoading(false);
    }
  };

  const handleKeyChange = (keyName: string, value: string) => {
    // Validate input with enhanced security
    const validation = validateInput(value, 'text');
    if (validation.isValid) {
      setKeys(prev => ({ ...prev, [keyName]: validation.sanitized }));
    }
  };

  const handleSave = async () => {
    if (!checkRateLimit('api_key_save')) {
      return;
    }

    try {
      setSaving(true);
      
      // Save keys using encrypted storage
      const savePromises = Object.entries(keys).map(async ([keyName, keyValue]) => {
        if (keyValue) {
          await encryptedAPIKeyStorage.setAPIKey(keyName, keyValue);
        } else {
          await encryptedAPIKeyStorage.removeAPIKey(keyName);
        }
      });

      await Promise.all(savePromises);

      toast({
        title: "API Keys Saved",
        description: "Your API keys have been securely encrypted and stored with enhanced protection.",
      });
    } catch (error) {
      toast({
        title: "Save Failed",
        description: "Failed to save API keys. Please try again.",
        variant: "destructive"
      });
    } finally {
      setSaving(false);
    }
  };

  const toggleShowKey = (keyName: string) => {
    setShowKeys(prev => ({ ...prev, [keyName]: !prev[keyName] }));
  };

  const getKeyStatus = async (keyName: string) => {
    return await encryptedAPIKeyStorage.hasValidAPIKey(keyName);
  };

  const [keyStatuses, setKeyStatuses] = useState<Record<string, boolean>>({});

  useEffect(() => {
    const checkStatuses = async () => {
      const statuses: Record<string, boolean> = {};
      for (const apiKey of apiKeys) {
        statuses[apiKey.name] = await getKeyStatus(apiKey.name);
      }
      setKeyStatuses(statuses);
    };
    
    if (!loading) {
      checkStatuses();
    }
  }, [keys, loading]);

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
            <h3 className="text-xl font-semibold text-gray-900">Enhanced API Key Management</h3>
            <p className="text-sm text-gray-600">Securely manage your AI provider API keys with military-grade encryption</p>
          </div>
        </div>

        <div className="bg-green-50 border border-green-200 rounded-lg p-4">
          <div className="flex items-start space-x-3">
            <Shield className="w-5 h-5 text-green-600 mt-0.5" />
            <div className="text-sm text-green-800">
              <p className="font-medium mb-1">Enhanced Security Features</p>
              <ul className="list-disc list-inside space-y-1">
                <li>AES-256 encryption with secure key derivation</li>
                <li>Input validation and sanitization</li>
                <li>Rate limiting protection</li>
                <li>XSS and injection attack prevention</li>
                <li>Secure in-memory caching with expiration</li>
              </ul>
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
                  {keyStatuses[apiKey.name] && (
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
            disabled={saving}
            className="bg-blue-600 hover:bg-blue-700"
          >
            {saving ? 'Saving...' : 'Save API Keys'}
          </Button>
        </div>
      </div>
    </Card>
  );
}
