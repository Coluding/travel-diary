// Core data types for the travel diary application

export interface User {
  id: string;
  name: string;
  color: string; // For visual distinction in the UI
}

export interface TravelEntry {
  id: string;
  created_at: string;
  user_id: string;
  title: string;
  content: string;
  location_name: string;
  latitude: number;
  longitude: number;
  entry_date: string;
  photos: string[];
}

export interface NewTravelEntry {
  user_id: string;
  title: string;
  content: string;
  location_name: string;
  latitude: number;
  longitude: number;
  entry_date: string;
  photos?: string[];
}

export interface Location {
  name: string;
  latitude: number;
  longitude: number;
}

export type ViewType = 'map' | 'timeline' | 'recent' | 'feed';

export interface ZoomLevel {
  level: number; // 0 = zoomed out, 1 = normal, 2 = zoomed in
}

