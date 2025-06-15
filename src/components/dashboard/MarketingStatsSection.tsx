
import React from 'react';
import { Card } from '@/components/ui/card';
import { Users, TrendingUp, Target } from 'lucide-react';

export function MarketingStatsSection() {
  const stats = [
    {
      icon: Users,
      value: "50,000+",
      label: "Resumes Created"
    },
    {
      icon: TrendingUp,
      value: "85%",
      label: "Interview Rate"
    },
    {
      icon: Target,
      value: "95%",
      label: "ATS Pass Rate"
    }
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
      {stats.map((stat, index) => {
        const Icon = stat.icon;
        return (
          <Card key={index} className="text-center p-6 border border-gray-100 hover:shadow-md transition-shadow bg-gradient-to-br from-gray-25 to-white">
            <Icon className="w-8 h-8 text-blue-500 mx-auto mb-3" />
            <div className="text-2xl font-bold text-gray-800 mb-1">{stat.value}</div>
            <div className="text-sm text-gray-600">{stat.label}</div>
          </Card>
        );
      })}
    </div>
  );
}
