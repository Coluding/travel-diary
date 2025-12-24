import { useState, useMemo } from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { AppLayout } from './components/layout/AppLayout';
import { MapView } from './components/views/MapView';
import { TimelineView } from './components/views/TimelineView';
import { RecentView } from './components/views/RecentView';
import { FeedView } from './components/views/FeedView';
import { Modal } from './components/ui/Modal';
import { EntryForm } from './components/entry/EntryForm';
import { EntryDetail } from './components/entry/EntryDetail';
import { UserFilter } from './components/ui/UserFilter';
import { JourneyFilter } from './components/ui/JourneyFilter';
import { JourneyManager } from './components/journey/JourneyManager';
import { AIPanel } from './components/ai/AIPanel';
import { Slideshow } from './components/slideshow/Slideshow';
import { useEntries, useCreateEntry, useDeleteEntry } from './hooks/useEntries';
import { useJourneys } from './hooks/useJourneys';
import type { ViewType, TravelEntry, NewTravelEntry } from './lib/types';
import { AnimatePresence, motion } from 'framer-motion';
import { Play } from 'lucide-react';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 1000 * 60 * 5, // 5 minutes
      refetchOnWindowFocus: false,
    },
  },
});

function AppContent() {
  const [currentView, setCurrentView] = useState<ViewType>('recent');
  const [isNewEntryModalOpen, setIsNewEntryModalOpen] = useState(false);
  const [isJourneyManagerOpen, setIsJourneyManagerOpen] = useState(false);
  const [isAIPanelOpen, setIsAIPanelOpen] = useState(false);
  const [selectedEntry, setSelectedEntry] = useState<TravelEntry | null>(null);
  const [selectedUserId, setSelectedUserId] = useState<string | null>(null);
  const [selectedJourneyId, setSelectedJourneyId] = useState<string | null>(null);
  const [isSlideshowOpen, setIsSlideshowOpen] = useState(false);

  const { data: entries = [], isLoading } = useEntries();
  const { data: journeys = [] } = useJourneys();
  const createEntry = useCreateEntry();
  const deleteEntry = useDeleteEntry();

  // Filter entries by selected user and journey
  const filteredEntries = useMemo(() => {
    let filtered = entries;

    if (selectedUserId !== null) {
      filtered = filtered.filter(entry => entry.user_id === selectedUserId);
    }

    if (selectedJourneyId !== null) {
      filtered = filtered.filter(entry => entry.journey_id === selectedJourneyId);
    }

    return filtered;
  }, [entries, selectedUserId, selectedJourneyId]);

  const handleCreateEntry = async (newEntry: NewTravelEntry) => {
    try {
      await createEntry.mutateAsync(newEntry);
      setIsNewEntryModalOpen(false);
    } catch (error) {
      console.error('Error creating entry:', error);
    }
  };

  const handleDeleteEntry = async (id: string) => {
    try {
      await deleteEntry.mutateAsync(id);
      setSelectedEntry(null);
    } catch (error) {
      console.error('Error deleting entry:', error);
      alert('Fehler beim Löschen des Eintrags');
    }
  };

  const handleEntryClick = (entry: TravelEntry) => {
    setSelectedEntry(entry);
  };

  const renderView = () => {
    if (isLoading) {
      return (
        <div className="flex items-center justify-center h-[calc(100vh-145px)]">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600 mx-auto mb-4" />
            <p className="text-primary-600">Lade Einträge...</p>
          </div>
        </div>
      );
    }

    return (
      <div>
        {/* Filters and Slideshow Button */}
        <div className="max-w-7xl mx-auto px-4 pt-4 flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-4">
            <UserFilter
              selectedUserId={selectedUserId}
              onUserChange={setSelectedUserId}
            />
            <JourneyFilter
              selectedJourneyId={selectedJourneyId}
              onJourneyChange={setSelectedJourneyId}
            />
          </div>
          <button
            onClick={() => setIsSlideshowOpen(true)}
            className="flex items-center gap-2 px-4 py-2 bg-primary-600 text-white rounded-full hover:bg-primary-700 transition-colors shadow-md hover:shadow-lg font-medium"
          >
            <Play className="w-4 h-4" />
            Diashow
          </button>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={`${currentView}-${selectedUserId}-${selectedJourneyId}`}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className={currentView === 'map' ? 'h-[calc(100vh-200px)]' : ''}
          >
            {currentView === 'map' && (
              <MapView entries={filteredEntries} onEntryClick={handleEntryClick} />
            )}
            {currentView === 'timeline' && (
              <TimelineView entries={filteredEntries} onEntryClick={handleEntryClick} />
            )}
            {currentView === 'recent' && (
              <RecentView entries={filteredEntries} onEntryClick={handleEntryClick} />
            )}
            {currentView === 'feed' && (
              <FeedView entries={filteredEntries} onEntryClick={handleEntryClick} />
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    );
  };

  return (
    <AppLayout
      currentView={currentView}
      onViewChange={setCurrentView}
      onNewEntry={() => setIsNewEntryModalOpen(true)}
      onManageJourneys={() => setIsJourneyManagerOpen(true)}
      onOpenAI={() => setIsAIPanelOpen(true)}
    >
      {renderView()}

      {/* AI Panel */}
      <AIPanel
        isOpen={isAIPanelOpen}
        onClose={() => setIsAIPanelOpen(false)}
        entries={entries}
        journeys={journeys}
      />

      {/* Journey Manager Modal */}
      <Modal
        isOpen={isJourneyManagerOpen}
        onClose={() => setIsJourneyManagerOpen(false)}
        title="Reisen verwalten"
        size="lg"
      >
        <div className="p-6">
          <JourneyManager />
        </div>
      </Modal>

      {/* New Entry Modal */}
      <Modal
        isOpen={isNewEntryModalOpen}
        onClose={() => setIsNewEntryModalOpen(false)}
        title="Neuer Reiseeintrag"
        size="lg"
      >
        <EntryForm
          onSubmit={handleCreateEntry}
          onCancel={() => setIsNewEntryModalOpen(false)}
          isSubmitting={createEntry.isPending}
        />
      </Modal>

      {/* Entry Detail Modal */}
      <Modal
        isOpen={!!selectedEntry}
        onClose={() => setSelectedEntry(null)}
        size="xl"
      >
        {selectedEntry && (
          <EntryDetail
            entry={selectedEntry}
            onDelete={handleDeleteEntry}
          />
        )}
      </Modal>

      {/* Slideshow */}
      {isSlideshowOpen && (
        <Slideshow
          entries={filteredEntries}
          onClose={() => setIsSlideshowOpen(false)}
        />
      )}
    </AppLayout>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <AppContent />
    </QueryClientProvider>
  );
}

export default App;
