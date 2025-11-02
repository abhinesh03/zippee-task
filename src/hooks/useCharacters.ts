import { useState, useEffect, useCallback } from 'react';
import { swapi } from '../services/swapi';
import type { Character } from '../types';

interface UseCharactersReturn {
  characters: Character[];
  loading: boolean;
  error: string | null;
  page: number;
  totalPages: number;
  setPage: (page: number) => void;
  refetch: () => void;
}

export const useCharacters = (page: number): UseCharactersReturn => {
  const [characters, setCharacters] = useState<Character[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [totalPages, setTotalPages] = useState(1);

  const fetchCharacters = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await swapi.get<{ results: Character[]; count: number }>(`/people/?page=${page}`);
      setCharacters(data.results);
      setTotalPages(Math.ceil(data.count / 10));
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    } catch (err) {
      setError('Failed to fetch characters.');
    } finally {
      setLoading(false);
    }
  }, [page]);

  useEffect(() => {
    fetchCharacters();
  }, [fetchCharacters]);

  return { characters, loading, error, page, totalPages, setPage: () => {}, refetch: fetchCharacters };
};