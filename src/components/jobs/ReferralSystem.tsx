
import React, { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  Users, 
  DollarSign, 
  Share2, 
  Copy, 
  Trophy, 
  TrendingUp,
  Gift,
  Star,
  CheckCircle,
  Clock,
  UserPlus
} from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

interface Referral {
  id: string;
  candidateName: string;
  candidateEmail: string;
  jobTitle: string;
  company: string;
  status: 'pending' | 'interviewed' | 'hired' | 'rejected';
  submittedDate: string;
  reward: number;
  performancePeriod: number; // months
}

const ReferralSystem: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'overview' | 'refer' | 'tracking'>('overview');
  const [referrals, setReferrals] = useState<Referral[]>([
    {
      id: '1',
      candidateName: 'Sarah Johnson',
      candidateEmail: 'sarah.j@email.com',
      jobTitle: 'Frontend Developer',
      company: 'TechNova',
      status: 'hired',
      submittedDate: '2024-01-15',
      reward: 2000,
      performancePeriod: 6
    },
    {
      id: '2',
      candidateName: 'Mike Chen',
      candidateEmail: 'mike.chen@email.com',
      jobTitle: 'Product Manager',
      company: 'CloudTech',
      status: 'interviewed',
      submittedDate: '2024-03-20',
      reward: 3000,
      performancePeriod: 6
    }
  ]);

  const { toast } = useToast();

  const totalEarnings = referrals
    .filter(r => r.status === 'hired')
    .reduce((sum, r) => sum + r.reward, 0);

  const referralCode = 'REF-AI-PRO-123';

  const copyReferralCode = () => {
    navigator.clipboard.writeText(referralCode);
    toast({
      title: "Copied!",
      description: "Referral code copied to clipboard"
    });
  };

  const shareReferralLink = () => {
    const link = `https://careerai.pro/jobs?ref=${referralCode}`;
    navigator.clipboard.writeText(link);
    toast({
      title: "Link Copied!",
      description: "Referral link copied to clipboard"
    });
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'hired': return 'bg-green-100 text-green-800 border-green-200';
      case 'interviewed': return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'pending': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'rejected': return 'bg-red-100 text-red-800 border-red-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'hired': return <CheckCircle className="w-4 h-4" />;
      case 'interviewed': return <Users className="w-4 h-4" />;
      case 'pending': return <Clock className="w-4 h-4" />;
      case 'rejected': return <div className="w-4 h-4 rounded-full bg-red-500" />;
      default: return <Clock className="w-4 h-4" />;
    }
  };

  if (activeTab === 'overview') {
    return (
      <div className="max-w-6xl mx-auto space-y-8">
        <div className="text-center">
          <h2 className="text-3xl font-light text-gray-900 mb-4">Talent Referral Program</h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Help us find amazing talent and get rewarded when they perform well. 
            Earn up to $5,000 for each successful referral that stays with the company.
          </p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <Card className="p-6 text-center">
            <DollarSign className="w-8 h-8 text-green-600 mx-auto mb-3" />
            <div className="text-2xl font-light text-gray-900">${totalEarnings.toLocaleString()}</div>
            <div className="text-sm text-gray-600">Total Earnings</div>
          </Card>
          
          <Card className="p-6 text-center">
            <Users className="w-8 h-8 text-blue-600 mx-auto mb-3" />
            <div className="text-2xl font-light text-gray-900">{referrals.length}</div>
            <div className="text-sm text-gray-600">Total Referrals</div>
          </Card>
          
          <Card className="p-6 text-center">
            <Trophy className="w-8 h-8 text-yellow-600 mx-auto mb-3" />
            <div className="text-2xl font-light text-gray-900">
              {referrals.filter(r => r.status === 'hired').length}
            </div>
            <div className="text-sm text-gray-600">Successful Hires</div>
          </Card>
          
          <Card className="p-6 text-center">
            <TrendingUp className="w-8 h-8 text-purple-600 mx-auto mb-3" />
            <div className="text-2xl font-light text-gray-900">
              {referrals.length > 0 
                ? Math.round((referrals.filter(r => r.status === 'hired').length / referrals.length) * 100)
                : 0}%
            </div>
            <div className="text-sm text-gray-600">Success Rate</div>
          </Card>
        </div>

        {/* How It Works */}
        <Card className="p-8">
          <h3 className="text-2xl font-light text-gray-900 mb-6 text-center">How It Works</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <UserPlus className="w-6 h-6 text-blue-600" />
              </div>
              <h4 className="font-medium text-gray-900 mb-2">1. Refer Talent</h4>
              <p className="text-gray-600 text-sm">
                Share your referral code with talented individuals you know. They apply using your code.
              </p>
            </div>
            
            <div className="text-center">
              <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <CheckCircle className="w-6 h-6 text-green-600" />
              </div>
              <h4 className="font-medium text-gray-900 mb-2">2. They Get Hired</h4>
              <p className="text-gray-600 text-sm">
                When your referral gets hired, you'll be notified and tracking begins.
              </p>
            </div>
            
            <div className="text-center">
              <div className="w-12 h-12 bg-yellow-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Gift className="w-6 h-6 text-yellow-600" />
              </div>
              <h4 className="font-medium text-gray-900 mb-2">3. Earn Rewards</h4>
              <p className="text-gray-600 text-sm">
                Receive your reward after they successfully complete their probation period.
              </p>
            </div>
          </div>
        </Card>

        {/* Reward Tiers */}
        <Card className="p-8">
          <h3 className="text-2xl font-light text-gray-900 mb-6 text-center">Reward Tiers</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card className="p-6 border-2 border-blue-200 bg-blue-50">
              <div className="text-center">
                <Badge className="mb-3 bg-blue-100 text-blue-800">Entry Level</Badge>
                <div className="text-3xl font-light text-blue-900 mb-2">$1,000</div>
                <p className="text-blue-700 text-sm">Junior positions, internships, entry-level roles</p>
              </div>
            </Card>
            
            <Card className="p-6 border-2 border-green-200 bg-green-50">
              <div className="text-center">
                <Badge className="mb-3 bg-green-100 text-green-800">Mid-Level</Badge>
                <div className="text-3xl font-light text-green-900 mb-2">$3,000</div>
                <p className="text-green-700 text-sm">3-7 years experience, specialized roles</p>
              </div>
            </Card>
            
            <Card className="p-6 border-2 border-purple-200 bg-purple-50">
              <div className="text-center">
                <Badge className="mb-3 bg-purple-100 text-purple-800">Senior Level</Badge>
                <div className="text-3xl font-light text-purple-900 mb-2">$5,000</div>
                <p className="text-purple-700 text-sm">Senior roles, leadership positions, 7+ years</p>
              </div>
            </Card>
          </div>
        </Card>

        {/* Action Buttons */}
        <div className="text-center space-y-4">
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              onClick={() => setActiveTab('refer')}
              className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3"
            >
              <Share2 className="w-4 h-4 mr-2" />
              Start Referring
            </Button>
            <Button 
              variant="outline"
              onClick={() => setActiveTab('tracking')}
              className="px-8 py-3"
            >
              <TrendingUp className="w-4 h-4 mr-2" />
              Track Referrals
            </Button>
          </div>
          
          <div className="flex items-center justify-center gap-4 text-sm text-gray-600">
            <span>Your referral code:</span>
            <code className="bg-gray-100 px-3 py-1 rounded">{referralCode}</code>
            <Button variant="ghost" size="sm" onClick={copyReferralCode}>
              <Copy className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </div>
    );
  }

  if (activeTab === 'refer') {
    return (
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-light text-gray-900 mb-4">Refer Someone</h2>
          <p className="text-lg text-gray-600">Share the opportunity with talented individuals you know</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <Card className="p-6">
            <h3 className="text-xl font-medium text-gray-900 mb-4">Share Your Code</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Referral Code</label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={referralCode}
                    readOnly
                    className="flex-1 border border-gray-300 rounded-lg px-4 py-2 bg-gray-50"
                  />
                  <Button variant="outline" onClick={copyReferralCode}>
                    <Copy className="w-4 h-4" />
                  </Button>
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Referral Link</label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={`https://careerai.pro/jobs?ref=${referralCode}`}
                    readOnly
                    className="flex-1 border border-gray-300 rounded-lg px-4 py-2 bg-gray-50 text-sm"
                  />
                  <Button variant="outline" onClick={shareReferralLink}>
                    <Share2 className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </div>
          </Card>

          <Card className="p-6">
            <h3 className="text-xl font-medium text-gray-900 mb-4">Quick Actions</h3>
            <div className="space-y-3">
              <Button variant="outline" className="w-full justify-start" onClick={shareReferralLink}>
                <Share2 className="w-4 h-4 mr-2" />
                Share via Social Media
              </Button>
              <Button variant="outline" className="w-full justify-start">
                <Users className="w-4 h-4 mr-2" />
                Invite via Email
              </Button>
              <Button variant="outline" className="w-full justify-start">
                <Copy className="w-4 h-4 mr-2" />
                Copy Message Template
              </Button>
            </div>
          </Card>
        </div>

        <div className="mt-8 text-center">
          <Button variant="outline" onClick={() => setActiveTab('overview')}>
            Back to Overview
          </Button>
        </div>
      </div>
    );
  }

  if (activeTab === 'tracking') {
    return (
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-light text-gray-900 mb-4">Track Your Referrals</h2>
          <p className="text-lg text-gray-600">Monitor the progress of your referred candidates</p>
        </div>

        <div className="space-y-6">
          {referrals.map((referral) => (
            <Card key={referral.id} className="p-6">
              <div className="flex items-center justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <h3 className="font-medium text-gray-900">{referral.candidateName}</h3>
                    <Badge className={getStatusColor(referral.status)}>
                      {getStatusIcon(referral.status)}
                      <span className="ml-1 capitalize">{referral.status}</span>
                    </Badge>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm text-gray-600">
                    <div>
                      <span className="font-medium">Position:</span> {referral.jobTitle}
                    </div>
                    <div>
                      <span className="font-medium">Company:</span> {referral.company}
                    </div>
                    <div>
                      <span className="font-medium">Submitted:</span> {new Date(referral.submittedDate).toLocaleDateString()}
                    </div>
                  </div>
                </div>
                
                <div className="text-right">
                  <div className="text-lg font-medium text-green-600">
                    ${referral.reward.toLocaleString()}
                  </div>
                  <div className="text-xs text-gray-500">
                    {referral.performancePeriod} month performance period
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>

        <div className="mt-8 text-center">
          <Button variant="outline" onClick={() => setActiveTab('overview')}>
            Back to Overview
          </Button>
        </div>
      </div>
    );
  }

  return null;
};

export default ReferralSystem;
