
import React from 'react';

type TabType = 'overview' | 'links' | 'notes' | 'interviews' | 'reminders' | 'calendar';

interface NotebookNavigationProps {
  activeTab: TabType;
  onTabChange: (tab: TabType) => void;
}

export default function NotebookNavigation({ activeTab, onTabChange }: NotebookNavigationProps) {
  const tabs = [
    { key: 'overview' as const, label: 'Overview', color: 'from-slate-500 to-slate-600' },
    { key: 'links' as const, label: 'Links', color: 'from-blue-500 to-blue-600' },
    { key: 'notes' as const, label: 'Notes', color: 'from-green-500 to-green-600' },
    { key: 'interviews' as const, label: 'Interviews', color: 'from-purple-500 to-purple-600' },
    { key: 'reminders' as const, label: 'Reminders', color: 'from-orange-500 to-orange-600' },
    { key: 'calendar' as const, label: 'Calendar', color: 'from-rose-500 to-rose-600' }
  ];

  return (
    <div className="flex space-x-1 bg-gray-100 p-1 rounded-lg">
      {tabs.map((tab) => (
        <button
          key={tab.key}
          onClick={() => onTabChange(tab.key)}
          className={`px-4 py-2 rounded-md text-sm font-medium transition-all ${
            activeTab === tab.key
              ? `bg-gradient-to-r ${tab.color} text-white shadow-md`
              : 'text-gray-600 hover:text-gray-900 hover:bg-gray-200'
          }`}
        >
          {tab.label}
        </button>
      ))}
    </div>
  );
}
