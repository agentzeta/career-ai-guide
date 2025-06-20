
import React, { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Switch } from '@/components/ui/switch';
import BreadcrumbNav from '@/components/common/BreadcrumbNav';
import CallToAction from '@/components/common/CallToAction';
import { 
  User, 
  Key, 
  Bell, 
  Shield, 
  Palette, 
  Globe,
  Eye,
  EyeOff,
  Save,
  RefreshCw
} from 'lucide-react';

const Settings = () => {
  const [showApiKeys, setShowApiKeys] = useState({
    openai: false,
    elevenlabs: false,
    anthropic: false,
    youtube: false,
    codecademy: false,
    googleAnalytics: false
  });

  const [apiKeys, setApiKeys] = useState({
    openai: '',
    elevenlabs: '',
    anthropic: '',
    youtube: '',
    codecademy: '',
    googleAnalytics: ''
  });

  const breadcrumbItems = [
    { label: 'Home', path: '/dashboard' },
    { label: 'Settings', current: true }
  ];

  const toggleApiKeyVisibility = (keyName: string) => {
    setShowApiKeys(prev => ({
      ...prev,
      [keyName]: !prev[keyName as keyof typeof prev]
    }));
  };

  const handleApiKeyChange = (keyName: string, value: string) => {
    setApiKeys(prev => ({
      ...prev,
      [keyName]: value
    }));
  };

  const saveApiKeys = () => {
    console.log('Saving API keys to Supabase secrets...');
    // TODO: Save API keys to Supabase secrets
  };

  const apiKeyList = [
    {
      key: 'openai',
      name: 'OpenAI API Key',
      description: 'Required for AI-powered features like resume analysis and chat assistance',
      placeholder: 'sk-...',
      link: 'https://platform.openai.com/api-keys'
    },
    {
      key: 'elevenlabs',
      name: 'ElevenLabs API Key',
      description: 'Enable voice features in help & support and interview practice',
      placeholder: 'el_...',
      link: 'https://elevenlabs.io/app/speech-synthesis'
    },
    {
      key: 'anthropic',
      name: 'Anthropic API Key',
      description: 'Alternative AI provider for Claude-powered features',
      placeholder: 'sk-ant-...',
      link: 'https://console.anthropic.com/'
    },
    {
      key: 'youtube',
      name: 'YouTube Data API Key',
      description: 'Access YouTube content for learning resources integration',
      placeholder: 'AIza...',
      link: 'https://console.developers.google.com/apis/credentials'
    },
    {
      key: 'codecademy',
      name: 'Codecademy API Key',
      description: 'Integrate coding courses and track progress',
      placeholder: 'cc_...',
      link: 'https://www.codecademy.com/api'
    },
    {
      key: 'googleAnalytics',
      name: 'Google Analytics API Key',
      description: 'Track platform usage and provide analytics features',
      placeholder: 'G-...',
      link: 'https://analytics.google.com/analytics/web/'
    }
  ];

  return (
    <div className="space-y-6">
      <BreadcrumbNav items={breadcrumbItems} showBackButton={false} />
      
      <div className="text-center py-8">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">Settings</h1>
        <p className="text-xl text-gray-600 max-w-2xl mx-auto">
          Manage your account, preferences, and API integrations
        </p>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          {/* Profile Settings */}
          <Card className="p-6">
            <div className="flex items-center mb-6">
              <User className="w-5 h-5 text-blue-600 mr-2" />
              <h2 className="text-xl font-semibold">Profile Settings</h2>
            </div>
            
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="firstName">First Name</Label>
                <Input id="firstName" placeholder="John" />
              </div>
              <div>
                <Label htmlFor="lastName">Last Name</Label>
                <Input id="lastName" placeholder="Doe" />
              </div>
              <div>
                <Label htmlFor="email">Email</Label>
                <Input id="email" type="email" placeholder="john@example.com" />
              </div>
              <div>
                <Label htmlFor="phone">Phone</Label>
                <Input id="phone" placeholder="+1 (555) 123-4567" />
              </div>
            </div>
            
            <div className="mt-4">
              <Label htmlFor="bio">Bio</Label>
              <Textarea id="bio" placeholder="Tell us about yourself..." />
            </div>
          </Card>

          {/* API Keys Management */}
          <Card className="p-6">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center">
                <Key className="w-5 h-5 text-green-600 mr-2" />
                <h2 className="text-xl font-semibold">API Keys & Integrations</h2>
              </div>
              <Button onClick={saveApiKeys}>
                <Save className="w-4 h-4 mr-2" />
                Save All Keys
              </Button>
            </div>
            
            <div className="space-y-6">
              {apiKeyList.map((api) => (
                <div key={api.key} className="p-4 border rounded-lg">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="font-medium">{api.name}</h3>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => window.open(api.link, '_blank')}
                    >
                      Get Key
                    </Button>
                  </div>
                  <p className="text-sm text-gray-600 mb-3">{api.description}</p>
                  <div className="relative">
                    <Input
                      type={showApiKeys[api.key as keyof typeof showApiKeys] ? 'text' : 'password'}
                      placeholder={api.placeholder}
                      value={apiKeys[api.key as keyof typeof apiKeys]}
                      onChange={(e) => handleApiKeyChange(api.key, e.target.value)}
                      className="pr-10"
                    />
                    <Button
                      variant="ghost"
                      size="sm"
                      className="absolute right-0 top-0 h-full px-3"
                      onClick={() => toggleApiKeyVisibility(api.key)}
                    >
                      {showApiKeys[api.key as keyof typeof showApiKeys] ? 
                        <EyeOff className="w-4 h-4" /> : 
                        <Eye className="w-4 h-4" />
                      }
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </Card>

          {/* Notification Settings */}
          <Card className="p-6">
            <div className="flex items-center mb-6">
              <Bell className="w-5 h-5 text-yellow-600 mr-2" />
              <h2 className="text-xl font-semibold">Notification Preferences</h2>
            </div>
            
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-medium">Email Notifications</h3>
                  <p className="text-sm text-gray-600">Receive updates via email</p>
                </div>
                <Switch />
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-medium">Job Alerts</h3>
                  <p className="text-sm text-gray-600">Get notified about new job opportunities</p>
                </div>
                <Switch />
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-medium">Learning Reminders</h3>
                  <p className="text-sm text-gray-600">Daily reminders to continue learning</p>
                </div>
                <Switch />
              </div>
            </div>
          </Card>
        </div>

        {/* Quick Actions */}
        <div className="space-y-6">
          <Card className="p-6">
            <h3 className="text-lg font-semibold mb-4">Quick Actions</h3>
            <div className="space-y-3">
              <Button variant="outline" className="w-full justify-start">
                <RefreshCw className="w-4 h-4 mr-2" />
                Reset Password
              </Button>
              <Button variant="outline" className="w-full justify-start">
                <Shield className="w-4 h-4 mr-2" />
                Two-Factor Auth
              </Button>
              <Button variant="outline" className="w-full justify-start">
                <Globe className="w-4 h-4 mr-2" />
                Export Data
              </Button>
              <Button variant="outline" className="w-full justify-start text-red-600 hover:text-red-700">
                Delete Account
              </Button>
            </div>
          </Card>

          <Card className="p-6">
            <h3 className="text-lg font-semibold mb-4">API Status</h3>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span>OpenAI</span>
                <span className="text-green-600">Connected</span>
              </div>
              <div className="flex justify-between">
                <span>ElevenLabs</span>
                <span className="text-gray-500">Not Connected</span>
              </div>
              <div className="flex justify-between">
                <span>Google Analytics</span>
                <span className="text-gray-500">Not Connected</span>
              </div>
            </div>
          </Card>
        </div>
      </div>

      <CallToAction
        title="Need Help with Setup?"
        description="Our support team can help you configure API keys and optimize your platform experience."
        primaryAction={{
          label: "Contact Support",
          onClick: () => window.location.href = '/help-support'
        }}
        secondaryAction={{
          label: "View Documentation",
          onClick: () => console.log('View docs')
        }}
      />
    </div>
  );
};

export default Settings;
