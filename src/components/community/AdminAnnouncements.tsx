
import React, { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ChevronLeft, ChevronRight, Pin, Calendar } from 'lucide-react';

const AdminAnnouncements = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const announcements = [
    {
      id: 1,
      title: "New AI Career Course Available",
      content: "We've just launched our comprehensive AI career course featuring the latest industry trends and practical skills.",
      date: "2 days ago",
      type: "course",
      isPinned: true
    },
    {
      id: 2,
      title: "Community Guidelines Update",
      content: "Please review our updated community guidelines to ensure a positive experience for all members.",
      date: "1 week ago",
      type: "announcement",
      isPinned: false
    },
    {
      id: 3,
      title: "Weekly Career Workshop",
      content: "Join us every Thursday for our live career workshop sessions. Next session: Resume optimization.",
      date: "3 days ago",
      type: "event",
      isPinned: true
    },
    {
      id: 4,
      title: "Platform Maintenance Notice",
      content: "Scheduled maintenance on Sunday 2-4 AM EST. Some features may be temporarily unavailable.",
      date: "5 days ago",
      type: "maintenance",
      isPinned: false
    }
  ];

  const nextAnnouncement = () => {
    setCurrentIndex((prev) => (prev + 1) % announcements.length);
  };

  const prevAnnouncement = () => {
    setCurrentIndex((prev) => (prev - 1 + announcements.length) % announcements.length);
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'course': return 'bg-blue-100 text-blue-700';
      case 'event': return 'bg-green-100 text-green-700';
      case 'maintenance': return 'bg-orange-100 text-orange-700';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  const currentAnnouncement = announcements[currentIndex];

  return (
    <Card className="p-6 bg-gradient-to-r from-blue-50 to-indigo-50 border-blue-100">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold flex items-center">
          <Pin className="w-5 h-5 mr-2 text-blue-600" />
          Admin Announcements
        </h3>
        <div className="flex items-center space-x-2">
          <Button variant="outline" size="sm" onClick={prevAnnouncement}>
            <ChevronLeft className="w-4 h-4" />
          </Button>
          <span className="text-sm text-gray-600">
            {currentIndex + 1} of {announcements.length}
          </span>
          <Button variant="outline" size="sm" onClick={nextAnnouncement}>
            <ChevronRight className="w-4 h-4" />
          </Button>
        </div>
      </div>

      <div className="space-y-3">
        <div className="flex items-center space-x-2">
          <h4 className="font-medium text-gray-900">{currentAnnouncement.title}</h4>
          {currentAnnouncement.isPinned && (
            <Pin className="w-4 h-4 text-blue-600" />
          )}
          <Badge className={getTypeColor(currentAnnouncement.type)}>
            {currentAnnouncement.type}
          </Badge>
        </div>
        <p className="text-gray-700">{currentAnnouncement.content}</p>
        <div className="flex items-center text-sm text-gray-500">
          <Calendar className="w-4 h-4 mr-1" />
          {currentAnnouncement.date}
        </div>
      </div>

      {/* Dots indicator */}
      <div className="flex justify-center mt-4 space-x-2">
        {announcements.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentIndex(index)}
            className={`w-2 h-2 rounded-full transition-colors ${
              index === currentIndex ? 'bg-blue-600' : 'bg-gray-300'
            }`}
          />
        ))}
      </div>
    </Card>
  );
};

export default AdminAnnouncements;
