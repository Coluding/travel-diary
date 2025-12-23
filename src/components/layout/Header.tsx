import { Plane, Plus } from 'lucide-react';
import { Button } from '../ui/Button';
import { motion } from 'framer-motion';

interface HeaderProps {
  onNewEntry: () => void;
}

export function Header({ onNewEntry }: HeaderProps) {
  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className="bg-white/80 backdrop-blur-md border-b border-primary-200 sticky top-0 z-30 shadow-md"
    >
      <div className="max-w-7xl mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-primary-600 to-primary-400 rounded-lg flex items-center justify-center shadow-md">
              <Plane className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-primary-900">Reisetagebuch</h1>
              <p className="text-xs text-primary-600">Deine Reiseerinnerungen</p>
            </div>
          </div>

          {/* New Entry Button */}
          <Button
            variant="primary"
            onClick={onNewEntry}
            className="flex items-center gap-2"
          >
            <Plus className="w-5 h-5" />
            <span className="hidden sm:inline">Neuer Eintrag</span>
          </Button>
        </div>
      </div>
    </motion.header>
  );
}

