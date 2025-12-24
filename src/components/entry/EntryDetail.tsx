import { useState } from 'react';
import type { TravelEntry } from '../../lib/types';
import { formatDate } from '../../utils/dateFormatters';
import { MapPin, Calendar, X, ChevronLeft, ChevronRight, User, Trash2, Map } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { getUserById } from '../../lib/users';
import { useJourneys } from '../../hooks/useJourneys';

interface EntryDetailProps {
  entry: TravelEntry;
  onDelete?: (id: string) => void;
}

export function EntryDetail({ entry, onDelete }: EntryDetailProps) {
  const [selectedPhotoIndex, setSelectedPhotoIndex] = useState<number | null>(null);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);

  const { data: journeys = [] } = useJourneys();
  const journey = journeys.find(j => j.id === entry.journey_id);

  const nextPhoto = () => {
    if (selectedPhotoIndex !== null && entry.photos) {
      setSelectedPhotoIndex((selectedPhotoIndex + 1) % entry.photos.length);
    }
  };

  const prevPhoto = () => {
    if (selectedPhotoIndex !== null && entry.photos) {
      setSelectedPhotoIndex(
        (selectedPhotoIndex - 1 + entry.photos.length) % entry.photos.length
      );
    }
  };

  const user = getUserById(entry.user_id);

  const handleDelete = () => {
    if (onDelete) {
      onDelete(entry.id);
    }
  };

  return (
    <div className="p-6">
      {/* Header */}
      <div className="mb-6">
        <div className="flex items-center gap-3 mb-4">
          <h1 className="text-3xl font-bold text-primary-900">{entry.title}</h1>
          {user && (
            <span
              className="px-3 py-1 rounded-full text-sm font-medium text-white shadow-sm"
              style={{ backgroundColor: user.color }}
            >
              {user.name}
            </span>
          )}
          {onDelete && (
            <button
              onClick={() => setShowDeleteConfirm(true)}
              className="p-2 text-red-600 hover:bg-red-50 hover:text-red-700 rounded-lg transition-colors"
              title="Eintrag löschen"
            >
              <Trash2 className="w-5 h-5" />
            </button>
          )}
        </div>

        <div className="flex items-center gap-6 text-primary-600 flex-wrap">
          <span className="flex items-center gap-2">
            <Calendar className="w-5 h-5" />
            {formatDate(entry.entry_date)}
          </span>
          <span className="flex items-center gap-2">
            <MapPin className="w-5 h-5" />
            {entry.location_name}
          </span>
          {user && (
            <span className="flex items-center gap-2">
              <User className="w-5 h-5" />
              von {user.name}
            </span>
          )}
          {journey && (
            <span
              className="flex items-center gap-2 px-3 py-1 rounded-full text-sm font-medium"
              style={{ backgroundColor: journey.color + '20', color: journey.color }}
            >
              <Map className="w-4 h-4" />
              {journey.name}
            </span>
          )}
        </div>
      </div>

      {/* Photos */}
      {entry.photos && entry.photos.length > 0 && (
        <div className="mb-6">
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
            {entry.photos.map((photo, index) => (
              <img
                key={index}
                src={photo}
                alt={`${entry.title} ${index + 1}`}
                className="w-full aspect-square object-cover rounded-lg cursor-pointer hover:opacity-90 transition-opacity"
                onClick={() => setSelectedPhotoIndex(index)}
              />
            ))}
          </div>
        </div>
      )}

      {/* Content */}
      <div className="prose max-w-none">
        <p className="text-primary-700 whitespace-pre-wrap leading-relaxed">
          {entry.content}
        </p>
      </div>

      {/* Photo Lightbox */}
      <AnimatePresence>
        {selectedPhotoIndex !== null && entry.photos && (
          <div className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center">
            <button
              onClick={() => setSelectedPhotoIndex(null)}
              className="absolute top-4 right-4 p-2 text-white hover:bg-white/10 rounded-lg transition-colors"
            >
              <X className="w-6 h-6" />
            </button>

            <button
              onClick={prevPhoto}
              className="absolute left-4 p-2 text-white hover:bg-white/10 rounded-lg transition-colors"
            >
              <ChevronLeft className="w-8 h-8" />
            </button>

            <motion.img
              key={selectedPhotoIndex}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              src={entry.photos[selectedPhotoIndex]}
              alt={`${entry.title} ${selectedPhotoIndex + 1}`}
              className="max-w-[90vw] max-h-[90vh] object-contain"
            />

            <button
              onClick={nextPhoto}
              className="absolute right-4 p-2 text-white hover:bg-white/10 rounded-lg transition-colors"
            >
              <ChevronRight className="w-8 h-8" />
            </button>

            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 text-white text-sm">
              {selectedPhotoIndex + 1} / {entry.photos.length}
            </div>
          </div>
        )}
      </AnimatePresence>

      {/* Delete Confirmation Dialog */}
      <AnimatePresence>
        {showDeleteConfirm && (
          <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/50">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="bg-white rounded-xl p-6 max-w-md mx-4 shadow-2xl"
            >
              <h3 className="text-xl font-bold text-primary-900 mb-2">Eintrag löschen?</h3>
              <p className="text-primary-600 mb-6">
                Möchtest du "{entry.title}" wirklich löschen? Diese Aktion kann nicht rückgängig gemacht werden.
              </p>
              <div className="flex gap-3 justify-end">
                <button
                  onClick={() => setShowDeleteConfirm(false)}
                  className="px-4 py-2 text-primary-700 hover:bg-primary-50 rounded-lg transition-colors font-medium"
                >
                  Abbrechen
                </button>
                <button
                  onClick={handleDelete}
                  className="px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg transition-colors font-medium flex items-center gap-2 shadow-md"
                >
                  <Trash2 className="w-4 h-4" />
                  Löschen
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}

