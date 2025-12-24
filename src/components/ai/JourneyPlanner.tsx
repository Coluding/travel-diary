import { useState } from 'react';
import { Sparkles, Loader, AlertCircle, Copy, Check, MapPin } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import ReactMarkdown from 'react-markdown';
import { useAI } from '../../hooks/useAI';
import { Button } from '../ui/Button';

interface JourneyPlannerProps {
  currentJourneyLocations: string[];
  onClose?: () => void;
}

export function JourneyPlanner({ currentJourneyLocations, onClose }: JourneyPlannerProps) {
  const { loading, error, result, getJourneySuggestions, clearResult } = useAI();
  const [copied, setCopied] = useState(false);

  // Filter options
  const [travelStyle, setTravelStyle] = useState('');
  const [duration, setDuration] = useState('');
  const [budget, setBudget] = useState('');

  const handleGenerateSuggestions = async () => {
    await getJourneySuggestions(currentJourneyLocations, travelStyle, duration, budget);
  };

  const handleCopy = () => {
    if (result) {
      navigator.clipboard.writeText(result);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="w-full">
      {/* Header */}
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-primary-900 mb-2">Nächste Reise planen</h2>
        <p className="text-primary-600">Entdecke spannende nächste Ziele basierend auf deiner aktuellen Reise</p>
      </div>

      {/* Current Journey Info */}
      {currentJourneyLocations.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-gradient-to-br from-primary-100 to-primary-50 rounded-xl p-5 mb-6 border border-primary-200"
        >
          <p className="text-sm font-bold text-primary-900 mb-3 flex items-center gap-2">
            <MapPin className="w-4 h-4" />
            Orte deiner aktuellen Reise:
          </p>
          <div className="flex flex-wrap gap-2">
            {currentJourneyLocations.map((location, idx) => (
              <span
                key={idx}
                className="px-4 py-2 bg-white text-primary-900 rounded-lg text-sm font-medium shadow-sm border border-primary-200"
              >
                {location}
              </span>
            ))}
          </div>
        </motion.div>
      )}

      {/* Filters */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-gradient-to-br from-primary-50 to-white rounded-xl p-6 mb-6 space-y-5 border border-primary-200"
      >
        <div>
          <label className="block text-sm font-medium text-primary-900 mb-3">
            Reisestil
            <span className="text-xs text-primary-500 ml-2 font-normal">(oder eigene Eingabe)</span>
          </label>
          <input
            type="text"
            list="travelstyle-list"
            value={travelStyle}
            onChange={(e) => setTravelStyle(e.target.value)}
            placeholder="z.B. Gemischte Erlebnisse"
            className="w-full px-4 py-3 border-2 border-primary-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-colors"
          />
          <datalist id="travelstyle-list">
            <option value="Abenteuer & Erkundung" />
            <option value="Entspannung & Strand" />
            <option value="Kultur & Geschichte" />
            <option value="Essen & Kulinarik" />
            <option value="Natur & Wildtiere" />
            <option value="Gemischte Erlebnisse" />
          </datalist>
        </div>

        <div>
          <label className="block text-sm font-medium text-primary-900 mb-3">
            Reisedauer
            <span className="text-xs text-primary-500 ml-2 font-normal">(oder eigene Eingabe)</span>
          </label>
          <input
            type="text"
            list="duration-list"
            value={duration}
            onChange={(e) => setDuration(e.target.value)}
            placeholder="z.B. 2-3 Wochen"
            className="w-full px-4 py-3 border-2 border-primary-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-colors"
          />
          <datalist id="duration-list">
            <option value="1-2 Wochen" />
            <option value="2-3 Wochen" />
            <option value="1 Monat" />
            <option value="2-3 Monate" />
            <option value="Flexibel" />
          </datalist>
        </div>

        <div>
          <label className="block text-sm font-medium text-primary-900 mb-3">
            Budget
            <span className="text-xs text-primary-500 ml-2 font-normal">(oder eigene Eingabe)</span>
          </label>
          <input
            type="text"
            list="budget-journey-list"
            value={budget}
            onChange={(e) => setBudget(e.target.value)}
            placeholder="z.B. Mittel (1000-3000€)"
            className="w-full px-4 py-3 border-2 border-primary-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-colors"
          />
          <datalist id="budget-journey-list">
            <option value="Günstig (500-1000€)" />
            <option value="Mittel (1000-3000€)" />
            <option value="Komfortabel (3000-7000€)" />
            <option value="Luxus (7000€+)" />
          </datalist>
        </div>

        <Button
          variant="primary"
          onClick={handleGenerateSuggestions}
          disabled={loading || currentJourneyLocations.length === 0}
          className="w-full flex items-center justify-center gap-2"
          size="lg"
        >
          {loading ? (
            <>
              <Loader className="w-5 h-5 animate-spin" />
              Plane nächste Reise...
            </>
          ) : (
            <>
              <Sparkles className="w-5 h-5" />
              Nächste Ziele vorschlagen
            </>
          )}
        </Button>
      </motion.div>

      {/* Error State */}
      <AnimatePresence>
        {error && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="bg-red-50 border-2 border-red-200 rounded-xl p-4 mb-6 flex items-start gap-3"
          >
            <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
            <div>
              <h3 className="font-semibold text-red-900">Fehler</h3>
              <p className="text-sm text-red-700">{error}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Results */}
      <AnimatePresence>
        {result && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="bg-gradient-to-br from-primary-50 to-white border-2 border-primary-200 rounded-xl p-6 space-y-4 shadow-lg"
          >
            <div className="flex items-center justify-between">
              <h3 className="font-bold text-primary-900 text-lg">Deine Reisevorschläge</h3>
              <button
                onClick={handleCopy}
                className="flex items-center gap-2 px-4 py-2 hover:bg-primary-100 rounded-lg transition-colors text-sm font-medium text-primary-600"
                title="In Zwischenablage kopieren"
              >
                {copied ? (
                  <>
                    <Check className="w-4 h-4 text-green-600" />
                    <span className="text-green-600">Kopiert!</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4" />
                    <span>Kopieren</span>
                  </>
                )}
              </button>
            </div>
            <div className="prose prose-sm max-w-none text-primary-800 leading-relaxed prose-headings:text-primary-900 prose-strong:text-primary-900 prose-a:text-primary-600 prose-code:text-primary-700 prose-code:bg-primary-100 prose-code:px-1 prose-code:py-0.5 prose-code:rounded">
              <ReactMarkdown>{result}</ReactMarkdown>
            </div>
            <div className="flex gap-3 pt-4 border-t border-primary-200">
              <Button variant="outline" onClick={clearResult} className="flex-1">
                Löschen
              </Button>
              {onClose && (
                <Button variant="primary" onClick={onClose} className="flex-1">
                  Schließen
                </Button>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Empty State */}
      {!result && !loading && !error && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center py-12 text-primary-600"
        >
          <MapPin className="w-16 h-16 mx-auto mb-4 opacity-20" />
          <p className="text-lg">Passe deine Vorlieben an und klicke auf "Nächste Ziele vorschlagen"!</p>
        </motion.div>
      )}
    </div>
  );
}

