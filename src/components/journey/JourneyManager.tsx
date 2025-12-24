import { useState } from 'react';
import { useJourneys, useCreateJourney, useUpdateJourney, useDeleteJourney } from '../../hooks/useJourneys';
import type { Journey, NewJourney } from '../../lib/types';
import { Plus, Edit2, Trash2, Save, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const JOURNEY_COLORS = [
  '#EF4444', // Red
  '#F59E0B', // Amber
  '#10B981', // Green
  '#3B82F6', // Blue
  '#8B5CF6', // Purple
  '#EC4899', // Pink
  '#14B8A6', // Teal
  '#F97316', // Orange
];

export function JourneyManager() {
  const { data: journeys = [], isLoading } = useJourneys();
  const createJourney = useCreateJourney();
  const updateJourney = useUpdateJourney();
  const deleteJourney = useDeleteJourney();

  const [isCreating, setIsCreating] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [formData, setFormData] = useState<NewJourney>({
    name: '',
    description: '',
    color: JOURNEY_COLORS[0],
    user_id: 'lukas', // TODO: Get from auth context
  });

  const handleCreate = async () => {
    if (!formData.name.trim()) return;
    
    try {
      await createJourney.mutateAsync(formData);
      setIsCreating(false);
      setFormData({ name: '', description: '', color: JOURNEY_COLORS[0], user_id: 'lukas' });
    } catch (error) {
      console.error('Error creating journey:', error);
    }
  };

  const handleUpdate = async (id: string) => {
    if (!formData.name.trim()) return;
    
    try {
      await updateJourney.mutateAsync({ id, updates: formData });
      setEditingId(null);
      setFormData({ name: '', description: '', color: JOURNEY_COLORS[0], user_id: 'lukas' });
    } catch (error) {
      console.error('Error updating journey:', error);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Diese Reise wirklich löschen? Einträge bleiben erhalten.')) return;
    
    try {
      await deleteJourney.mutateAsync(id);
    } catch (error) {
      console.error('Error deleting journey:', error);
    }
  };

  const startEdit = (journey: Journey) => {
    setEditingId(journey.id);
    setFormData({
      name: journey.name,
      description: journey.description || '',
      color: journey.color,
      user_id: journey.user_id,
    });
  };

  const cancelEdit = () => {
    setEditingId(null);
    setIsCreating(false);
    setFormData({ name: '', description: '', color: JOURNEY_COLORS[0], user_id: 'lukas' });
  };

  if (isLoading) {
    return <div className="text-center py-8">Lade Reisen...</div>;
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-primary-900">Reisen verwalten</h2>
        {!isCreating && (
          <button
            onClick={() => setIsCreating(true)}
            className="flex items-center gap-2 px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors"
          >
            <Plus className="w-4 h-4" />
            Neue Reise
          </button>
        )}
      </div>

      {/* Create Form */}
      <AnimatePresence>
        {isCreating && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="bg-white rounded-lg border-2 border-primary-200 p-4"
          >
            <JourneyForm
              formData={formData}
              setFormData={setFormData}
              onSave={handleCreate}
              onCancel={cancelEdit}
              colors={JOURNEY_COLORS}
            />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Journey List */}
      <div className="space-y-2">
        {journeys.map((journey) => (
          <div
            key={journey.id}
            className="bg-white rounded-lg border border-primary-100 p-4 hover:shadow-md transition-shadow"
          >
            {editingId === journey.id ? (
              <JourneyForm
                formData={formData}
                setFormData={setFormData}
                onSave={() => handleUpdate(journey.id)}
                onCancel={cancelEdit}
                colors={JOURNEY_COLORS}
              />
            ) : (
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div
                    className="w-4 h-4 rounded-full"
                    style={{ backgroundColor: journey.color }}
                  />
                  <div>
                    <h3 className="font-semibold text-primary-900">{journey.name}</h3>
                    {journey.description && (
                      <p className="text-sm text-primary-600">{journey.description}</p>
                    )}
                  </div>
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={() => startEdit(journey)}
                    className="p-2 text-primary-600 hover:bg-primary-50 rounded-lg transition-colors"
                  >
                    <Edit2 className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => handleDelete(journey.id)}
                    className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

// Journey Form Component
interface JourneyFormProps {
  formData: NewJourney;
  setFormData: (data: NewJourney) => void;
  onSave: () => void;
  onCancel: () => void;
  colors: string[];
}

function JourneyForm({ formData, setFormData, onSave, onCancel, colors }: JourneyFormProps) {
  return (
    <div className="space-y-3">
      <input
        type="text"
        placeholder="Reisename (z.B. Sommerurlaub 2025)"
        value={formData.name}
        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
        className="w-full px-3 py-2 border border-primary-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
      />
      <textarea
        placeholder="Beschreibung (optional)"
        value={formData.description}
        onChange={(e) => setFormData({ ...formData, description: e.target.value })}
        className="w-full px-3 py-2 border border-primary-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 resize-none"
        rows={2}
      />
      <div>
        <label className="block text-sm font-medium text-primary-700 mb-2">Farbe</label>
        <div className="flex gap-2">
          {colors.map((color) => (
            <button
              key={color}
              onClick={() => setFormData({ ...formData, color })}
              className={`w-8 h-8 rounded-full transition-transform ${
                formData.color === color ? 'ring-2 ring-primary-500 ring-offset-2 scale-110' : ''
              }`}
              style={{ backgroundColor: color }}
            />
          ))}
        </div>
      </div>
      <div className="flex gap-2 justify-end">
        <button
          onClick={onCancel}
          className="px-4 py-2 text-primary-700 hover:bg-primary-50 rounded-lg transition-colors"
        >
          <X className="w-4 h-4 inline mr-1" />
          Abbrechen
        </button>
        <button
          onClick={onSave}
          className="px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors"
        >
          <Save className="w-4 h-4 inline mr-1" />
          Speichern
        </button>
      </div>
    </div>
  );
}

