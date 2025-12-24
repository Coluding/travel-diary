
import { MapContainer, TileLayer, Marker, Popup, Polyline } from 'react-leaflet';
import type { TravelEntry } from '../../lib/types';
import { formatDate } from '../../utils/dateFormatters';
import { motion } from 'framer-motion';
import { useJourneys } from '../../hooks/useJourneys';
import { useMemo } from 'react';
import 'leaflet/dist/leaflet.css';

interface MapViewProps {
  entries: TravelEntry[];
  onEntryClick: (entry: TravelEntry) => void;
}

export function MapView({ entries, onEntryClick }: MapViewProps) {
  const { data: journeys = [] } = useJourneys();

  // Group entries by journey and sort by date
  const journeyRoutes = useMemo(() => {
    const routes: { [journeyId: string]: { positions: [number, number][]; color: string } } = {};

    journeys.forEach(journey => {
      const journeyEntries = entries
        .filter(e => e.journey_id === journey.id)
        .sort((a, b) => new Date(a.entry_date).getTime() - new Date(b.entry_date).getTime());

      if (journeyEntries.length > 1) {
        routes[journey.id] = {
          positions: journeyEntries.map(e => [e.latitude, e.longitude] as [number, number]),
          color: journey.color,
        };
      }
    });

    return routes;
  }, [entries, journeys]);

  // Calculate center point from all entries
  const center: [number, number] = entries.length > 0
    ? [
        entries.reduce((sum, e) => sum + e.latitude, 0) / entries.length,
        entries.reduce((sum, e) => sum + e.longitude, 0) / entries.length,
      ]
    : [51.1657, 10.4515]; // Germany center as default

  return (
    <div className="h-full w-full relative">
      <MapContainer
        center={center}
        zoom={entries.length > 0 ? 5 : 4}
        style={{ height: '100%', width: '100%' }}
        className="rounded-lg"
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        {/* Journey Routes */}
        {Object.entries(journeyRoutes).map(([journeyId, route]) => (
          <Polyline
            key={journeyId}
            positions={route.positions}
            pathOptions={{
              color: route.color,
              weight: 3,
              opacity: 0.7,
              dashArray: '10, 10',
            }}
          />
        ))}

        {entries.map((entry) => (
          <Marker
            key={entry.id}
            position={[entry.latitude, entry.longitude]}
          >
            <Popup>
              <div className="p-2 min-w-[200px]">
                {entry.photos?.[0] && (
                  <img
                    src={entry.photos[0]}
                    alt={entry.title}
                    className="w-full h-32 object-cover rounded-lg mb-2"
                  />
                )}
                <h3 className="font-bold text-primary-900 mb-1">{entry.title}</h3>
                <p className="text-sm text-primary-600 mb-2">{formatDate(entry.entry_date)}</p>
                <button
                  onClick={() => onEntryClick(entry)}
                  className="text-primary-600 hover:text-primary-700 text-sm font-medium"
                >
                  Details anzeigen →
                </button>
              </div>
            </Popup>
          </Marker>
        ))}
      </MapContainer>

      {/* Entry count badge */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm border border-primary-200 rounded-lg shadow-lg px-4 py-2 z-[1000]"
      >
        <p className="text-sm font-medium text-primary-700">
          <span className="text-primary-600 font-bold">{entries.length}</span>{' '}
          {entries.length === 1 ? 'Reiseziel' : 'Reiseziele'}
        </p>
      </motion.div>

      {entries.length === 0 && (
        <div className="absolute inset-0 flex items-center justify-center bg-primary-50/80 backdrop-blur-sm z-[1000]">
          <div className="text-center">
            <p className="text-primary-600 text-lg mb-2">Noch keine Einträge</p>
            <p className="text-primary-400 text-sm">Erstelle deinen ersten Reiseeintrag!</p>
          </div>
        </div>
      )}
    </div>
  );
}

