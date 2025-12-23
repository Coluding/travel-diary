import type { ViewType } from '../../lib/types';
import { Map, Clock, Calendar, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';

interface NavigationProps {
  currentView: ViewType;
  onViewChange: (view: ViewType) => void;
}

const views: { type: ViewType; label: string; icon: typeof Map }[] = [
  { type: 'recent', label: 'Neueste', icon: Clock },
  { type: 'map', label: 'Karte', icon: Map },
  { type: 'timeline', label: 'Zeitleiste', icon: Calendar },
  { type: 'feed', label: 'Entdecken', icon: Sparkles },
];

export function Navigation({ currentView, onViewChange }: NavigationProps) {
  return (
    <nav className="bg-white/80 backdrop-blur-md border-b border-primary-200 sticky top-[73px] z-20 shadow-sm">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center gap-2 overflow-x-auto">
          {views.map((view) => {
            const Icon = view.icon;
            const isActive = currentView === view.type;

            return (
              <button
                key={view.type}
                onClick={() => onViewChange(view.type)}
                className={`relative flex items-center gap-2 px-4 py-3 font-medium transition-colors whitespace-nowrap ${
                  isActive
                    ? 'text-primary-700'
                    : 'text-primary-600 hover:text-primary-800'
                }`}
              >
                <Icon className="w-5 h-5" />
                <span>{view.label}</span>

                {isActive && (
                  <motion.div
                    layoutId="activeTab"
                    className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary-600"
                    transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                  />
                )}
              </button>
            );
          })}
        </div>
      </div>
    </nav>
  );
}

