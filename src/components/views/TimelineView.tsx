import { useMemo } from 'react';
import type { TravelEntry } from '../../lib/types';
import { EntryCard } from '../entry/EntryCard';
import { formatMonthYear } from '../../utils/dateFormatters';
import { motion } from 'framer-motion';

interface TimelineViewProps {
  entries: TravelEntry[];
  onEntryClick: (entry: TravelEntry) => void;
}

export function TimelineView({ entries, onEntryClick }: TimelineViewProps) {
  // Group entries by month/year
  const groupedEntries = useMemo(() => {
    const groups: { [key: string]: TravelEntry[] } = {};

    entries.forEach((entry) => {
      const monthYear = formatMonthYear(entry.entry_date);
      if (!groups[monthYear]) {
        groups[monthYear] = [];
      }
      groups[monthYear].push(entry);
    });

    return groups;
  }, [entries]);

  const sortedMonths = Object.keys(groupedEntries).sort((a, b) => {
    const dateA = new Date(groupedEntries[a][0].entry_date);
    const dateB = new Date(groupedEntries[b][0].entry_date);
    return dateB.getTime() - dateA.getTime();
  });

  if (entries.length === 0) {
    return (
      <div className="flex items-center justify-center h-full">
        <div className="text-center">
          <p className="text-primary-600 text-lg mb-2">Noch keine Einträge</p>
          <p className="text-primary-400 text-sm">Erstelle deinen ersten Reiseeintrag!</p>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      {sortedMonths.map((monthYear, monthIndex) => (
        <motion.div
          key={monthYear}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: monthIndex * 0.1 }}
          className="mb-12"
        >
          {/* Month Header */}
          <div className="flex items-center mb-6">
            <div className="flex-shrink-0 w-3 h-3 bg-primary-500 rounded-full shadow-md" />
            <div className="ml-4 flex-1">
              <h2 className="text-2xl font-bold text-primary-900">{monthYear}</h2>
              <div className="h-0.5 bg-gradient-to-r from-primary-500 to-transparent mt-2" />
            </div>
          </div>

          {/* Entries for this month */}
          <div className="ml-7 space-y-6">
            {groupedEntries[monthYear].map((entry, entryIndex) => (
              <motion.div
                key={entry.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: (monthIndex * 0.1) + (entryIndex * 0.05) }}
                className="relative pl-8 before:absolute before:left-0 before:top-0 before:bottom-0 before:w-0.5 before:bg-primary-200"
              >
                <div className="absolute left-0 top-6 w-2 h-2 bg-primary-400 rounded-full -translate-x-[3px]" />
                <EntryCard
                  entry={entry}
                  onClick={() => onEntryClick(entry)}
                />
              </motion.div>
            ))}
          </div>
        </motion.div>
      ))}

      {/* Timeline end marker */}
      <div className="flex items-center justify-center mt-8">
        <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary-500 to-primary-600 flex items-center justify-center text-white font-bold shadow-lg">
          {entries.length}
        </div>
      </div>
    </div>
  );
}

