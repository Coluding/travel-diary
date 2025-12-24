import { useState } from 'react';
import {
  generateDestinationRecommendations,
  generateJourneySuggestions,
  generateJourneySummary,
  generateTravelTips,
  generateLocationActivities,
} from '../services/ai/openai';

interface UseAIState {
  loading: boolean;
  error: string | null;
  result: string | null;
}

export function useAI() {
  const [state, setState] = useState<UseAIState>({
    loading: false,
    error: null,
    result: null,
  });

  const getDestinationRecommendations = async (
    visitedLocations: string[],
    preferences: string,
    budget: string,
    season: string
  ) => {
    setState({ loading: true, error: null, result: null });
    try {
      const result = await generateDestinationRecommendations(
        visitedLocations,
        preferences,
        budget,
        season
      );
      setState({ loading: false, error: null, result });
      return result;
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Failed to generate recommendations';
      setState({ loading: false, error: errorMessage, result: null });
      throw error;
    }
  };

  const getJourneySuggestions = async (
    currentJourneyLocations: string[],
    travelStyle: string,
    duration: string,
    budget: string
  ) => {
    setState({ loading: true, error: null, result: null });
    try {
      const result = await generateJourneySuggestions(
        currentJourneyLocations,
        travelStyle,
        duration,
        budget
      );
      setState({ loading: false, error: null, result });
      return result;
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Failed to generate suggestions';
      setState({ loading: false, error: errorMessage, result: null });
      throw error;
    }
  };

  const getJourneySummary = async (
    journeyName: string,
    locations: string[],
    entryCount: number,
    duration: string
  ) => {
    setState({ loading: true, error: null, result: null });
    try {
      const result = await generateJourneySummary(journeyName, locations, entryCount, duration);
      setState({ loading: false, error: null, result });
      return result;
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Failed to generate summary';
      setState({ loading: false, error: errorMessage, result: null });
      throw error;
    }
  };

  const getTravelTips = async (locations: string[], travelStyle: string) => {
    setState({ loading: true, error: null, result: null });
    try {
      const result = await generateTravelTips(locations, travelStyle);
      setState({ loading: false, error: null, result });
      return result;
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Failed to generate tips';
      setState({ loading: false, error: errorMessage, result: null });
      throw error;
    }
  };

  const generateActivities = async (
    location: string,
    activityType: string,
    duration: string
  ) => {
    setState({ loading: true, error: null, result: null });
    try {
      const result = await generateLocationActivities(location, activityType, duration);
      setState({ loading: false, error: null, result });
      return result;
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Fehler beim Generieren der Aktivitäten';
      setState({ loading: false, error: errorMessage, result: null });
      throw error;
    }
  };

  const clearResult = () => {
    setState({ loading: false, error: null, result: null });
  };

  return {
    ...state,
    getDestinationRecommendations,
    getJourneySuggestions,
    getJourneySummary,
    getTravelTips,
    generateActivities,
    clearResult,
  };
}

