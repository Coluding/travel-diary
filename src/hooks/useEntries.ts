import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { supabase, ENTRIES_TABLE } from '../lib/supabase';
import type { TravelEntry, NewTravelEntry } from '../lib/types';

// Fetch all entries
export function useEntries() {
  return useQuery({
    queryKey: ['entries'],
    queryFn: async () => {
      const { data, error } = await supabase
        .from(ENTRIES_TABLE)
        .select('*')
        .order('entry_date', { ascending: false });

      if (error) throw error;
      return data as TravelEntry[];
    },
  });
}

// Fetch a single entry by ID
export function useEntry(id: string) {
  return useQuery({
    queryKey: ['entry', id],
    queryFn: async () => {
      const { data, error } = await supabase
        .from(ENTRIES_TABLE)
        .select('*')
        .eq('id', id)
        .single();

      if (error) throw error;
      return data as TravelEntry;
    },
    enabled: !!id,
  });
}

// Create a new entry
export function useCreateEntry() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (newEntry: NewTravelEntry) => {
      const { data, error } = await supabase
        .from(ENTRIES_TABLE)
        .insert([newEntry])
        .select()
        .single();

      if (error) throw error;
      return data as TravelEntry;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['entries'] });
    },
  });
}

// Update an existing entry
export function useUpdateEntry() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ id, updates }: { id: string; updates: Partial<NewTravelEntry> }) => {
      const { data, error } = await supabase
        .from(ENTRIES_TABLE)
        .update(updates)
        .eq('id', id)
        .select()
        .single();

      if (error) throw error;
      return data as TravelEntry;
    },
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ['entries'] });
      queryClient.invalidateQueries({ queryKey: ['entry', data.id] });
    },
  });
}

// Delete an entry
export function useDeleteEntry() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (id: string) => {
      const { error } = await supabase
        .from(ENTRIES_TABLE)
        .delete()
        .eq('id', id);

      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['entries'] });
    },
  });
}

