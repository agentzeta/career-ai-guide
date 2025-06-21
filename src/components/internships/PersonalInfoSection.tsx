
import React from 'react';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { User, Globe, MessageSquare, Edit3, FileText, Link as LinkIcon } from 'lucide-react';

interface PersonalInfoSectionProps {
  formData: any;
  onInputChange: (field: string, value: any) => void;
  countries: string[];
}

const PersonalInfoSection: React.FC<PersonalInfoSectionProps> = ({ formData, onInputChange, countries }) => {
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
          <Label htmlFor="fullName">Full Name</Label>
          <Input
            id="fullName"
            value={formData.fullName}
            onChange={(e) => onInputChange('fullName', e.target.value)}
            placeholder="John Doe"
          />
        </div>
        
        <div>
          <Label htmlFor="email">Email Address</Label>
          <Input
            id="email"
            type="email"
            value={formData.email}
            onChange={(e) => onInputChange('email', e.target.value)}
            placeholder="john@example.com"
          />
        </div>
        
        <div>
          <Label htmlFor="phone">Phone Number</Label>
          <Input
            id="phone"
            value={formData.phone}
            onChange={(e) => onInputChange('phone', e.target.value)}
            placeholder="+1 (555) 123-4567"
          />
        </div>
        
        <div>
          <Label htmlFor="currentLocation">Current Location</Label>
          <Input
            id="currentLocation"
            value={formData.currentLocation}
            onChange={(e) => onInputChange('currentLocation', e.target.value)}
            placeholder="New York, NY"
          />
        </div>
        
        <div>
          <Label htmlFor="country">Country</Label>
          <Select onValueChange={(value) => onInputChange('country', value)}>
            <SelectTrigger>
              <SelectValue placeholder="Select country" />
            </SelectTrigger>
            <SelectContent>
              {countries.map((country) => (
                <SelectItem key={country} value={country}>
                  {country}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div>
          <Label htmlFor="website">Website/Portfolio</Label>
          <Input
            id="website"
            value={formData.website}
            onChange={(e) => onInputChange('website', e.target.value)}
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
            <Label htmlFor="linkedin" className="flex items-center">
              <LinkIcon className="w-4 h-4 mr-1" />
              LinkedIn
            </Label>
            <Input
              id="linkedin"
              value={formData.linkedin}
              onChange={(e) => onInputChange('linkedin', e.target.value)}
              placeholder="linkedin.com/in/johndoe"
            />
          </div>
          
          <div>
            <Label htmlFor="discord" className="flex items-center">
              <MessageSquare className="w-4 h-4 mr-1" />
              Discord
            </Label>
            <Input
              id="discord"
              value={formData.discord}
              onChange={(e) => onInputChange('discord', e.target.value)}
              placeholder="johndoe#1234"
            />
          </div>
          
          <div>
            <Label htmlFor="telegram" className="flex items-center">
              <MessageSquare className="w-4 h-4 mr-1" />
              Telegram
            </Label>
            <Input
              id="telegram"
              value={formData.telegram}
              onChange={(e) => onInputChange('telegram', e.target.value)}
              placeholder="@johndoe"
            />
          </div>
          
          <div>
            <Label htmlFor="medium" className="flex items-center">
              <Edit3 className="w-4 h-4 mr-1" />
              Medium
            </Label>
            <Input
              id="medium"
              value={formData.medium}
              onChange={(e) => onInputChange('medium', e.target.value)}
              placeholder="medium.com/@johndoe"
            />
          </div>
          
          <div>
            <Label htmlFor="substack" className="flex items-center">
              <FileText className="w-4 h-4 mr-1" />
              Substack
            </Label>
            <Input
              id="substack"
              value={formData.substack}
              onChange={(e) => onInputChange('substack', e.target.value)}
              placeholder="johndoe.substack.com"
            />
          </div>
          
          <div>
            <Label htmlFor="notion" className="flex items-center">
              <FileText className="w-4 h-4 mr-1" />
              Notion
            </Label>
            <Input
              id="notion"
              value={formData.notion}
              onChange={(e) => onInputChange('notion', e.target.value)}
              placeholder="notion.so/johndoe"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default PersonalInfoSection;
