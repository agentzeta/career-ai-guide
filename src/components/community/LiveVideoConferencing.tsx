
import React, { useState, useEffect } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { 
  Video, 
  Calendar, 
  Users, 
  Clock, 
  ExternalLink,
  Plus,
  Settings,
  Mic,
  MicOff,
  VideoOff
} from 'lucide-react';
import { supabase } from '@/integrations/supabase/client';
import { useToast } from '@/hooks/use-toast';

interface LiveEvent {
  id: string;
  title: string;
  description: string;
  presenter_name: string;
  presenter_bio: string;
  event_type: 'webinar' | 'conference' | 'workshop' | 'meetup';
  scheduled_at: string;
  duration_minutes: number;
  max_attendees: number;
  registration_required: boolean;
  meeting_url: string;
  meeting_id: string;
  status: 'scheduled' | 'live' | 'completed' | 'cancelled';
}

const LiveVideoConferencing = () => {
  const [events, setEvents] = useState<LiveEvent[]>([]);
  const [loading, setLoading] = useState(true);
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [newEvent, setNewEvent] = useState({
    title: '',
    description: '',
    presenter_name: '',
    event_type: 'webinar' as const,
    scheduled_at: '',
    duration_minutes: 60
  });
  const { toast } = useToast();

  useEffect(() => {
    fetchEvents();
  }, []);

  const fetchEvents = async () => {
    try {
      const { data, error } = await supabase
        .from('live_events')
        .select('*')
        .order('scheduled_at', { ascending: true });

      if (error) throw error;
      
      // Type cast the data to match our interface
      const typedEvents = (data || []).map(event => ({
        ...event,
        event_type: event.event_type as 'webinar' | 'conference' | 'workshop' | 'meetup',
        status: event.status as 'scheduled' | 'live' | 'completed' | 'cancelled'
      }));
      
      setEvents(typedEvents);
    } catch (error) {
      console.error('Error fetching events:', error);
      toast({
        title: "Error",
        description: "Failed to load events",
        variant: "destructive"
      });
    } finally {
      setLoading(false);
    }
  };

  const createEvent = async () => {
    try {
      const { data, error } = await supabase
        .from('live_events')
        .insert([{
          ...newEvent,
          meeting_url: `https://meet.example.com/${Date.now()}`,
          meeting_id: `meeting_${Date.now()}`,
          created_by: (await supabase.auth.getUser()).data.user?.id
        }])
        .select()
        .single();

      if (error) throw error;

      // Type cast the returned data
      const typedEvent = {
        ...data,
        event_type: data.event_type as 'webinar' | 'conference' | 'workshop' | 'meetup',
        status: data.status as 'scheduled' | 'live' | 'completed' | 'cancelled'
      };

      setEvents([...events, typedEvent]);
      setShowCreateForm(false);
      setNewEvent({
        title: '',
        description: '',
        presenter_name: '',
        event_type: 'webinar',
        scheduled_at: '',
        duration_minutes: 60
      });

      toast({
        title: "Success",
        description: "Event created successfully"
      });
    } catch (error) {
      console.error('Error creating event:', error);
      toast({
        title: "Error",
        description: "Failed to create event",
        variant: "destructive"
      });
    }
  };

  const joinEvent = (event: LiveEvent) => {
    if (event.meeting_url) {
      window.open(event.meeting_url, '_blank');
    } else {
      toast({
        title: "Coming Soon",
        description: "Video conferencing integration will be available soon"
      });
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'live': return 'bg-red-500 text-white';
      case 'scheduled': return 'bg-blue-500 text-white';
      case 'completed': return 'bg-gray-500 text-white';
      case 'cancelled': return 'bg-yellow-500 text-black';
      default: return 'bg-gray-500 text-white';
    }
  };

  const getEventTypeColor = (type: string) => {
    switch (type) {
      case 'webinar': return 'bg-purple-100 text-purple-700';
      case 'conference': return 'bg-blue-100 text-blue-700';
      case 'workshop': return 'bg-green-100 text-green-700';
      case 'meetup': return 'bg-orange-100 text-orange-700';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  if (loading) {
    return (
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {[...Array(6)].map((_, i) => (
          <Card key={i} className="p-6 animate-pulse">
            <div className="h-4 bg-gray-200 rounded mb-4"></div>
            <div className="h-3 bg-gray-200 rounded mb-2"></div>
            <div className="h-3 bg-gray-200 rounded"></div>
          </Card>
        ))}
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold">Live Events & Webinars</h2>
        <Button onClick={() => setShowCreateForm(true)}>
          <Plus className="w-4 h-4 mr-2" />
          Create Event
        </Button>
      </div>

      {showCreateForm && (
        <Card className="p-6">
          <h3 className="text-lg font-semibold mb-4">Create New Event</h3>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-2">Event Title</label>
              <Input
                value={newEvent.title}
                onChange={(e) => setNewEvent({...newEvent, title: e.target.value})}
                placeholder="Enter event title"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Description</label>
              <Textarea
                value={newEvent.description}
                onChange={(e) => setNewEvent({...newEvent, description: e.target.value})}
                placeholder="Event description"
              />
            </div>
            <div className="grid gap-4 md:grid-cols-2">
              <div>
                <label className="block text-sm font-medium mb-2">Presenter Name</label>
                <Input
                  value={newEvent.presenter_name}
                  onChange={(e) => setNewEvent({...newEvent, presenter_name: e.target.value})}
                  placeholder="Presenter name"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Event Type</label>
                <select
                  value={newEvent.event_type}
                  onChange={(e) => setNewEvent({...newEvent, event_type: e.target.value as any})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="webinar">Webinar</option>
                  <option value="conference">Conference</option>
                  <option value="workshop">Workshop</option>
                  <option value="meetup">Meetup</option>
                </select>
              </div>
            </div>
            <div className="grid gap-4 md:grid-cols-2">
              <div>
                <label className="block text-sm font-medium mb-2">Scheduled Time</label>
                <Input
                  type="datetime-local"
                  value={newEvent.scheduled_at}
                  onChange={(e) => setNewEvent({...newEvent, scheduled_at: e.target.value})}
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Duration (minutes)</label>
                <Input
                  type="number"
                  value={newEvent.duration_minutes}
                  onChange={(e) => setNewEvent({...newEvent, duration_minutes: parseInt(e.target.value)})}
                />
              </div>
            </div>
            <div className="flex gap-4">
              <Button onClick={createEvent}>Create Event</Button>
              <Button variant="outline" onClick={() => setShowCreateForm(false)}>Cancel</Button>
            </div>
          </div>
        </Card>
      )}

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {events.map((event) => (
          <Card key={event.id} className="overflow-hidden">
            <div className="p-6">
              <div className="flex items-center justify-between mb-3">
                <Badge className={getEventTypeColor(event.event_type)}>
                  {event.event_type}
                </Badge>
                <Badge className={getStatusColor(event.status)}>
                  {event.status}
                </Badge>
              </div>
              
              <h3 className="text-xl font-semibold mb-2">{event.title}</h3>
              <p className="text-gray-600 mb-4 line-clamp-3">{event.description}</p>
              
              <div className="space-y-2 text-sm text-gray-500 mb-4">
                <div className="flex items-center">
                  <Users className="w-4 h-4 mr-2" />
                  {event.presenter_name}
                </div>
                <div className="flex items-center">
                  <Calendar className="w-4 h-4 mr-2" />
                  {new Date(event.scheduled_at).toLocaleDateString()}
                </div>
                <div className="flex items-center">
                  <Clock className="w-4 h-4 mr-2" />
                  {event.duration_minutes} minutes
                </div>
              </div>
              
              <div className="flex gap-2">
                {event.status === 'live' && (
                  <Button onClick={() => joinEvent(event)} className="flex-1 bg-red-500 hover:bg-red-600">
                    <Video className="w-4 h-4 mr-2" />
                    Join Live
                  </Button>
                )}
                {event.status === 'scheduled' && (
                  <Button variant="outline" className="flex-1">
                    <Calendar className="w-4 h-4 mr-2" />
                    Register
                  </Button>
                )}
                {event.status === 'completed' && (
                  <Button variant="outline" className="flex-1">
                    <ExternalLink className="w-4 h-4 mr-2" />
                    View Recording
                  </Button>
                )}
              </div>
            </div>
          </Card>
        ))}
      </div>

      {events.length === 0 && (
        <div className="text-center py-12">
          <Video className="w-16 h-16 mx-auto text-gray-400 mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">No events scheduled</h3>
          <p className="text-gray-600">Create your first live event or webinar</p>
        </div>
      )}
    </div>
  );
};

export default LiveVideoConferencing;
