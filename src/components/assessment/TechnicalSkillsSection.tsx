
import React from 'react';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Github, Globe, BookOpen, Youtube, Award, Wallet, Clock } from 'lucide-react';

interface TechnicalSkillsData {
  leetcodeScore: string;
  githubProfile: string;
  mediumProfile: string;
  substackProfile: string;
  youtubeChannel: string;
  kaggleChallenges: string[];
  otherChallenges: string;
}

interface TechnicalSkillsSectionProps {
  data: TechnicalSkillsData;
  onChange: (data: TechnicalSkillsData) => void;
}

const TechnicalSkillsSection = ({ data, onChange }: TechnicalSkillsSectionProps) => {
  const handleInputChange = (field: keyof TechnicalSkillsData, value: string) => {
    onChange({
      ...data,
      [field]: value
    });
  };

  const handleKaggleToggle = (challenge: string) => {
    const updatedChallenges = data.kaggleChallenges.includes(challenge)
      ? data.kaggleChallenges.filter(c => c !== challenge)
      : [...data.kaggleChallenges, challenge];
    
    onChange({
      ...data,
      kaggleChallenges: updatedChallenges
    });
  };

  const kaggleChallenges = [
    'Tabular Data',
    'Computer Vision',
    'NLP',
    'Time Series',
    'Reinforcement Learning',
    'Featured Competitions'
  ];

  return (
    <div className="space-y-8">
      <div>
        <h3 className="text-2xl font-light text-slate-900 mb-4">Technical Skills & Profiles</h3>
        <p className="text-slate-600 font-light">
          Share your technical profiles and achievements to get a comprehensive skill assessment
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <div className="space-y-2">
          <Label htmlFor="leetcode" className="text-slate-700 font-medium">LeetCode Score</Label>
          <div className="relative">
            <Award className="absolute left-3 top-3 h-4 w-4 text-slate-400" />
            <Input
              id="leetcode"
              placeholder="e.g., 1500"
              value={data.leetcodeScore}
              onChange={(e) => handleInputChange('leetcodeScore', e.target.value)}
              className="pl-10 border-slate-300 focus:border-slate-500"
            />
          </div>
        </div>

        <div className="space-y-2">
          <Label htmlFor="github" className="text-slate-700 font-medium">GitHub Profile</Label>
          <div className="relative">
            <Github className="absolute left-3 top-3 h-4 w-4 text-slate-400" />
            <Input
              id="github"
              placeholder="https://github.com/username"
              value={data.githubProfile}
              onChange={(e) => handleInputChange('githubProfile', e.target.value)}
              className="pl-10 border-slate-300 focus:border-slate-500"
            />
          </div>
        </div>

        <div className="space-y-2">
          <Label htmlFor="medium" className="text-slate-700 font-medium">Medium Profile</Label>
          <div className="relative">
            <BookOpen className="absolute left-3 top-3 h-4 w-4 text-slate-400" />
            <Input
              id="medium"
              placeholder="https://medium.com/@username"
              value={data.mediumProfile}
              onChange={(e) => handleInputChange('mediumProfile', e.target.value)}
              className="pl-10 border-slate-300 focus:border-slate-500"
            />
          </div>
        </div>

        <div className="space-y-2">
          <Label htmlFor="substack" className="text-slate-700 font-medium">Substack Profile</Label>
          <div className="relative">
            <Globe className="absolute left-3 top-3 h-4 w-4 text-slate-400" />
            <Input
              id="substack"
              placeholder="https://username.substack.com"
              value={data.substackProfile}
              onChange={(e) => handleInputChange('substackProfile', e.target.value)}
              className="pl-10 border-slate-300 focus:border-slate-500"
            />
          </div>
        </div>

        <div className="space-y-2 md:col-span-2">
          <Label htmlFor="youtube" className="text-slate-700 font-medium">YouTube Channel</Label>
          <div className="relative">
            <Youtube className="absolute left-3 top-3 h-4 w-4 text-slate-400" />
            <Input
              id="youtube"
              placeholder="https://youtube.com/channel/..."
              value={data.youtubeChannel}
              onChange={(e) => handleInputChange('youtubeChannel', e.target.value)}
              className="pl-10 border-slate-300 focus:border-slate-500"
            />
          </div>
        </div>
      </div>

      <div className="space-y-4">
        <Label className="text-slate-700 font-medium">Kaggle Competition Experience</Label>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
          {kaggleChallenges.map((challenge) => (
            <div key={challenge} className="flex items-center space-x-2">
              <input
                type="checkbox"
                id={challenge}
                checked={data.kaggleChallenges.includes(challenge)}
                onChange={() => handleKaggleToggle(challenge)}
                className="rounded border-slate-300 text-blue-600 focus:ring-blue-500"
              />
              <Label htmlFor={challenge} className="text-sm text-slate-700">{challenge}</Label>
            </div>
          ))}
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="other-challenges" className="text-slate-700 font-medium">Other Technical Challenges/Certifications</Label>
        <Textarea
          id="other-challenges"
          placeholder="Describe any other programming challenges, hackathons, certifications, or technical achievements..."
          value={data.otherChallenges}
          onChange={(e) => handleInputChange('otherChallenges', e.target.value)}
          className="border-slate-300 focus:border-slate-500"
          rows={3}
        />
      </div>

      {/* Blockchain Credentials Section */}
      <Card className="p-6 bg-gradient-to-r from-blue-50 to-purple-50 border-blue-200">
        <div className="flex items-center gap-4 mb-4">
          <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-500 rounded-full flex items-center justify-center">
            <Wallet className="w-5 h-5 text-white" />
          </div>
          <div>
            <h4 className="text-lg font-medium text-slate-900">Blockchain Verified Credentials</h4>
            <p className="text-sm text-slate-600">Connect your wallet to verify on-chain credentials and achievements</p>
          </div>
        </div>
        
        <div className="bg-white/70 p-4 rounded-lg border border-blue-200">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Clock className="w-5 h-5 text-blue-600" />
              <span className="text-slate-700 font-medium">Coming Soon...</span>
            </div>
            <Badge variant="secondary" className="bg-blue-100 text-blue-800">
              Beta
            </Badge>
          </div>
          <p className="text-sm text-slate-600 mt-3 leading-relaxed">
            Soon you'll be able to connect your crypto wallet to automatically verify:
          </p>
          <ul className="text-sm text-slate-600 mt-2 space-y-1 ml-4">
            <li>• NFT-based certificates and achievements</li>
            <li>• Participation in DAOs and governance</li>
            <li>• DeFi protocol interactions and expertise</li>
            <li>• Smart contract deployment history</li>
          </ul>
        </div>
      </Card>
    </div>
  );
};

export default TechnicalSkillsSection;
