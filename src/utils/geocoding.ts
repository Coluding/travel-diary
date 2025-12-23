// Nominatim API for geocoding (OpenStreetMap)
// Free to use, no API key required

export interface LocationSuggestion {
  display_name: string;
  lat: string;
  lon: string;
  place_id: number;
  type: string;
  importance: number;
}

/**
 * Search for locations using Nominatim (OpenStreetMap) API
 * @param query - The search query (e.g., "Berlin", "Paris, France")
 * @returns Array of location suggestions
 */
export async function searchLocations(query: string): Promise<LocationSuggestion[]> {
  if (!query || query.length < 2) {
    return [];
  }

  try {
    const response = await fetch(
      `https://nominatim.openstreetmap.org/search?` +
      new URLSearchParams({
        q: query,
        format: 'json',
        limit: '5',
        addressdetails: '1',
        'accept-language': 'de,en',
      }),
      {
        headers: {
          'User-Agent': 'Reisetagebuch/1.0', // Required by Nominatim
        },
      }
    );

    if (!response.ok) {
      throw new Error('Failed to fetch locations');
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Error searching locations:', error);
    return [];
  }
}

/**
 * Format a location suggestion for display
 * @param suggestion - The location suggestion
 * @returns Formatted string
 */
export function formatLocationName(suggestion: LocationSuggestion): string {
  return suggestion.display_name;
}

/**
 * Get coordinates from a location suggestion
 * @param suggestion - The location suggestion
 * @returns Object with latitude and longitude
 */
export function getCoordinates(suggestion: LocationSuggestion): { lat: number; lon: number } {
  return {
    lat: parseFloat(suggestion.lat),
    lon: parseFloat(suggestion.lon),
  };
}

