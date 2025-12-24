import { useJourneys } from '../../hooks/useJourneys';
import { Map } from 'lucide-react';

interface JourneyFilterProps {
  selectedJourneyId: string | null;
  onJourneyChange: (journeyId: string | null) => void;
}

export function JourneyFilter({ selectedJourneyId, onJourneyChange }: JourneyFilterProps) {
  const { data: journeys = [], isLoading } = useJourneys();

  if (isLoading) {
    return <div className="text-sm text-primary-600">Lade Reisen...</div>;
  }

  if (journeys.length === 0) {
    return null; // Don't show filter if no journeys exist
  }

  return (
    <div className="flex items-center gap-2">
      <Map className="w-5 h-5 text-primary-600" />
      <select
        value={selectedJourneyId || ''}
        onChange={(e) => onJourneyChange(e.target.value || null)}
        className="px-4 py-2 bg-white/90 backdrop-blur-sm border border-primary-200 rounded-full text-primary-700 font-medium hover:bg-white transition-colors cursor-pointer focus:outline-none focus:ring-2 focus:ring-primary-500"
      >
        <option value="">Alle Reisen</option>
        {journeys.map((journey) => (
          <option key={journey.id} value={journey.id}>
            {journey.name}
          </option>
        ))}
      </select>
    </div>
  );
}

