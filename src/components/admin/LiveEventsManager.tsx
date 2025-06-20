
import React, { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { Calendar, Users, Video, Plus, Edit, Trash2 } from 'lucide-react';

interface LiveEventsManagerProps {
  onBack: () => void;
}

const LiveEventsManager: React.FC<LiveEventsManagerProps> = ({ onBack }) => {
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [eventForm, setEventForm] = useState({
    title: '',
    description: '',
    date: '',
    time: '',
    duration: 60,
    maxAttendees: 100,
    presenter: '',
    meetingUrl: ''
  });

  const events = [
    {
      id: 1,
      title: 'AI Career Webinar',
      date: '2024-12-25',
      time: '14:00',
      attendees: 156,
      maxAttendees: 200,
      status: 'scheduled',
      presenter: 'Dr. Sarah Johnson'
    },
    {
      id: 2,
      title: 'Resume Building Workshop',
      date: '2024-12-30',
      time: '16:00',
      attendees: 89,
      maxAttendees: 150,
      status: 'scheduled',
      presenter: 'Mark Thompson'
    }
  ];

  const handleCreateEvent = () => {
    console.log('Creating event:', eventForm);
    setShowCreateForm(false);
    // Reset form
    setEventForm({
      title: '',
      description: '',
      date: '',
      time: '',
      duration: 60,
      maxAttendees: 100,
      presenter: '',
      meetingUrl: ''
    });
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold">Live Events Management</h2>
        <div className="space-x-2">
          <Button variant="outline" onClick={onBack}>Back</Button>
          <Button onClick={() => setShowCreateForm(true)}>
            <Plus className="w-4 h-4 mr-2" />
            Schedule Event
          </Button>
        </div>
      </div>

      <div className="grid md:grid-cols-4 gap-4">
        <Card className="p-4 text-center">
          <Calendar className="w-8 h-8 mx-auto mb-2 text-blue-600" />
          <p className="text-2xl font-bold">{events.length}</p>
          <p className="text-sm text-gray-600">Total Events</p>
        </Card>
        <Card className="p-4 text-center">
          <Users className="w-8 h-8 mx-auto mb-2 text-green-600" />
          <p className="text-2xl font-bold">{events.reduce((sum, e) => sum + e.attendees, 0)}</p>
          <p className="text-sm text-gray-600">Total Registrations</p>
        </Card>
        <Card className="p-4 text-center">
          <Video className="w-8 h-8 mx-auto mb-2 text-purple-600" />
          <p className="text-2xl font-bold">78%</p>
          <p className="text-sm text-gray-600">Avg Attendance</p>
        </Card>
        <Card className="p-4 text-center">
          <Badge className="w-8 h-8 mx-auto mb-2 bg-orange-600" />
          <p className="text-2xl font-bold">4.8</p>
          <p className="text-sm text-gray-600">Satisfaction Score</p>
        </Card>
      </div>

      {showCreateForm && (
        <Card className="p-6">
          <h3 className="text-lg font-semibold mb-4">Schedule New Event</h3>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-2">Event Title</label>
                <Input
                  value={eventForm.title}
                  onChange={(e) => setEventForm({...eventForm, title: e.target.value})}
                  placeholder="Enter event title..."
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Description</label>
                <Textarea
                  value={eventForm.description}
                  onChange={(e) => setEventForm({...eventForm, description: e.target.value})}
                  placeholder="Event description..."
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Presenter Name</label>
                <Input
                  value={eventForm.presenter}
                  onChange={(e) => setEventForm({...eventForm, presenter: e.target.value})}
                  placeholder="Presenter name..."
                />
              </div>
            </div>
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-2">Date</label>
                  <Input
                    type="date"
                    value={eventForm.date}
                    onChange={(e) => setEventForm({...eventForm, date: e.target.value})}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Time</label>
                  <Input
                    type="time"
                    value={eventForm.time}
                    onChange={(e) => setEventForm({...eventForm, time: e.target.value})}
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-2">Duration (minutes)</label>
                  <Input
                    type="number"
                    value={eventForm.duration}
                    onChange={(e) => setEventForm({...eventForm, duration: parseInt(e.target.value)})}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Max Attendees</label>
                  <Input
                    type="number"
                    value={eventForm.maxAttendees}
                    onChange={(e) => setEventForm({...eventForm, maxAttendees: parseInt(e.target.value)})}
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Meeting URL</label>
                <Input
                  value={eventForm.meetingUrl}
                  onChange={(e) => setEventForm({...eventForm, meetingUrl: e.target.value})}
                  placeholder="Zoom/Teams meeting URL..."
                />
              </div>
            </div>
          </div>
          <div className="flex space-x-2 mt-6">
            <Button onClick={handleCreateEvent}>Schedule Event</Button>
            <Button variant="outline" onClick={() => setShowCreateForm(false)}>Cancel</Button>
          </div>
        </Card>
      )}

      <Card className="p-6">
        <h3 className="text-lg font-semibold mb-4">Upcoming Events</h3>
        <div className="space-y-4">
          {events.map((event) => (
            <div key={event.id} className="flex items-center justify-between p-4 border rounded-lg">
              <div>
                <h4 className="font-medium">{event.title}</h4>
                <div className="flex items-center space-x-4 text-sm text-gray-600 mt-1">
                  <span>{event.date} at {event.time}</span>
                  <span>by {event.presenter}</span>
                  <Badge variant={event.status === 'scheduled' ? 'default' : 'secondary'}>
                    {event.status}
                  </Badge>
                </div>
                <div className="flex items-center space-x-2 mt-2">
                  <Users className="w-4 h-4" />
                  <span className="text-sm">{event.attendees}/{event.maxAttendees} registered</span>
                </div>
              </div>
              <div className="flex space-x-2">
                <Button size="sm" variant="outline">
                  <Edit className="w-4 h-4" />
                </Button>
                <Button size="sm" variant="outline">
                  View Details
                </Button>
                <Button size="sm" variant="outline">
                  <Trash2 className="w-4 h-4" />
                </Button>
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
};

export default LiveEventsManager;
