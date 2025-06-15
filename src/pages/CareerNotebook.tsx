
import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Calendar } from '@/components/ui/calendar';
import { Badge } from '@/components/ui/badge';
import { 
  Plus, 
  Calendar as CalendarIcon, 
  Link as LinkIcon, 
  StickyNote, 
  Video, 
  Bell,
  Edit,
  Trash2,
  ExternalLink
} from 'lucide-react';

interface NotebookEntry {
  id: string;
  type: 'link' | 'note' | 'interview' | 'reminder';
  title: string;
  content: string;
  date: Date;
  dueDate?: Date;
  priority?: 'low' | 'medium' | 'high';
}

interface CalendarEvent {
  id: string;
  title: string;
  date: Date;
  type: 'interview' | 'meeting' | 'deadline';
  notes?: string;
}

const CareerNotebook = () => {
  const [entries, setEntries] = useState<NotebookEntry[]>([]);
  const [events, setEvents] = useState<CalendarEvent[]>([]);
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(new Date());
  const [activeTab, setActiveTab] = useState<'overview' | 'links' | 'notes' | 'interviews' | 'reminders' | 'calendar'>('overview');
  
  // Form states
  const [newTitle, setNewTitle] = useState('');
  const [newContent, setNewContent] = useState('');
  const [newEventTitle, setNewEventTitle] = useState('');
  const [newEventType, setNewEventType] = useState<'interview' | 'meeting' | 'deadline'>('meeting');

  const addEntry = (type: NotebookEntry['type']) => {
    if (!newTitle || !newContent) return;
    
    const entry: NotebookEntry = {
      id: Date.now().toString(),
      type,
      title: newTitle,
      content: newContent,
      date: new Date(),
      priority: 'medium'
    };
    
    setEntries([entry, ...entries]);
    setNewTitle('');
    setNewContent('');
  };

  const addEvent = () => {
    if (!newEventTitle || !selectedDate) return;
    
    const event: CalendarEvent = {
      id: Date.now().toString(),
      title: newEventTitle,
      date: selectedDate,
      type: newEventType
    };
    
    setEvents([event, ...events]);
    setNewEventTitle('');
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'link': return LinkIcon;
      case 'note': return StickyNote;
      case 'interview': return Video;
      case 'reminder': return Bell;
      default: return StickyNote;
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'link': return 'bg-blue-100 text-blue-800';
      case 'note': return 'bg-green-100 text-green-800';
      case 'interview': return 'bg-purple-100 text-purple-800';
      case 'reminder': return 'bg-orange-100 text-orange-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const filterEntriesByType = (type: string) => entries.filter(entry => entry.type === type);

  const todaysEvents = events.filter(event => 
    event.date.toDateString() === new Date().toDateString()
  );

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      <div className="bg-gradient-to-r from-indigo-50 to-purple-50 rounded-lg p-6 border border-indigo-100">
        <h1 className="text-3xl font-light text-gray-900 mb-2">My Career Notebook</h1>
        <p className="text-gray-600">Organize your career journey with notes, links, interviews, and reminders</p>
      </div>

      {/* Tab Navigation */}
      <div className="flex space-x-1 bg-gray-100 p-1 rounded-lg">
        {[
          { key: 'overview', label: 'Overview' },
          { key: 'links', label: 'Links' },
          { key: 'notes', label: 'Notes' },
          { key: 'interviews', label: 'Interviews' },
          { key: 'reminders', label: 'Reminders' },
          { key: 'calendar', label: 'Calendar' }
        ].map((tab) => (
          <button
            key={tab.key}
            onClick={() => setActiveTab(tab.key as any)}
            className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
              activeTab === tab.key
                ? 'bg-white text-gray-900 shadow-sm'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Overview Tab */}
      {activeTab === 'overview' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-6">
            {/* Quick Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <Card className="p-4">
                <div className="text-center">
                  <div className="text-2xl font-bold text-blue-600">{filterEntriesByType('link').length}</div>
                  <div className="text-sm text-gray-600">Saved Links</div>
                </div>
              </Card>
              <Card className="p-4">
                <div className="text-center">
                  <div className="text-2xl font-bold text-green-600">{filterEntriesByType('note').length}</div>
                  <div className="text-sm text-gray-600">Notes</div>
                </div>
              </Card>
              <Card className="p-4">
                <div className="text-center">
                  <div className="text-2xl font-bold text-purple-600">{filterEntriesByType('interview').length}</div>
                  <div className="text-sm text-gray-600">Interviews</div>
                </div>
              </Card>
              <Card className="p-4">
                <div className="text-center">
                  <div className="text-2xl font-bold text-orange-600">{filterEntriesByType('reminder').length}</div>
                  <div className="text-sm text-gray-600">Reminders</div>
                </div>
              </Card>
            </div>

            {/* Recent Entries */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <StickyNote className="w-5 h-5 mr-2" />
                  Recent Entries
                </CardTitle>
              </CardHeader>
              <CardContent>
                {entries.length === 0 ? (
                  <div className="text-center py-8">
                    <StickyNote className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                    <h3 className="text-lg font-medium text-gray-900 mb-2">No entries yet</h3>
                    <p className="text-gray-600 mb-4">Start building your career notebook by adding your first entry</p>
                    <Button onClick={() => setActiveTab('notes')} className="bg-blue-600 hover:bg-blue-700">
                      <Plus className="w-4 h-4 mr-2" />
                      Add First Entry
                    </Button>
                  </div>
                ) : (
                  <div className="space-y-3">
                    {entries.slice(0, 5).map((entry) => {
                      const Icon = getTypeIcon(entry.type);
                      return (
                        <div key={entry.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                          <div className="flex items-center space-x-3">
                            <Icon className="w-5 h-5 text-gray-600" />
                            <div>
                              <h4 className="font-medium text-gray-900">{entry.title}</h4>
                              <p className="text-sm text-gray-600">{entry.content.substring(0, 60)}...</p>
                            </div>
                          </div>
                          <Badge className={getTypeColor(entry.type)}>
                            {entry.type}
                          </Badge>
                        </div>
                      );
                    })}
                  </div>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Today's Events */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <CalendarIcon className="w-5 h-5 mr-2" />
                Today's Events
              </CardTitle>
            </CardHeader>
            <CardContent>
              {todaysEvents.length === 0 ? (
                <div className="text-center py-4">
                  <CalendarIcon className="w-8 h-8 text-gray-400 mx-auto mb-2" />
                  <p className="text-gray-600">No events today</p>
                </div>
              ) : (
                <div className="space-y-3">
                  {todaysEvents.map((event) => (
                    <div key={event.id} className="p-3 bg-blue-50 rounded-lg border border-blue-200">
                      <h4 className="font-medium text-blue-900">{event.title}</h4>
                      <Badge variant="secondary">{event.type}</Badge>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      )}

      {/* Links Tab */}
      {activeTab === 'links' && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center justify-between">
              <span className="flex items-center">
                <LinkIcon className="w-5 h-5 mr-2" />
                Saved Links
              </span>
              <Button 
                onClick={() => addEntry('link')}
                disabled={!newTitle || !newContent}
                className="bg-blue-600 hover:bg-blue-700"
              >
                <Plus className="w-4 h-4 mr-2" />
                Save Link
              </Button>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Input
                placeholder="Link title..."
                value={newTitle}
                onChange={(e) => setNewTitle(e.target.value)}
              />
              <Input
                placeholder="URL..."
                value={newContent}
                onChange={(e) => setNewContent(e.target.value)}
              />
            </div>
            
            <div className="space-y-3">
              {filterEntriesByType('link').map((entry) => (
                <div key={entry.id} className="flex items-center justify-between p-4 bg-blue-50 rounded-lg border border-blue-200">
                  <div>
                    <h4 className="font-medium text-blue-900">{entry.title}</h4>
                    <a 
                      href={entry.content} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="text-blue-600 hover:underline flex items-center"
                    >
                      {entry.content}
                      <ExternalLink className="w-3 h-3 ml-1" />
                    </a>
                  </div>
                  <Button variant="ghost" size="sm">
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Notes Tab */}
      {activeTab === 'notes' && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center justify-between">
              <span className="flex items-center">
                <StickyNote className="w-5 h-5 mr-2" />
                Notes
              </span>
              <Button 
                onClick={() => addEntry('note')}
                disabled={!newTitle || !newContent}
                className="bg-green-600 hover:bg-green-700"
              >
                <Plus className="w-4 h-4 mr-2" />
                Add Note
              </Button>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-4">
              <Input
                placeholder="Note title..."
                value={newTitle}
                onChange={(e) => setNewTitle(e.target.value)}
              />
              <Textarea
                placeholder="Write your note here..."
                value={newContent}
                onChange={(e) => setNewContent(e.target.value)}
                className="min-h-32"
              />
            </div>
            
            <div className="space-y-3">
              {filterEntriesByType('note').map((entry) => (
                <div key={entry.id} className="p-4 bg-green-50 rounded-lg border border-green-200">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <h4 className="font-medium text-green-900 mb-2">{entry.title}</h4>
                      <p className="text-green-800">{entry.content}</p>
                      <p className="text-sm text-green-600 mt-2">{entry.date.toLocaleDateString()}</p>
                    </div>
                    <div className="flex space-x-2">
                      <Button variant="ghost" size="sm">
                        <Edit className="w-4 h-4" />
                      </Button>
                      <Button variant="ghost" size="sm">
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Calendar Tab */}
      {activeTab === 'calendar' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <CalendarIcon className="w-5 h-5 mr-2" />
                Calendar
              </CardTitle>
            </CardHeader>
            <CardContent>
              <Calendar
                mode="single"
                selected={selectedDate}
                onSelect={setSelectedDate}
                className="rounded-md border"
              />
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Add Event</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <Input
                placeholder="Event title..."
                value={newEventTitle}
                onChange={(e) => setNewEventTitle(e.target.value)}
              />
              <select
                value={newEventType}
                onChange={(e) => setNewEventType(e.target.value as any)}
                className="w-full p-2 border border-gray-300 rounded-md"
              >
                <option value="meeting">Meeting</option>
                <option value="interview">Interview</option>
                <option value="deadline">Deadline</option>
              </select>
              <Button 
                onClick={addEvent}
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
                  {events
                    .filter(event => event.date.toDateString() === selectedDate.toDateString())
                    .map((event) => (
                      <div key={event.id} className="p-3 bg-purple-50 rounded-lg border border-purple-200 mb-2">
                        <h5 className="font-medium text-purple-900">{event.title}</h5>
                        <Badge variant="secondary">{event.type}</Badge>
                      </div>
                    ))
                  }
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
};

export default CareerNotebook;
