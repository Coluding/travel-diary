import { useState } from 'react';
import type { NewTravelEntry, Location } from '../../lib/types';
import { Button } from '../ui/Button';
import { PhotoUpload } from './PhotoUpload';
import { LocationPicker } from './LocationPicker';
import { usePhotoUpload } from '../../hooks/usePhotoUpload';
import { useJourneys } from '../../hooks/useJourneys';
import { Calendar, FileText, User, Map } from 'lucide-react';
import { USERS } from '../../lib/users';

interface EntryFormProps {
  onSubmit: (entry: NewTravelEntry) => void;
  onCancel: () => void;
  isSubmitting?: boolean;
}

export function EntryForm({ onSubmit, onCancel, isSubmitting = false }: EntryFormProps) {
  const [userId, setUserId] = useState(USERS[0].id);
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [entryDate, setEntryDate] = useState(new Date().toISOString().split('T')[0]);
  const [location, setLocation] = useState<Location | null>(null);
  const [selectedFiles, setSelectedFiles] = useState<File[]>([]);
  const [journeyId, setJourneyId] = useState<string | null>(null);

  const { uploadMultiplePhotos, uploading } = usePhotoUpload();
  const { data: journeys = [] } = useJourneys();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!title || !content || !location) {
      alert('Bitte füllen Sie alle Pflichtfelder aus');
      return;
    }

    try {
      // Upload photos if any
      let photoUrls: string[] = [];
      if (selectedFiles.length > 0) {
        photoUrls = await uploadMultiplePhotos(selectedFiles);
      }

      const newEntry: NewTravelEntry = {
        user_id: userId,
        title,
        content,
        location_name: location.name,
        latitude: location.latitude,
        longitude: location.longitude,
        entry_date: entryDate,
        photos: photoUrls,
        journey_id: journeyId,
      };

      onSubmit(newEntry);
    } catch (error) {
      console.error('Error creating entry:', error);
      alert('Fehler beim Erstellen des Eintrags');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="p-6 space-y-6">
      {/* User Selection */}
      <div>
        <label className="block text-sm font-medium text-primary-700 mb-2">
          Wer schreibt? *
        </label>
        <div className="relative">
          <User className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-primary-400" />
          <select
            value={userId}
            onChange={(e) => setUserId(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-primary-200 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent bg-white/90 backdrop-blur-sm text-primary-900 appearance-none cursor-pointer"
            required
          >
            {USERS.map((user) => (
              <option key={user.id} value={user.id}>
                {user.name}
              </option>
            ))}
          </select>
          <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none">
            <svg className="w-4 h-4 text-primary-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </div>
        </div>
      </div>

      {/* Title */}
      <div>
        <label className="block text-sm font-medium text-primary-700 mb-2">
          Titel *
        </label>
        <div className="relative">
          <FileText className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-primary-400" />
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="z.B. Sonnenuntergang am Eiffelturm"
            className="w-full pl-10 pr-4 py-2 border border-primary-200 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent bg-white/90 backdrop-blur-sm text-primary-900 placeholder-primary-400"
            required
          />
        </div>
      </div>

      {/* Journey Selection */}
      <div>
        <label className="block text-sm font-medium text-primary-700 mb-2">
          Reise (optional)
        </label>
        <div className="relative">
          <Map className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-primary-400" />
          <select
            value={journeyId || ''}
            onChange={(e) => setJourneyId(e.target.value || null)}
            className="w-full pl-10 pr-4 py-2 border border-primary-200 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent bg-white/90 backdrop-blur-sm text-primary-900 appearance-none cursor-pointer"
          >
            <option value="">Keine Reise</option>
            {journeys.map((journey) => (
              <option key={journey.id} value={journey.id}>
                {journey.name}
              </option>
            ))}
          </select>
          <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none">
            <svg className="w-4 h-4 text-primary-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </div>
        </div>
      </div>

      {/* Date */}
      <div>
        <label className="block text-sm font-medium text-primary-700 mb-2">
          Datum *
        </label>
        <div className="relative">
          <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-primary-400" />
          <input
            type="date"
            value={entryDate}
            onChange={(e) => setEntryDate(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-primary-200 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent bg-white/90 backdrop-blur-sm text-primary-900"
            required
          />
        </div>
      </div>

      {/* Location */}
      <LocationPicker
        onLocationSelect={setLocation}
        initialLocation={location || undefined}
      />

      {/* Content */}
      <div>
        <label className="block text-sm font-medium text-primary-700 mb-2">
          Deine Geschichte *
        </label>
        <textarea
          value={content}
          onChange={(e) => setContent(e.target.value)}
          placeholder="Erzähle von deinem Erlebnis..."
          rows={6}
          className="w-full px-4 py-2 border border-primary-200 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent resize-none bg-white/90 backdrop-blur-sm text-primary-900 placeholder-primary-400"
          required
        />
      </div>

      {/* Photos */}
      <div>
        <label className="block text-sm font-medium text-primary-700 mb-2">
          Fotos (optional)
        </label>
        <PhotoUpload onPhotosSelected={setSelectedFiles} />
      </div>

      {/* Actions */}
      <div className="flex gap-3 justify-end pt-4 border-t border-primary-200">
        <Button
          type="button"
          variant="ghost"
          onClick={onCancel}
          disabled={isSubmitting || uploading}
        >
          Abbrechen
        </Button>
        <Button
          type="submit"
          variant="primary"
          isLoading={isSubmitting || uploading}
          disabled={isSubmitting || uploading}
        >
          {uploading ? 'Fotos werden hochgeladen...' : 'Eintrag erstellen'}
        </Button>
      </div>
    </form>
  );
}

