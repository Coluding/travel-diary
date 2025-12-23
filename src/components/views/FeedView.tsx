import { useMemo, useState } from 'react';
import type { TravelEntry } from '../../lib/types';
import { EntryCard } from '../entry/EntryCard';
import { motion } from 'framer-motion';
import { Sparkles, RefreshCw } from 'lucide-react';
import { Button } from '../ui/Button';

interface FeedViewProps {
  entries: TravelEntry[];
  onEntryClick: (entry: TravelEntry) => void;
}

export function FeedView({ entries, onEntryClick }: FeedViewProps) {
  const [seed, setSeed] = useState(0);

  // Create a curated feed with highlights and random suggestions
  const feedItems = useMemo(() => {
    if (entries.length === 0) return [];

    const items: { entry: TravelEntry; type: 'highlight' | 'random' }[] = [];

    // Add highlights (entries with photos)
    const highlights = entries
      .filter(e => e.photos && e.photos.length > 0)
      .slice(0, 3);
    
    highlights.forEach(entry => {
      items.push({ entry, type: 'highlight' });
    });

    // Add random entries (seeded for consistency until refresh)
    const shuffled = [...entries].sort(() => {
      return Math.sin(seed) - 0.5;
    });

    const randomCount = Math.min(6, entries.length);
    shuffled.slice(0, randomCount).forEach(entry => {
      if (!items.find(item => item.entry.id === entry.id)) {
        items.push({ entry, type: 'random' });
      }
    });

    return items;
  }, [entries, seed]);

  const refreshFeed = () => {
    setSeed(prev => prev + 1);
  };

  if (entries.length === 0) {
    return (
      <div className="flex items-center justify-center h-full">
        <div className="text-center">
          <Sparkles className="w-16 h-16 mx-auto mb-4 text-primary-300" />
          <p className="text-primary-600 text-lg mb-2">Noch keine Einträge</p>
          <p className="text-primary-400 text-sm">Erstelle deinen ersten Reiseeintrag!</p>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8 flex items-center justify-between"
      >
        <div>
          <h1 className="text-3xl font-bold text-primary-900 mb-2 flex items-center gap-2">
            <Sparkles className="w-8 h-8 text-primary-500" />
            Entdecken
          </h1>
          <p className="text-primary-600">Highlights und zufällige Erinnerungen</p>
        </div>
        <Button
          variant="outline"
          size="sm"
          onClick={refreshFeed}
          className="flex items-center gap-2"
        >
          <RefreshCw className="w-4 h-4" />
          Aktualisieren
        </Button>
      </motion.div>

      {/* Feed Grid */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {feedItems.map((item, index) => (
          <motion.div
            key={`${item.entry.id}-${seed}`}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: index * 0.05 }}
            className="relative"
          >
            {item.type === 'highlight' && (
              <div className="absolute -top-2 -right-2 bg-gradient-to-r from-primary-500 to-primary-600 text-white px-3 py-1 rounded-full text-xs font-medium shadow-lg z-10">
                ⭐ Highlight
              </div>
            )}
            <EntryCard
              entry={item.entry}
              onClick={() => onEntryClick(item.entry)}
            />
          </motion.div>
        ))}
      </div>

      {/* Stats */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-4"
      >
        <div className="bg-white/80 backdrop-blur-sm border border-primary-200 rounded-xl p-4 text-center shadow-sm">
          <p className="text-3xl font-bold text-primary-600">{entries.length}</p>
          <p className="text-sm text-primary-600 mt-1">Einträge</p>
        </div>
        <div className="bg-white/80 backdrop-blur-sm border border-primary-200 rounded-xl p-4 text-center shadow-sm">
          <p className="text-3xl font-bold text-primary-600">
            {entries.filter(e => e.photos && e.photos.length > 0).length}
          </p>
          <p className="text-sm text-primary-600 mt-1">Mit Fotos</p>
        </div>
        <div className="bg-white/80 backdrop-blur-sm border border-primary-200 rounded-xl p-4 text-center shadow-sm">
          <p className="text-3xl font-bold text-primary-600">
            {new Set(entries.map(e => e.location_name)).size}
          </p>
          <p className="text-sm text-primary-600 mt-1">Orte</p>
        </div>
        <div className="bg-white/80 backdrop-blur-sm border border-primary-200 rounded-xl p-4 text-center shadow-sm">
          <p className="text-3xl font-bold text-primary-600">
            {entries.reduce((sum, e) => sum + (e.photos?.length || 0), 0)}
          </p>
          <p className="text-sm text-primary-600 mt-1">Fotos</p>
        </div>
      </motion.div>
    </div>
  );
}

