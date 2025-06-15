
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  Plus, 
  Calendar as CalendarIcon, 
  StickyNote 
} from 'lucide-react';

interface NotebookEntry {
  id: string;
  type: 'link' | 'note' | 'interview' | 'reminder';
  title: string;
  content: string;
  date: Date;
}

interface CalendarEvent {
  id: string;
  title: string;
  date: Date;
  type: 'interview' | 'meeting' | 'deadline';
}

interface NotebookOverviewProps {
  entries: NotebookEntry[];
  todaysEvents: CalendarEvent[];
  onAddFirstEntry: () => void;
  getTypeIcon: (type: string) => any;
  getTypeColor: (type: string) => string;
  filterEntriesByType: (type: string) => NotebookEntry[];
}

export default function NotebookOverview({
  entries,
  todaysEvents,
  onAddFirstEntry,
  getTypeIcon,
  getTypeColor,
  filterEntriesByType
}: NotebookOverviewProps) {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <div className="lg:col-span-2 space-y-6">
        {/* Quick Stats with different colors */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <Card className="p-4 bg-gradient-to-br from-blue-50 to-blue-100 border-blue-200">
            <div className="text-center">
              <div className="text-2xl font-bold text-blue-600">{filterEntriesByType('link').length}</div>
              <div className="text-sm text-blue-800">Saved Links</div>
            </div>
          </Card>
          <Card className="p-4 bg-gradient-to-br from-green-50 to-green-100 border-green-200">
            <div className="text-center">
              <div className="text-2xl font-bold text-green-600">{filterEntriesByType('note').length}</div>
              <div className="text-sm text-green-800">Notes</div>
            </div>
          </Card>
          <Card className="p-4 bg-gradient-to-br from-purple-50 to-purple-100 border-purple-200">
            <div className="text-center">
              <div className="text-2xl font-bold text-purple-600">{filterEntriesByType('interview').length}</div>
              <div className="text-sm text-purple-800">Interviews</div>
            </div>
          </Card>
          <Card className="p-4 bg-gradient-to-br from-orange-50 to-orange-100 border-orange-200">
            <div className="text-center">
              <div className="text-2xl font-bold text-orange-600">{filterEntriesByType('reminder').length}</div>
              <div className="text-sm text-orange-800">Reminders</div>
            </div>
          </Card>
        </div>

        {/* Recent Entries */}
        <Card className="border-slate-200 bg-gradient-to-br from-slate-50 to-gray-50">
          <CardHeader>
            <CardTitle className="flex items-center text-slate-700">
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
                <Button onClick={onAddFirstEntry} className="bg-green-600 hover:bg-green-700">
                  <Plus className="w-4 h-4 mr-2" />
                  Add First Entry
                </Button>
              </div>
            ) : (
              <div className="space-y-3">
                {entries.slice(0, 5).map((entry) => {
                  const Icon = getTypeIcon(entry.type);
                  return (
                    <div key={entry.id} className="flex items-center justify-between p-3 bg-white rounded-lg border border-gray-200 shadow-sm">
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

      {/* Today's Events with rose color theme */}
      <Card className="border-rose-200 bg-gradient-to-br from-rose-50 to-pink-50">
        <CardHeader>
          <CardTitle className="flex items-center text-rose-700">
            <CalendarIcon className="w-5 h-5 mr-2" />
            Today's Events
          </CardTitle>
        </CardHeader>
        <CardContent>
          {todaysEvents.length === 0 ? (
            <div className="text-center py-4">
              <CalendarIcon className="w-8 h-8 text-rose-400 mx-auto mb-2" />
              <p className="text-rose-600">No events today</p>
            </div>
          ) : (
            <div className="space-y-3">
              {todaysEvents.map((event) => (
                <div key={event.id} className="p-3 bg-white rounded-lg border border-rose-200">
                  <h4 className="font-medium text-rose-900">{event.title}</h4>
                  <Badge variant="secondary" className="mt-1 bg-rose-100 text-rose-800">{event.type}</Badge>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
