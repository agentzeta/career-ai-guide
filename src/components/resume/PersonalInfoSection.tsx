
import React from 'react';
import { User, Globe, MessageSquare, Edit3, FileText, Link as LinkIcon } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';

interface PersonalInfoSectionProps {
  data: any;
  onUpdate: (data: any) => void;
}

const PersonalInfoSection: React.FC<PersonalInfoSectionProps> = ({ data, onUpdate }) => {
  const handleChange = (field: string, value: string) => {
    onUpdate({ ...data, [field]: value });
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center space-x-3 mb-6">
        <div className="p-2 bg-gradient-to-r from-blue-100 to-cyan-100 rounded-lg">
          <User className="w-5 h-5 text-blue-600" />
        </div>
        <h3 className="text-xl font-semibold text-gray-900">Personal Information</h3>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <div>
          <Label htmlFor="firstName" className="text-sm font-medium text-gray-700">First Name</Label>
          <Input
            id="firstName"
            value={data.firstName || ''}
            onChange={(e) => handleChange('firstName', e.target.value)}
            className="mt-1"
            placeholder="John"
          />
        </div>
        <div>
          <Label htmlFor="lastName" className="text-sm font-medium text-gray-700">Last Name</Label>
          <Input
            id="lastName"
            value={data.lastName || ''}
            onChange={(e) => handleChange('lastName', e.target.value)}
            className="mt-1"
            placeholder="Doe"
          />
        </div>
        <div>
          <Label htmlFor="email" className="text-sm font-medium text-gray-700">Email</Label>
          <Input
            id="email"
            type="email"
            value={data.email || ''}
            onChange={(e) => handleChange('email', e.target.value)}
            className="mt-1"
            placeholder="john.doe@example.com"
          />
        </div>
        <div>
          <Label htmlFor="phone" className="text-sm font-medium text-gray-700">Phone</Label>
          <Input
            id="phone"
            value={data.phone || ''}
            onChange={(e) => handleChange('phone', e.target.value)}
            className="mt-1"
            placeholder="+1 (555) 123-4567"
          />
        </div>
        <div>
          <Label htmlFor="location" className="text-sm font-medium text-gray-700">Location</Label>
          <Input
            id="location"
            value={data.location || ''}
            onChange={(e) => handleChange('location', e.target.value)}
            className="mt-1"
            placeholder="New York, NY"
          />
        </div>
        <div>
          <Label htmlFor="website" className="text-sm font-medium text-gray-700">Website</Label>
          <Input
            id="website"
            value={data.website || ''}
            onChange={(e) => handleChange('website', e.target.value)}
            className="mt-1"
            placeholder="www.johndoe.com"
          />
        </div>
      </div>

      {/* Social Media Section */}
      <div className="space-y-4">
        <h4 className="text-lg font-semibold text-gray-900 flex items-center">
          <Globe className="w-5 h-5 mr-2 text-blue-600" />
          Social Media & Professional Links
        </h4>
        
        <div className="grid md:grid-cols-2 gap-6">
          <div>
            <Label htmlFor="linkedin" className="text-sm font-medium text-gray-700 flex items-center">
              <LinkIcon className="w-4 h-4 mr-1" />
              LinkedIn
            </Label>
            <Input
              id="linkedin"
              value={data.linkedin || ''}
              onChange={(e) => handleChange('linkedin', e.target.value)}
              className="mt-1"
              placeholder="linkedin.com/in/johndoe"
            />
          </div>
          <div>
            <Label htmlFor="discord" className="text-sm font-medium text-gray-700 flex items-center">
              <MessageSquare className="w-4 h-4 mr-1" />
              Discord
            </Label>
            <Input
              id="discord"
              value={data.discord || ''}
              onChange={(e) => handleChange('discord', e.target.value)}
              className="mt-1"
              placeholder="johndoe#1234"
            />
          </div>
          <div>
            <Label htmlFor="telegram" className="text-sm font-medium text-gray-700 flex items-center">
              <MessageSquare className="w-4 h-4 mr-1" />
              Telegram
            </Label>
            <Input
              id="telegram"
              value={data.telegram || ''}
              onChange={(e) => handleChange('telegram', e.target.value)}
              className="mt-1"
              placeholder="@johndoe"
            />
          </div>
          <div>
            <Label htmlFor="medium" className="text-sm font-medium text-gray-700 flex items-center">
              <Edit3 className="w-4 h-4 mr-1" />
              Medium
            </Label>
            <Input
              id="medium"
              value={data.medium || ''}
              onChange={(e) => handleChange('medium', e.target.value)}
              className="mt-1"
              placeholder="medium.com/@johndoe"
            />
          </div>
          <div>
            <Label htmlFor="substack" className="text-sm font-medium text-gray-700 flex items-center">
              <FileText className="w-4 h-4 mr-1" />
              Substack
            </Label>
            <Input
              id="substack"
              value={data.substack || ''}
              onChange={(e) => handleChange('substack', e.target.value)}
              className="mt-1"
              placeholder="johndoe.substack.com"
            />
          </div>
          <div>
            <Label htmlFor="notion" className="text-sm font-medium text-gray-700 flex items-center">
              <FileText className="w-4 h-4 mr-1" />
              Notion
            </Label>
            <Input
              id="notion"
              value={data.notion || ''}
              onChange={(e) => handleChange('notion', e.target.value)}
              className="mt-1"
              placeholder="notion.so/johndoe"
            />
          </div>
        </div>
      </div>

      <div>
        <Label htmlFor="summary" className="text-sm font-medium text-gray-700">Professional Summary</Label>
        <Textarea
          id="summary"
          value={data.summary || ''}
          onChange={(e) => handleChange('summary', e.target.value)}
          className="mt-1"
          rows={4}
          placeholder="Brief professional summary highlighting your key qualifications and career objectives..."
        />
      </div>
    </div>
  );
};

export default PersonalInfoSection;
