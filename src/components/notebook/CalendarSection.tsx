
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Calendar } from '@/components/ui/calendar';
import { Badge } from '@/components/ui/badge';
import { Plus, Trash2, Calendar as CalendarIcon } from 'lucide-react';

interface CalendarEvent {
  id: string;
  title: string;
  date: Date;
  type: 'interview' | 'meeting' | 'deadline';
  notes?: string;
}

interface CalendarSectionProps {
  selectedDate: Date | undefined;
  onDateSelect: (date: Date | undefined) => void;
  events: CalendarEvent[];
  newEventTitle: string;
  newEventType: 'interview' | 'meeting' | 'deadline';
  newEventNotes: string;
  onNewEventTitleChange: (title: string) => void;
  onNewEventTypeChange: (type: 'interview' | 'meeting' | 'deadline') => void;
  onNewEventNotesChange: (notes: string) => void;
  onAddEvent: () => void;
  onDeleteEvent: (id: string) => void;
}

export default function CalendarSection({
  selectedDate,
  onDateSelect,
  events,
  newEventTitle,
  newEventType,
  newEventNotes,
  onNewEventTitleChange,
  onNewEventTypeChange,
  onNewEventNotesChange,
  onAddEvent,
  onDeleteEvent
}: CalendarSectionProps) {
  const selectedDateEvents = selectedDate 
    ? events.filter(event => event.date.toDateString() === selectedDate.toDateString())
    : [];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <Card className="border-rose-200 bg-gradient-to-br from-rose-50 to-pink-50">
        <CardHeader>
          <CardTitle className="flex items-center text-rose-700">
            <CalendarIcon className="w-5 h-5 mr-2" />
            Calendar
          </CardTitle>
        </CardHeader>
        <CardContent>
          <Calendar
            mode="single"
            selected={selectedDate}
            onSelect={onDateSelect}
            className="rounded-md border border-rose-200"
          />
        </CardContent>
      </Card>

      <Card className="border-rose-200 bg-gradient-to-br from-rose-50 to-pink-50">
        <CardHeader>
          <CardTitle className="text-rose-700">Add Event</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Event Title *</label>
            <Input
              placeholder="Event title..."
              value={newEventTitle}
              onChange={(e) => onNewEventTitleChange(e.target.value)}
              className="w-full"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Event Type</label>
            <select
              value={newEventType}
              onChange={(e) => onNewEventTypeChange(e.target.value as any)}
              className="w-full p-2 border border-gray-300 rounded-md"
            >
              <option value="meeting">Meeting</option>
              <option value="interview">Interview</option>
              <option value="deadline">Deadline</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Notes</label>
            <Textarea
              placeholder="Additional notes..."
              value={newEventNotes}
              onChange={(e) => onNewEventNotesChange(e.target.value)}
              className="w-full"
            />
          </div>
          <Button 
            onClick={onAddEvent}
            disabled={!newEventTitle || !selectedDate}
            className="w-full bg-purple-600 hover:bg-purple-700"
          >
            <Plus className="w-4 h-4 mr-2" />
            Add Event
          </Button>

          {/* Events for selected date */}
          {selectedDate && (
            <div className="mt-6">
              <h4 className="font-medium text-gray-900 mb-3">
                Events for {selectedDate.toDateString()}
              </h4>
              {selectedDateEvents.map((event) => (
                <div key={event.id} className="p-3 bg-purple-50 rounded-lg border border-purple-200 mb-2">
                  <div className="flex justify-between items-start">
                    <div>
                      <h5 className="font-medium text-purple-900">{event.title}</h5>
                      <Badge variant="secondary" className="mt-1">{event.type}</Badge>
                      {event.notes && <p className="text-sm text-gray-600 mt-1">{event.notes}</p>}
                    </div>
                    <Button 
                      variant="ghost" 
                      size="sm"
                      onClick={() => onDeleteEvent(event.id)}
                      className="text-red-600 hover:text-red-800"
                    >
                      <Trash2 className="w-3 h-3" />
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
