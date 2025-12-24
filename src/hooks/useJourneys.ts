import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { supabase } from '../lib/supabase';
import type { Journey, NewJourney } from '../lib/types';

const JOURNEYS_TABLE = 'journeys';

// Fetch all journeys
export function useJourneys() {
  return useQuery({
    queryKey: ['journeys'],
    queryFn: async () => {
      const { data, error } = await supabase
        .from(JOURNEYS_TABLE)
        .select('*')
        .order('created_at', { ascending: false });

      if (error) throw error;
      return data as Journey[];
    },
  });
}

// Create a new journey
export function useCreateJourney() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (newJourney: NewJourney) => {
      const { data, error } = await supabase
        .from(JOURNEYS_TABLE)
        .insert([newJourney])
        .select()
        .single();

      if (error) throw error;
      return data as Journey;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['journeys'] });
    },
  });
}

// Update a journey
export function useUpdateJourney() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ id, updates }: { id: string; updates: Partial<NewJourney> }) => {
      const { data, error } = await supabase
        .from(JOURNEYS_TABLE)
        .update(updates)
        .eq('id', id)
        .select()
        .single();

      if (error) throw error;
      return data as Journey;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['journeys'] });
      queryClient.invalidateQueries({ queryKey: ['entries'] });
    },
  });
}

// Delete a journey
export function useDeleteJourney() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (id: string) => {
      const { error } = await supabase
        .from(JOURNEYS_TABLE)
        .delete()
        .eq('id', id);

      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['journeys'] });
      queryClient.invalidateQueries({ queryKey: ['entries'] });
    },
  });
}

