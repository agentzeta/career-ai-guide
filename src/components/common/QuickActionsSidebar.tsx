
import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { 
  Plus, 
  MessageSquare, 
  Calendar, 
  FileText, 
  Video, 
  Settings,
  X,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const QuickActionsSidebar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate();

  const quickActions = [
    {
      icon: Plus,
      label: 'New Resume',
      action: () => navigate('/resume-builder'),
      color: 'bg-blue-500 hover:bg-blue-600'
    },
    {
      icon: MessageSquare,
      label: 'AI Chat',
      action: () => console.log('Open AI Chat'),
      color: 'bg-green-500 hover:bg-green-600'
    },
    {
      icon: Calendar,
      label: 'Schedule Interview',
      action: () => navigate('/interview-practice'),
      color: 'bg-purple-500 hover:bg-purple-600'
    },
    {
      icon: FileText,
      label: 'Quick Note',
      action: () => navigate('/career-notebook'),
      color: 'bg-orange-500 hover:bg-orange-600'
    },
    {
      icon: Video,
      label: 'Practice Session',
      action: () => navigate('/interview-practice'),
      color: 'bg-red-500 hover:bg-red-600'
    },
    {
      icon: Settings,
      label: 'Settings',
      action: () => navigate('/settings'),
      color: 'bg-gray-500 hover:bg-gray-600'
    }
  ];

  return (
    <>
      {/* Toggle Button */}
      <div className="fixed right-4 top-1/2 transform -translate-y-1/2 z-50">
        <Button
          onClick={() => setIsOpen(!isOpen)}
          className="rounded-full w-12 h-12 bg-blue-600 hover:bg-blue-700 shadow-lg"
          size="sm"
        >
          {isOpen ? <ChevronRight className="w-5 h-5" /> : <ChevronLeft className="w-5 h-5" />}
        </Button>
      </div>

      {/* Sidebar */}
      <div className={`fixed right-0 top-0 h-full w-80 bg-white shadow-2xl transform transition-transform duration-300 z-40 ${
        isOpen ? 'translate-x-0' : 'translate-x-full'
      }`}>
        <div className="p-6 h-full overflow-y-auto">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-gray-900">Quick Actions</h3>
            <Button
              onClick={() => setIsOpen(false)}
              variant="ghost"
              size="sm"
              className="p-1"
            >
              <X className="w-4 h-4" />
            </Button>
          </div>

          <div className="space-y-3">
            {quickActions.map((action, index) => {
              const Icon = action.icon;
              return (
                <Card key={index} className="p-0 overflow-hidden">
                  <Button
                    onClick={action.action}
                    className={`w-full h-16 ${action.color} text-white justify-start space-x-3 rounded-none`}
                    variant="default"
                  >
                    <Icon className="w-5 h-5" />
                    <span className="font-medium">{action.label}</span>
                  </Button>
                </Card>
              );
            })}
          </div>

          <div className="mt-8 p-4 bg-gray-50 rounded-lg">
            <h4 className="text-sm font-medium text-gray-900 mb-2">Recent Activity</h4>
            <div className="space-y-2 text-sm text-gray-600">
              <div>• Resume updated 2 hours ago</div>
              <div>• Interview completed yesterday</div>
              <div>• New job alert received</div>
            </div>
          </div>
        </div>
      </div>

      {/* Overlay */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-25 z-30"
          onClick={() => setIsOpen(false)}
        />
      )}
    </>
  );
};

export default QuickActionsSidebar;
