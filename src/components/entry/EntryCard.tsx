import type { TravelEntry } from '../../lib/types';
import { Card } from '../ui/Card';
import { formatDate } from '../../utils/dateFormatters';
import { MapPin, Calendar, Map } from 'lucide-react';
import { getUserById } from '../../lib/users';
import { useJourneys } from '../../hooks/useJourneys';

interface EntryCardProps {
  entry: TravelEntry;
  onClick?: () => void;
  compact?: boolean;
}

export function EntryCard({ entry, onClick, compact = false }: EntryCardProps) {
  const firstPhoto = entry.photos?.[0];
  const user = getUserById(entry.user_id);
  const { data: journeys = [] } = useJourneys();
  const journey = journeys.find(j => j.id === entry.journey_id);

  if (compact) {
    return (
      <Card hoverable onClick={onClick} className="overflow-hidden">
        <div className="flex gap-3 p-3">
          {firstPhoto && (
            <img
              src={firstPhoto}
              alt={entry.title}
              className="w-20 h-20 object-cover rounded-lg flex-shrink-0"
            />
          )}
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 flex-wrap">
              <h3 className="font-semibold text-primary-900 truncate">{entry.title}</h3>
              {user && (
                <span
                  className="flex-shrink-0 px-2 py-0.5 rounded-full text-xs font-medium text-white"
                  style={{ backgroundColor: user.color }}
                >
                  {user.name}
                </span>
              )}
              {journey && (
                <span
                  className="flex-shrink-0 px-2 py-0.5 rounded-full text-xs font-medium flex items-center gap-1"
                  style={{ backgroundColor: journey.color + '20', color: journey.color }}
                >
                  <Map className="w-3 h-3" />
                  {journey.name}
                </span>
              )}
            </div>
            <p className="text-sm text-primary-600 flex items-center gap-1 mt-1">
              <MapPin className="w-3 h-3" />
              {entry.location_name}
            </p>
            <p className="text-xs text-primary-500 mt-1">{formatDate(entry.entry_date)}</p>
          </div>
        </div>
      </Card>
    );
  }

  return (
    <Card hoverable onClick={onClick}>
      {firstPhoto && (
        <div className="aspect-video w-full overflow-hidden relative">
          <img
            src={firstPhoto}
            alt={entry.title}
            className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
          />
          {user && (
            <span
              className="absolute top-3 right-3 px-2 py-1 rounded-full text-xs font-medium text-white shadow-lg"
              style={{ backgroundColor: user.color }}
            >
              {user.name}
            </span>
          )}
        </div>
      )}
      <div className="p-4">
        <div className="flex items-center gap-2 mb-2 flex-wrap">
          <h3 className="text-xl font-bold text-primary-900">{entry.title}</h3>
          {!firstPhoto && user && (
            <span
              className="px-2 py-0.5 rounded-full text-xs font-medium text-white"
              style={{ backgroundColor: user.color }}
            >
              {user.name}
            </span>
          )}
          {journey && (
            <span
              className="px-2 py-1 rounded-full text-xs font-medium flex items-center gap-1"
              style={{ backgroundColor: journey.color + '20', color: journey.color }}
            >
              <Map className="w-3 h-3" />
              {journey.name}
            </span>
          )}
        </div>

        <div className="flex items-center gap-4 text-sm text-primary-600 mb-3">
          <span className="flex items-center gap-1">
            <Calendar className="w-4 h-4" />
            {formatDate(entry.entry_date)}
          </span>
          <span className="flex items-center gap-1">
            <MapPin className="w-4 h-4" />
            {entry.location_name}
          </span>
        </div>

        <p className="text-primary-700 line-clamp-3">{entry.content}</p>

        {entry.photos && entry.photos.length > 1 && (
          <div className="mt-3 flex gap-2">
            {entry.photos.slice(1, 4).map((photo, index) => (
              <img
                key={index}
                src={photo}
                alt={`${entry.title} ${index + 2}`}
                className="w-16 h-16 object-cover rounded-lg"
              />
            ))}
            {entry.photos.length > 4 && (
              <div className="w-16 h-16 bg-primary-100 rounded-lg flex items-center justify-center text-sm font-medium text-primary-600">
                +{entry.photos.length - 4}
              </div>
            )}
          </div>
        )}
      </div>
    </Card>
  );
}

