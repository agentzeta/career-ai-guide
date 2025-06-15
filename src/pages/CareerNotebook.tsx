
import React, { useState } from 'react';
import { 
  Link as LinkIcon, 
  StickyNote, 
  Video, 
  Bell
} from 'lucide-react';
import NotebookHeader from '@/components/notebook/NotebookHeader';
import NotebookNavigation from '@/components/notebook/NotebookNavigation';
import NotebookOverview from '@/components/notebook/NotebookOverview';
import NotebookEntryForm from '@/components/notebook/NotebookEntryForm';
import NotebookSection from '@/components/notebook/NotebookSection';
import CalendarSection from '@/components/notebook/CalendarSection';

interface NotebookEntry {
  id: string;
  type: 'link' | 'note' | 'interview' | 'reminder';
  title: string;
  content: string;
  date: Date;
  dueDate?: Date;
  priority?: 'low' | 'medium' | 'high';
  url?: string;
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
  const [showAddForm, setShowAddForm] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    content: '',
    url: '',
    notes: '',
    priority: 'medium' as 'low' | 'medium' | 'high'
  });

  const [newEventTitle, setNewEventTitle] = useState('');
  const [newEventType, setNewEventType] = useState<'interview' | 'meeting' | 'deadline'>('meeting');
  const [newEventNotes, setNewEventNotes] = useState('');

  const addEntry = (type: NotebookEntry['type']) => {
    if (!formData.title || (!formData.content && !formData.url)) return;
    
    const entry: NotebookEntry = {
      id: Date.now().toString(),
      type,
      title: formData.title,
      content: formData.content || formData.url,
      url: type === 'link' ? formData.url : undefined,
      date: new Date(),
      priority: formData.priority
    };
    
    setEntries([entry, ...entries]);
    resetForm();
  };

  const addEvent = () => {
    if (!newEventTitle || !selectedDate) return;
    
    const event: CalendarEvent = {
      id: Date.now().toString(),
      title: newEventTitle,
      date: selectedDate,
      type: newEventType,
      notes: newEventNotes
    };
    
    setEvents([event, ...events]);
    setNewEventTitle('');
    setNewEventNotes('');
  };

  const deleteEntry = (id: string) => {
    setEntries(entries.filter(entry => entry.id !== id));
  };

  const deleteEvent = (id: string) => {
    setEvents(events.filter(event => event.id !== id));
  };

  const resetForm = () => {
    setFormData({
      title: '',
      content: '',
      url: '',
      notes: '',
      priority: 'medium'
    });
    setShowAddForm(false);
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
      <NotebookHeader />

      <NotebookNavigation activeTab={activeTab} onTabChange={setActiveTab} />

      {/* Overview Tab */}
      {activeTab === 'overview' && (
        <NotebookOverview
          entries={entries}
          todaysEvents={todaysEvents}
          onAddFirstEntry={() => setActiveTab('notes')}
          getTypeIcon={getTypeIcon}
          getTypeColor={getTypeColor}
          filterEntriesByType={filterEntriesByType}
        />
      )}

      {/* Links Tab */}
      {activeTab === 'links' && (
        <div className="space-y-6">
          {showAddForm && (
            <NotebookEntryForm
              type="link"
              formData={formData}
              onFormDataChange={setFormData}
              onSubmit={() => addEntry('link')}
              onCancel={resetForm}
            />
          )}
          
          <NotebookSection
            type="link"
            title="Saved Links"
            icon={LinkIcon}
            entries={filterEntriesByType('link')}
            onAdd={() => setShowAddForm(true)}
            onDelete={deleteEntry}
            bgColor="from-blue-50 to-blue-100"
            borderColor="border-blue-200"
            textColor="text-blue-900"
            buttonColor="bg-blue-600 hover:bg-blue-700"
          />
        </div>
      )}

      {/* Notes Tab */}
      {activeTab === 'notes' && (
        <div className="space-y-6">
          {showAddForm && (
            <NotebookEntryForm
              type="note"
              formData={formData}
              onFormDataChange={setFormData}
              onSubmit={() => addEntry('note')}
              onCancel={resetForm}
            />
          )}
          
          <NotebookSection
            type="note"
            title="Notes"
            icon={StickyNote}
            entries={filterEntriesByType('note')}
            onAdd={() => setShowAddForm(true)}
            onDelete={deleteEntry}
            bgColor="from-green-50 to-green-100"
            borderColor="border-green-200"
            textColor="text-green-900"
            buttonColor="bg-green-600 hover:bg-green-700"
          />
        </div>
      )}

      {/* Interviews Tab */}
      {activeTab === 'interviews' && (
        <div className="space-y-6">
          {showAddForm && (
            <NotebookEntryForm
              type="interview"
              formData={formData}
              onFormDataChange={setFormData}
              onSubmit={() => addEntry('interview')}
              onCancel={resetForm}
            />
          )}
          
          <NotebookSection
            type="interview"
            title="Interview Notes"
            icon={Video}
            entries={filterEntriesByType('interview')}
            onAdd={() => setShowAddForm(true)}
            onDelete={deleteEntry}
            bgColor="from-purple-50 to-purple-100"
            borderColor="border-purple-200"
            textColor="text-purple-900"
            buttonColor="bg-purple-600 hover:bg-purple-700"
          />
        </div>
      )}

      {/* Reminders Tab */}
      {activeTab === 'reminders' && (
        <div className="space-y-6">
          {showAddForm && (
            <NotebookEntryForm
              type="reminder"
              formData={formData}
              onFormDataChange={setFormData}
              onSubmit={() => addEntry('reminder')}
              onCancel={resetForm}
            />
          )}
          
          <NotebookSection
            type="reminder"
            title="Reminders"
            icon={Bell}
            entries={filterEntriesByType('reminder')}
            onAdd={() => setShowAddForm(true)}
            onDelete={deleteEntry}
            bgColor="from-orange-50 to-orange-100"
            borderColor="border-orange-200"
            textColor="text-orange-900"
            buttonColor="bg-orange-600 hover:bg-orange-700"
          />
        </div>
      )}

      {/* Calendar Tab */}
      {activeTab === 'calendar' && (
        <CalendarSection
          selectedDate={selectedDate}
          onDateSelect={setSelectedDate}
          events={events}
          newEventTitle={newEventTitle}
          newEventType={newEventType}
          newEventNotes={newEventNotes}
          onNewEventTitleChange={setNewEventTitle}
          onNewEventTypeChange={setNewEventType}
          onNewEventNotesChange={setNewEventNotes}
          onAddEvent={addEvent}
          onDeleteEvent={deleteEvent}
        />
      )}
    </div>
  );
};

export default CareerNotebook;
