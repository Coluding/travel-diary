import { useState } from 'react';
import { MapPin, Loader2, Copy, Check } from 'lucide-react';
import { motion } from 'framer-motion';
import ReactMarkdown from 'react-markdown';
import { useAI } from '../../hooks/useAI';
import { Button } from '../ui/Button';

interface LocationActivitiesProps {
  visitedLocations: string[];
  onClose?: () => void;
}

export function LocationActivities({ visitedLocations }: LocationActivitiesProps) {
  const [selectedLocation, setSelectedLocation] = useState<string>('');
  const [activityType, setActivityType] = useState<string>('');
  const [duration, setDuration] = useState<string>('');
  const [copied, setCopied] = useState(false);
  const { generateActivities, loading, error, result } = useAI();

  const handleGenerate = async () => {
    if (!selectedLocation) return;
    
    await generateActivities(selectedLocation, activityType, duration);
  };

  const handleCopy = () => {
    if (result) {
      navigator.clipboard.writeText(result);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-primary-900 mb-2">Aktivitäten am Ort</h2>
        <p className="text-primary-600">
          Entdecke, was du an einem bestimmten Ort unternehmen kannst
        </p>
      </div>

      {/* Location Selection */}
      <div>
        <label className="block text-sm font-medium text-primary-900 mb-2">
          Wähle einen Ort
        </label>
        <select
          value={selectedLocation}
          onChange={(e) => setSelectedLocation(e.target.value)}
          className="w-full px-4 py-3 border-2 border-primary-200 rounded-lg focus:border-primary-500 focus:ring-2 focus:ring-primary-200 transition-colors"
        >
          <option value="">-- Ort auswählen --</option>
          {visitedLocations.map((location) => (
            <option key={location} value={location}>
              {location}
            </option>
          ))}
        </select>
      </div>

      {/* Activity Type */}
      <div>
        <label className="block text-sm font-medium text-primary-900 mb-3">
          Art der Aktivitäten
          <span className="text-xs text-primary-500 ml-2 font-normal">(oder eigene Eingabe)</span>
        </label>
        <input
          type="text"
          list="activity-type-list"
          value={activityType}
          onChange={(e) => setActivityType(e.target.value)}
          placeholder="z.B. Alle, Sehenswürdigkeiten, Essen & Trinken..."
          className="w-full px-4 py-3 border-2 border-primary-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-colors mb-3"
        />
        <datalist id="activity-type-list">
          <option value="Alle" />
          <option value="Sehenswürdigkeiten" />
          <option value="Essen & Trinken" />
          <option value="Natur" />
          <option value="Kultur" />
          <option value="Abenteuer" />
          <option value="Entspannung" />
        </datalist>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
          {[
            { value: 'Alle', emoji: '🎯' },
            { value: 'Sehenswürdigkeiten', emoji: '🏛️' },
            { value: 'Essen & Trinken', emoji: '🍽️' },
            { value: 'Natur', emoji: '🌳' },
            { value: 'Kultur', emoji: '🎭' },
            { value: 'Abenteuer', emoji: '🏔️' },
            { value: 'Entspannung', emoji: '🧘' },
          ].map((type) => (
            <button
              key={type.value}
              onClick={() => setActivityType(type.value)}
              className={`px-4 py-3 rounded-lg border-2 transition-all text-sm font-medium ${
                activityType === type.value
                  ? 'border-primary-500 bg-primary-50 text-primary-900'
                  : 'border-primary-200 hover:border-primary-300 text-primary-700'
              }`}
            >
              <span className="mr-2">{type.emoji}</span>
              {type.value}
            </button>
          ))}
        </div>
      </div>

      {/* Duration */}
      <div>
        <label className="block text-sm font-medium text-primary-900 mb-3">
          Zeitrahmen
          <span className="text-xs text-primary-500 ml-2 font-normal">(oder eigene Eingabe)</span>
        </label>
        <input
          type="text"
          list="duration-activity-list"
          value={duration}
          onChange={(e) => setDuration(e.target.value)}
          placeholder="z.B. Flexibel, Halber Tag..."
          className="w-full px-4 py-3 border-2 border-primary-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-colors mb-3"
        />
        <datalist id="duration-activity-list">
          <option value="Halber Tag" />
          <option value="Ganzer Tag" />
          <option value="Mehrere Tage" />
          <option value="Flexibel" />
        </datalist>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
          {[
            { value: 'Halber Tag' },
            { value: 'Ganzer Tag' },
            { value: 'Mehrere Tage' },
            { value: 'Flexibel' },
          ].map((dur) => (
            <button
              key={dur.value}
              onClick={() => setDuration(dur.value)}
              className={`px-4 py-3 rounded-lg border-2 transition-all text-sm font-medium ${
                duration === dur.value
                  ? 'border-primary-500 bg-primary-50 text-primary-900'
                  : 'border-primary-200 hover:border-primary-300 text-primary-700'
              }`}
            >
              {dur.value}
            </button>
          ))}
        </div>
      </div>

      {/* Generate Button */}
      <Button
        onClick={handleGenerate}
        disabled={loading || !selectedLocation}
        className="w-full"
        size="lg"
      >
        {loading ? (
          <>
            <Loader2 className="w-5 h-5 mr-2 animate-spin" />
            Generiere Empfehlungen...
          </>
        ) : (
          <>
            <MapPin className="w-5 h-5 mr-2" />
            Aktivitäten finden
          </>
        )}
      </Button>

      {/* Error */}
      {error && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="p-4 bg-red-50 border border-red-200 rounded-lg text-red-700"
        >
          {error}
        </motion.div>
      )}

      {/* Results */}
      {result && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-4"
        >
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-bold text-primary-900">Empfohlene Aktivitäten</h3>
            <button
              onClick={handleCopy}
              className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-primary-600 hover:text-primary-900 hover:bg-primary-100 rounded-lg transition-colors"
            >
              {copied ? (
                <>
                  <Check className="w-4 h-4" />
                  Kopiert!
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4" />
                  Kopieren
                </>
              )}
            </button>
          </div>

          <div className="p-6 bg-gradient-to-br from-primary-50 to-white border-2 border-primary-200 rounded-xl">
            <div className="prose prose-sm max-w-none text-primary-800 leading-relaxed prose-headings:text-primary-900 prose-strong:text-primary-900 prose-a:text-primary-600 prose-code:text-primary-700 prose-code:bg-primary-100 prose-code:px-1 prose-code:py-0.5 prose-code:rounded">
              <ReactMarkdown>{result}</ReactMarkdown>
            </div>
          </div>
        </motion.div>
      )}
    </div>
  );
}

