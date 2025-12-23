import type { TravelEntry } from '../../lib/types';
import { EntryCard } from '../entry/EntryCard';
import { motion } from 'framer-motion';
import { Clock } from 'lucide-react';

interface RecentViewProps {
  entries: TravelEntry[];
  onEntryClick: (entry: TravelEntry) => void;
}

export function RecentView({ entries, onEntryClick }: RecentViewProps) {
  // Get the most recent entries (already sorted by date in the hook)
  const recentEntries = entries.slice(0, 12);

  if (entries.length === 0) {
    return (
      <div className="flex items-center justify-center h-full">
        <div className="text-center">
          <Clock className="w-16 h-16 mx-auto mb-4 text-primary-300" />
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
        className="mb-8"
      >
        <h1 className="text-3xl font-bold text-primary-900 mb-2">Neueste Einträge</h1>
        <p className="text-primary-600">Deine letzten Reiseerlebnisse</p>
      </motion.div>

      {/* Featured Entry (Most Recent) */}
      {recentEntries.length > 0 && (
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.1 }}
          className="mb-8"
        >
          <div className="relative">
            <div className="absolute -top-3 -left-3 bg-primary-600 text-white px-3 py-1 rounded-full text-sm font-medium shadow-lg z-10">
              Neueste
            </div>
            <div className="grid md:grid-cols-2 gap-6 bg-gradient-to-br from-primary-100 to-primary-50 p-6 rounded-2xl border border-primary-200">
              <div className="order-2 md:order-1">
                <EntryCard
                  entry={recentEntries[0]}
                  onClick={() => onEntryClick(recentEntries[0])}
                />
              </div>
              {recentEntries[0].photos?.[0] && (
                <div className="order-1 md:order-2 aspect-video md:aspect-auto rounded-xl overflow-hidden">
                  <img
                    src={recentEntries[0].photos[0]}
                    alt={recentEntries[0].title}
                    className="w-full h-full object-cover"
                  />
                </div>
              )}
            </div>
          </div>
        </motion.div>
      )}

      {/* Grid of Recent Entries */}
      {recentEntries.length > 1 && (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {recentEntries.slice(1).map((entry, index) => (
            <motion.div
              key={entry.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 + index * 0.05 }}
            >
              <EntryCard
                entry={entry}
                onClick={() => onEntryClick(entry)}
              />
            </motion.div>
          ))}
        </div>
      )}

      {/* Show more indicator */}
      {entries.length > 12 && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="text-center mt-8"
        >
          <p className="text-primary-500">
            und {entries.length - 12} weitere {entries.length - 12 === 1 ? 'Eintrag' : 'Einträge'}...
          </p>
        </motion.div>
      )}
    </div>
  );
}

