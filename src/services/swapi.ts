const BASE_URL = 'https://swapi.dev/api';

export const swapi = {
  get: async <T>(endpoint: string): Promise<T> => {
    const response = await fetch(`${BASE_URL}${endpoint}`);
    if (!response.ok) throw new Error('Failed to fetch');
    return response.json();
  }
};