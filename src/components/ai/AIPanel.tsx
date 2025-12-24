import { useState } from 'react';
import { Sparkles, X, MapPin } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { AIRecommendations } from './AIRecommendations';
import { JourneyPlanner } from './JourneyPlanner';
import { LocationActivities } from './LocationActivities';
import type { TravelEntry, Journey } from '../../lib/types';

interface AIPanelProps {
  isOpen: boolean;
  onClose: () => void;
  entries: TravelEntry[];
  journeys: Journey[];
}

type AIFeature = 'recommendations' | 'journey-planner' | 'location-activities' | null;

export function AIPanel({ isOpen, onClose, entries, journeys }: AIPanelProps) {
  const [activeFeature, setActiveFeature] = useState<AIFeature>(null);

  // Extract unique locations from entries
  const visitedLocations = Array.from(new Set(entries.map(e => e.location_name))).filter(Boolean);

  // Get current journey locations (most recent journey with entries)
  const currentJourney = journeys
    .filter(j => entries.some(e => e.journey_id === j.id))
    .sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime())[0];

  const currentJourneyLocations = currentJourney
    ? entries
        .filter(e => e.journey_id === currentJourney.id)
        .map(e => e.location_name)
        .filter(Boolean)
    : [];

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4"
          onClick={onClose}
        >
          <motion.div
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.95, opacity: 0 }}
            onClick={(e) => e.stopPropagation()}
            className="bg-gradient-to-br from-white via-white to-primary-50/30 rounded-2xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-hidden"
          >
            {/* Header */}
            <div className="sticky top-0 bg-gradient-to-r from-primary-600 via-primary-500 to-primary-600 text-white p-6 flex items-center justify-between shadow-lg">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center shadow-lg">
                  <Sparkles className="w-7 h-7" />
                </div>
                <div>
                  <h1 className="text-2xl font-bold">KI Reise-Assistent</h1>
                </div>
              </div>
              <button
                onClick={onClose}
                className="w-10 h-10 rounded-xl bg-white/20 hover:bg-white/30 flex items-center justify-center transition-all hover:scale-105"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            {/* Content */}
            <div className="p-8 overflow-y-auto max-h-[calc(90vh-100px)]">
              {!activeFeature ? (
                // Feature Selection
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="space-y-4"
                >
                  <p className="text-primary-700 mb-6 text-lg">
                    Wähle eine KI-Funktion für deine Reiseplanung:
                  </p>

                  <button
                    onClick={() => setActiveFeature('recommendations')}
                    className="w-full p-6 bg-gradient-to-br from-white to-primary-50 border-2 border-primary-200 rounded-xl hover:border-primary-500 hover:shadow-lg transition-all text-left group"
                  >
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 bg-gradient-to-br from-primary-500 to-primary-600 rounded-lg flex items-center justify-center text-2xl shadow-md group-hover:scale-110 transition-transform">
                        🌍
                      </div>
                      <div className="flex-1">
                        <h3 className="font-bold text-primary-900 group-hover:text-primary-600 mb-2 text-lg">
                          Reiseziel-Empfehlungen
                        </h3>
                        <p className="text-sm text-primary-600">
                          Erhalte personalisierte Vorschläge für neue Orte basierend auf deiner Reisehistorie und Vorlieben
                        </p>
                      </div>
                    </div>
                  </button>

                  <button
                    onClick={() => setActiveFeature('journey-planner')}
                    disabled={currentJourneyLocations.length === 0}
                    className="w-full p-6 bg-gradient-to-br from-white to-primary-50 border-2 border-primary-200 rounded-xl hover:border-primary-500 hover:shadow-lg transition-all text-left group disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 bg-gradient-to-br from-primary-500 to-primary-600 rounded-lg flex items-center justify-center text-2xl shadow-md group-hover:scale-110 transition-transform">
                        🗺️
                      </div>
                      <div className="flex-1">
                        <h3 className="font-bold text-primary-900 group-hover:text-primary-600 mb-2 text-lg">
                          Nächste Reise planen
                        </h3>
                        <p className="text-sm text-primary-600">
                          Entdecke spannende nächste Ziele basierend auf deiner aktuellen Reise
                        </p>
                        {currentJourneyLocations.length === 0 && (
                          <p className="text-xs text-red-600 mt-2 font-medium">
                            Erstelle eine Reise mit Einträgen, um diese Funktion zu nutzen
                          </p>
                        )}
                      </div>
                    </div>
                  </button>

                  <button
                    onClick={() => setActiveFeature('location-activities')}
                    disabled={visitedLocations.length === 0}
                    className="w-full p-6 bg-gradient-to-br from-white to-primary-50 border-2 border-primary-200 rounded-xl hover:border-primary-500 hover:shadow-lg transition-all text-left group disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 bg-gradient-to-br from-primary-500 to-primary-600 rounded-lg flex items-center justify-center shadow-md group-hover:scale-110 transition-transform">
                        <MapPin className="w-6 h-6 text-white" />
                      </div>
                      <div className="flex-1">
                        <h3 className="font-bold text-primary-900 group-hover:text-primary-600 mb-2 text-lg">
                          Aktivitäten am Ort
                        </h3>
                        <p className="text-sm text-primary-600">
                          Finde heraus, was du an einem bestimmten Ort unternehmen kannst
                        </p>
                        {visitedLocations.length === 0 && (
                          <p className="text-xs text-red-600 mt-2 font-medium">
                            Erstelle Einträge mit Orten, um diese Funktion zu nutzen
                          </p>
                        )}
                      </div>
                    </div>
                  </button>

                  <div className="pt-6 mt-6 border-t border-primary-200 text-sm text-primary-600 space-y-2">
                    <p className="flex items-center gap-2">
                      <span className="text-lg">📊</span>
                      <span>Besuchte Orte: <strong>{visitedLocations.length}</strong></span>
                    </p>
                    {currentJourney && (
                      <p className="flex items-center gap-2">
                        <span className="text-lg">🎯</span>
                        <span>Aktuelle Reise: <strong>{currentJourney.name}</strong> ({currentJourneyLocations.length} Orte)</span>
                      </p>
                    )}
                  </div>
                </motion.div>
              ) : activeFeature === 'recommendations' ? (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                >
                  <button
                    onClick={() => setActiveFeature(null)}
                    className="mb-6 px-4 py-2 text-primary-600 hover:text-primary-900 hover:bg-primary-100 rounded-lg font-medium transition-colors flex items-center gap-2"
                  >
                    ← Zurück
                  </button>
                  <AIRecommendations
                    visitedLocations={visitedLocations}
                    onClose={() => setActiveFeature(null)}
                  />
                </motion.div>
              ) : activeFeature === 'journey-planner' ? (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                >
                  <button
                    onClick={() => setActiveFeature(null)}
                    className="mb-6 px-4 py-2 text-primary-600 hover:text-primary-900 hover:bg-primary-100 rounded-lg font-medium transition-colors flex items-center gap-2"
                  >
                    ← Zurück
                  </button>
                  <JourneyPlanner
                    currentJourneyLocations={currentJourneyLocations}
                    onClose={() => setActiveFeature(null)}
                  />
                </motion.div>
              ) : (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                >
                  <button
                    onClick={() => setActiveFeature(null)}
                    className="mb-6 px-4 py-2 text-primary-600 hover:text-primary-900 hover:bg-primary-100 rounded-lg font-medium transition-colors flex items-center gap-2"
                  >
                    ← Zurück
                  </button>
                  <LocationActivities
                    visitedLocations={visitedLocations}
                    onClose={() => setActiveFeature(null)}
                  />
                </motion.div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

