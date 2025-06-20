
import React, { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Switch } from '@/components/ui/switch';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  User, 
  Shield, 
  Palette, 
  Bell, 
  Key, 
  Globe,
  Save,
  Eye,
  EyeOff
} from 'lucide-react';
import BreadcrumbNav from '@/components/common/BreadcrumbNav';
import CallToAction from '@/components/common/CallToAction';

const Settings = () => {
  const [showPasswords, setShowPasswords] = useState<{[key: string]: boolean}>({});
  const [apiKeys, setApiKeys] = useState({
    openai: '',
    anthropic: '',
    elevenlabs: '',
    resend: '',
    stripe: '',
    supabase_url: '',
    supabase_anon_key: '',
    gemini: '',
    deepseek: '',
    huggingface: '',
    openrouter: ''
  });

  const breadcrumbItems = [
    { label: 'Home', path: '/dashboard' },
    { label: 'Settings', current: true }
  ];

  const togglePasswordVisibility = (field: string) => {
    setShowPasswords(prev => ({ ...prev, [field]: !prev[field] }));
  };

  const handleApiKeyChange = (key: string, value: string) => {
    setApiKeys(prev => ({ ...prev, [key]: value }));
  };

  const saveApiKeys = () => {
    console.log('Saving API keys:', apiKeys);
    // Here you would save to your backend/Supabase secrets
  };

  const apiSections = [
    {
      title: "AI & Language Models",
      description: "Configure API keys for AI-powered features",
      keys: [
        { key: 'openai', label: 'OpenAI API Key', placeholder: 'sk-...', description: 'For resume analysis, chat features, and AI assistance' },
        { key: 'anthropic', label: 'Anthropic API Key', placeholder: 'sk-ant-...', description: 'For Claude AI features and content generation' },
        { key: 'gemini', label: 'Google Gemini API Key', placeholder: 'AI...', description: 'For Google AI features and analysis' },
        { key: 'deepseek', label: 'DeepSeek API Key', placeholder: 'sk-...', description: 'For advanced AI reasoning and code assistance' },
        { key: 'openrouter', label: 'OpenRouter API Key', placeholder: 'sk-or-...', description: 'For accessing multiple AI models through one API' },
        { key: 'huggingface', label: 'Hugging Face API Key', placeholder: 'hf_...', description: 'For accessing Hugging Face models and datasets' }
      ]
    },
    {
      title: "Communication & Media",
      description: "Configure APIs for voice, email, and media features",
      keys: [
        { key: 'elevenlabs', label: 'ElevenLabs API Key', placeholder: 'your-api-key', description: 'For voice features in help & support' },
        { key: 'resend', label: 'Resend API Key', placeholder: 're_...', description: 'For sending transactional emails and notifications' }
      ]
    },
    {
      title: "Payment & Infrastructure",
      description: "Configure payment processing and backend services",
      keys: [
        { key: 'stripe', label: 'Stripe Secret Key', placeholder: 'sk_...', description: 'For payment processing and subscriptions' },
        { key: 'supabase_url', label: 'Supabase URL', placeholder: 'https://...supabase.co', description: 'Your Supabase project URL' },
        { key: 'supabase_anon_key', label: 'Supabase Anon Key', placeholder: 'eyJ...', description: 'Your Supabase anonymous key' }
      ]
    }
  ];

  return (
    <div className="space-y-8">
      <BreadcrumbNav items={breadcrumbItems} showBackButton={false} />
      
      <div className="text-center space-y-4">
        <h1 className="text-4xl font-bold text-gray-900">Settings</h1>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
          Manage your account preferences, security settings, and API configurations
        </p>
      </div>

      <Tabs defaultValue="profile" className="w-full">
        <TabsList className="grid w-full grid-cols-5">
          <TabsTrigger value="profile">
            <User className="w-4 h-4 mr-2" />
            Profile
          </TabsTrigger>
          <TabsTrigger value="security">
            <Shield className="w-4 h-4 mr-2" />
            Security
          </TabsTrigger>
          <TabsTrigger value="api-keys">
            <Key className="w-4 h-4 mr-2" />
            API Keys
          </TabsTrigger>
          <TabsTrigger value="notifications">
            <Bell className="w-4 h-4 mr-2" />
            Notifications
          </TabsTrigger>
          <TabsTrigger value="preferences">
            <Palette className="w-4 h-4 mr-2" />
            Preferences
          </TabsTrigger>
        </TabsList>

        <TabsContent value="profile" className="space-y-6">
          <Card className="p-6">
            <h3 className="text-lg font-semibold mb-4">Profile Information</h3>
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <Label htmlFor="firstName">First Name</Label>
                <Input id="firstName" placeholder="John" />
              </div>
              <div>
                <Label htmlFor="lastName">Last Name</Label>
                <Input id="lastName" placeholder="Doe" />
              </div>
              <div>
                <Label htmlFor="email">Email Address</Label>
                <Input id="email" type="email" placeholder="john@example.com" />
              </div>
              <div>
                <Label htmlFor="phone">Phone Number</Label>
                <Input id="phone" placeholder="+1 (555) 123-4567" />
              </div>
              <div className="md:col-span-2">
                <Label htmlFor="bio">Bio</Label>
                <Textarea id="bio" placeholder="Tell us about yourself..." rows={3} />
              </div>
            </div>
            <Button className="mt-4">
              <Save className="w-4 h-4 mr-2" />
              Save Changes
            </Button>
          </Card>
        </TabsContent>

        <TabsContent value="security" className="space-y-6">
          <Card className="p-6">
            <h3 className="text-lg font-semibold mb-4">Password & Security</h3>
            <div className="space-y-4">
              <div>
                <Label htmlFor="currentPassword">Current Password</Label>
                <Input id="currentPassword" type="password" />
              </div>
              <div>
                <Label htmlFor="newPassword">New Password</Label>
                <Input id="newPassword" type="password" />
              </div>
              <div>
                <Label htmlFor="confirmPassword">Confirm New Password</Label>
                <Input id="confirmPassword" type="password" />
              </div>
            </div>
            <Button className="mt-4">Update Password</Button>
          </Card>

          <Card className="p-6">
            <h3 className="text-lg font-semibold mb-4">Two-Factor Authentication</h3>
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium">Enable 2FA</p>
                <p className="text-sm text-gray-600">Add an extra layer of security to your account</p>
              </div>
              <Switch />
            </div>
          </Card>
        </TabsContent>

        <TabsContent value="api-keys" className="space-y-6">
          <div className="text-center mb-6">
            <h2 className="text-2xl font-bold text-gray-900 mb-2">API Key Configuration</h2>
            <p className="text-gray-600">
              Configure API keys to enable AI features, payment processing, and integrations
            </p>
          </div>

          {apiSections.map((section, index) => (
            <Card key={index} className="p-6">
              <div className="mb-6">
                <h3 className="text-lg font-semibold text-gray-900">{section.title}</h3>
                <p className="text-gray-600">{section.description}</p>
              </div>
              
              <div className="space-y-4">
                {section.keys.map((apiKey) => (
                  <div key={apiKey.key} className="space-y-2">
                    <Label htmlFor={apiKey.key} className="font-medium">
                      {apiKey.label}
                    </Label>
                    <div className="relative">
                      <Input
                        id={apiKey.key}
                        type={showPasswords[apiKey.key] ? 'text' : 'password'}
                        value={apiKeys[apiKey.key as keyof typeof apiKeys]}
                        onChange={(e) => handleApiKeyChange(apiKey.key, e.target.value)}
                        placeholder={apiKey.placeholder}
                        className="pr-10"
                      />
                      <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        className="absolute right-0 top-0 h-full px-3"
                        onClick={() => togglePasswordVisibility(apiKey.key)}
                      >
                        {showPasswords[apiKey.key] ? (
                          <EyeOff className="w-4 h-4" />
                        ) : (
                          <Eye className="w-4 h-4" />
                        )}
                      </Button>
                    </div>
                    <p className="text-sm text-gray-500">{apiKey.description}</p>
                  </div>
                ))}
              </div>
            </Card>
          ))}

          <div className="flex justify-center">
            <Button onClick={saveApiKeys} size="lg">
              <Save className="w-4 h-4 mr-2" />
              Save All API Keys
            </Button>
          </div>
        </TabsContent>

        <TabsContent value="notifications" className="space-y-6">
          <Card className="p-6">
            <h3 className="text-lg font-semibold mb-4">Notification Preferences</h3>
            <div className="space-y-4">
              {[
                { title: 'Email Notifications', description: 'Receive notifications via email' },
                { title: 'Job Alerts', description: 'Get notified about new job opportunities' },
                { title: 'Application Updates', description: 'Updates on your job applications' },
                { title: 'Community Activity', description: 'Notifications from community interactions' },
                { title: 'Learning Progress', description: 'Updates on your learning milestones' }
              ].map((item, index) => (
                <div key={index} className="flex items-center justify-between">
                  <div>
                    <p className="font-medium">{item.title}</p>
                    <p className="text-sm text-gray-600">{item.description}</p>
                  </div>
                  <Switch />
                </div>
              ))}
            </div>
          </Card>
        </TabsContent>

        <TabsContent value="preferences" className="space-y-6">
          <Card className="p-6">
            <h3 className="text-lg font-semibold mb-4">Display Preferences</h3>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium">Dark Mode</p>
                  <p className="text-sm text-gray-600">Toggle dark/light theme</p>
                </div>
                <Switch />
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium">Compact View</p>
                  <p className="text-sm text-gray-600">Use compact layout for lists</p>
                </div>
                <Switch />
              </div>
              <div>
                <Label htmlFor="language">Language</Label>
                <select
                  id="language"
                  className="w-full mt-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="en">English</option>
                  <option value="es">Spanish</option>
                  <option value="fr">French</option>
                  <option value="de">German</option>
                </select>
              </div>
              <div>
                <Label htmlFor="timezone">Timezone</Label>
                <select
                  id="timezone"
                  className="w-full mt-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="UTC-8">Pacific Time (UTC-8)</option>
                  <option value="UTC-7">Mountain Time (UTC-7)</option>
                  <option value="UTC-6">Central Time (UTC-6)</option>
                  <option value="UTC-5">Eastern Time (UTC-5)</option>
                </select>
              </div>
            </div>
            <Button className="mt-4">Save Preferences</Button>
          </Card>
        </TabsContent>
      </Tabs>

      <CallToAction
        title="Need Help with Settings?"
        description="Our support team is here to help you configure your account and get the most out of our platform."
        primaryAction={{
          label: "Contact Support",
          onClick: () => console.log('Contact support')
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
