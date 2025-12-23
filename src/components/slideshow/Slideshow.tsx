import { useState, useEffect, useCallback } from 'react';
import type { TravelEntry } from '../../lib/types';
import { formatDate } from '../../utils/dateFormatters';
import { getUserById } from '../../lib/users';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X,
  Play,
  Pause,
  ChevronLeft,
  ChevronRight,
  Clock,
  MapPin,
  Calendar,
} from 'lucide-react';

interface SlideshowProps {
  entries: TravelEntry[];
  onClose: () => void;
  initialDuration?: number; // seconds per slide
}

const DURATION_OPTIONS = [5, 10, 15, 20, 30];

export function Slideshow({ entries, onClose, initialDuration = 10 }: SlideshowProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [duration, setDuration] = useState(initialDuration);
  const [progress, setProgress] = useState(0);

  // Filter entries that have photos
  const entriesWithPhotos = entries.filter(e => e.photos && e.photos.length > 0);
  const currentEntry = entriesWithPhotos[currentIndex];
  const user = currentEntry ? getUserById(currentEntry.user_id) : null;

  const goToNext = useCallback(() => {
    setCurrentIndex((prev) => (prev + 1) % entriesWithPhotos.length);
    setProgress(0);
  }, [entriesWithPhotos.length]);

  const goToPrev = useCallback(() => {
    setCurrentIndex((prev) => (prev - 1 + entriesWithPhotos.length) % entriesWithPhotos.length);
    setProgress(0);
  }, [entriesWithPhotos.length]);

  // Auto-advance timer
  useEffect(() => {
    if (!isPlaying || entriesWithPhotos.length === 0) return;

    const interval = setInterval(() => {
      setProgress((prev) => {
        const newProgress = prev + (100 / (duration * 10)); // Update every 100ms
        if (newProgress >= 100) {
          return 100;
        }
        return newProgress;
      });
    }, 100);

    return () => clearInterval(interval);
  }, [isPlaying, duration, entriesWithPhotos.length]);

  // Advance to next slide when progress reaches 100
  useEffect(() => {
    if (progress >= 100 && isPlaying) {
      goToNext();
    }
  }, [progress, isPlaying, goToNext]);

  // Keyboard controls
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      switch (e.key) {
        case 'Escape':
          onClose();
          break;
        case 'ArrowLeft':
          goToPrev();
          break;
        case 'ArrowRight':
          goToNext();
          break;
        case ' ':
          e.preventDefault();
          setIsPlaying((prev) => !prev);
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose, goToNext, goToPrev]);

  if (entriesWithPhotos.length === 0) {
    return (
      <div className="fixed inset-0 z-50 bg-black flex items-center justify-center">
        <div className="text-center text-white">
          <p className="text-xl mb-4">Keine Einträge mit Fotos gefunden</p>
          <button
            onClick={onClose}
            className="px-4 py-2 bg-white/20 hover:bg-white/30 rounded-lg transition-colors"
          >
            Schließen
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 z-50 bg-black">
      {/* Progress bar */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-white/20 z-10">
        <motion.div
          className="h-full bg-white"
          style={{ width: `${progress}%` }}
          transition={{ duration: 0.1 }}
        />
      </div>

      {/* Close button */}
      <button
        onClick={onClose}
        className="absolute top-4 right-4 z-20 p-2 text-white/80 hover:text-white hover:bg-white/10 rounded-lg transition-colors"
      >
        <X className="w-8 h-8" />
      </button>

      {/* Slide counter */}
      <div className="absolute top-4 left-4 z-20 text-white/80 text-sm font-medium">
        {currentIndex + 1} / {entriesWithPhotos.length}
      </div>

      {/* Main content - Photo with Ken Burns effect */}
      <AnimatePresence mode="wait">
        <motion.div
          key={currentEntry.id}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1 }}
          className="absolute inset-0"
        >
          {/* Background image with blur */}
          <div
            className="absolute inset-0 bg-cover bg-center blur-2xl opacity-50 scale-110"
            style={{ backgroundImage: `url(${currentEntry.photos![0]})` }}
          />

          {/* Main image with Ken Burns animation */}
          <motion.div
            key={`img-${currentEntry.id}`}
            initial={{ scale: 1 }}
            animate={{ scale: 1.1 }}
            transition={{ duration: duration, ease: 'linear' }}
            className="absolute inset-0 flex items-center justify-center"
          >
            <img
              src={currentEntry.photos![0]}
              alt={currentEntry.title}
              className="max-w-full max-h-full object-contain shadow-2xl"
            />
          </motion.div>

          {/* Entry info overlay */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.5 }}
            className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 via-black/50 to-transparent p-8 pt-24"
          >
            <div className="max-w-4xl mx-auto">
              <div className="flex items-center gap-3 mb-3">
                <h2 className="text-3xl md:text-4xl font-bold text-white">
                  {currentEntry.title}
                </h2>
                {user && (
                  <span
                    className="px-3 py-1 rounded-full text-sm font-medium text-white"
                    style={{ backgroundColor: user.color }}
                  >
                    {user.name}
                  </span>
                )}
              </div>
              <div className="flex items-center gap-6 text-white/80 mb-4">
                <span className="flex items-center gap-2">
                  <Calendar className="w-5 h-5" />
                  {formatDate(currentEntry.entry_date)}
                </span>
                <span className="flex items-center gap-2">
                  <MapPin className="w-5 h-5" />
                  {currentEntry.location_name}
                </span>
              </div>
              <p className="text-white/90 text-lg line-clamp-2 max-w-2xl">
                {currentEntry.content}
              </p>
            </div>
          </motion.div>
        </motion.div>
      </AnimatePresence>

      {/* Navigation arrows */}
      <button
        onClick={goToPrev}
        className="absolute left-4 top-1/2 -translate-y-1/2 z-20 p-3 text-white/60 hover:text-white hover:bg-white/10 rounded-full transition-colors"
      >
        <ChevronLeft className="w-10 h-10" />
      </button>
      <button
        onClick={goToNext}
        className="absolute right-4 top-1/2 -translate-y-1/2 z-20 p-3 text-white/60 hover:text-white hover:bg-white/10 rounded-full transition-colors"
      >
        <ChevronRight className="w-10 h-10" />
      </button>

      {/* Controls bar */}
      <div className="absolute bottom-0 left-0 right-0 z-20 flex items-center justify-center gap-6 pb-4">
        <div className="flex items-center gap-4 bg-black/50 backdrop-blur-sm rounded-full px-6 py-3">
          {/* Play/Pause */}
          <button
            onClick={() => setIsPlaying(!isPlaying)}
            className="p-2 text-white hover:bg-white/20 rounded-full transition-colors"
          >
            {isPlaying ? <Pause className="w-6 h-6" /> : <Play className="w-6 h-6" />}
          </button>

          {/* Duration selector */}
          <div className="flex items-center gap-2 text-white/80">
            <Clock className="w-4 h-4" />
            <select
              value={duration}
              onChange={(e) => setDuration(Number(e.target.value))}
              className="bg-transparent text-white text-sm border-none outline-none cursor-pointer"
            >
              {DURATION_OPTIONS.map((d) => (
                <option key={d} value={d} className="bg-black text-white">
                  {d}s
                </option>
              ))}
            </select>
          </div>

          {/* Dot indicators */}
          <div className="flex items-center gap-1">
            {entriesWithPhotos.slice(0, 10).map((_, idx) => (
              <button
                key={idx}
                onClick={() => {
                  setCurrentIndex(idx);
                  setProgress(0);
                }}
                className={`w-2 h-2 rounded-full transition-colors ${
                  idx === currentIndex ? 'bg-white' : 'bg-white/40 hover:bg-white/60'
                }`}
              />
            ))}
            {entriesWithPhotos.length > 10 && (
              <span className="text-white/60 text-xs ml-1">+{entriesWithPhotos.length - 10}</span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

