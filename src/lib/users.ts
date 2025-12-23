import type { User } from './types';

// The three users of the travel diary
export const USERS: User[] = [
  {
    id: 'birgit',
    name: 'Birgit',
    color: '#ec4899', // Pink
  },
  {
    id: 'lukas',
    name: 'Lukas',
    color: '#3b82f6', // Blue
  },
  {
    id: 'wolfgang',
    name: 'Wolfgang',
    color: '#22c55e', // Green
  },
];

// Helper to get a user by ID
export function getUserById(id: string): User | undefined {
  return USERS.find(user => user.id === id);
}

// Helper to get user name by ID (with fallback)
export function getUserName(id: string): string {
  return getUserById(id)?.name ?? 'Unbekannt';
}

// Helper to get user color by ID (with fallback)
export function getUserColor(id: string): string {
  return getUserById(id)?.color ?? '#6b7280';
}

