import React, { useState, useEffect, useCallback } from 'react';
 
import { LoginScreen } from './auth/LoginScreen';
import { Header } from './layout/Header';
import { SearchBar } from './ui/SearchBar';
import { FilterSelect } from './ui/FilterSelect';
import { CharacterCard } from './ui/CharacterCard';
import { CharacterModal } from './ui/CharacterModal';
import { Pagination } from './layout/Pagination';
import { LoadingSpinner } from './ui/LoadingSpinner';
import { swapi } from '../services/swapi';
import type { Character, Planet, Film, Species } from '../types';
import { useFilters } from '../hooks/useFilters';
import { useAuth } from '../hooks/useAuth';

export const App: React.FC = () => {
  const { user, isLoading: authLoading } = useAuth();
  const [characters, setCharacters] = useState<Character[]>([]);
  const [planets, setPlanets] = useState<Record<string, Planet>>({});
  const [films, setFilms] = useState<Record<string, Film>>({});
  const [speciesMap, setSpeciesMap] = useState<Record<string, Species>>({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [searchTerm, setSearchTerm] = useState('');
  const [homeworldFilter, setHomeworldFilter] = useState('');
  const [filmFilter, setFilmFilter] = useState('');
  const [speciesFilter, setSpeciesFilter] = useState('');
  const [selectedCharacter, setSelectedCharacter] = useState<Character | null>(null);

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

  // Fetch supporting data
  useEffect(() => {
    const fetchSupportingData = async () => {
      const planetUrls = characters.map(c => c.homeworld).filter(Boolean);
      const filmUrls = characters.flatMap(c => c.films);
      const speciesUrls = characters.flatMap(c => c.species);

      const fetchUnique = async <T,>(
        urls: string[],
        cache: Record<string, T>,
        setter: React.Dispatch<React.SetStateAction<Record<string, T>>>
      ) => {
        const newData: Record<string, T> = { ...cache };
        for (const url of urls) {
          if (!newData[url]) {
            try {
              const fullUrl = url.replace('https://swapi.dev/api', '');
              const data = await swapi.get(fullUrl) as T;
              newData[url] = data;
            // eslint-disable-next-line @typescript-eslint/no-unused-vars
            } catch (e) { /* ignore */ }
          }
        }
        setter(newData);
      };

      await Promise.all([
        fetchUnique<Planet>(planetUrls, planets, setPlanets),
        fetchUnique<Film>(filmUrls, films, setFilms),
        fetchUnique<Species>(speciesUrls, speciesMap, setSpeciesMap),
      ]);
    };

    if (characters.length > 0) fetchSupportingData();
  }, [characters]);

  const filteredCharacters = useFilters(characters, searchTerm, homeworldFilter, filmFilter, speciesFilter);

  const homeworldOptions = Object.entries(planets).map(([url, p]) => ({ value: url, label: p.name }));
  const filmOptions = Object.entries(films).map(([url, f]) => ({ value: url, label: f.title }));
  const speciesOptions = Object.entries(speciesMap).map(([url, s]) => ({ value: url, label: s.name }));

  if (authLoading) return <LoadingSpinner />;
  if (!user) return <LoginScreen />;

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Header />

      <div className="max-w-7xl mx-auto px-4 py-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
          <SearchBar value={searchTerm} onChange={setSearchTerm} placeholder="Search characters..." />
          <FilterSelect value={homeworldFilter} onChange={setHomeworldFilter} options={homeworldOptions} placeholder="All Homeworlds" />
          <FilterSelect value={filmFilter} onChange={setFilmFilter} options={filmOptions} placeholder="All Films" />
          <FilterSelect value={speciesFilter} onChange={setSpeciesFilter} options={speciesOptions} placeholder="All Species" />
        </div>

        {loading && <LoadingSpinner />}
        {error && (
          <div className="text-center py-12">
            <p className="text-red-400 mb-4">{error}</p>
            <button onClick={fetchCharacters} className="px-6 py-2 bg-yellow-400 text-black rounded-lg hover:bg-yellow-300">
              Retry
            </button>
          </div>
        )}
        {!loading && !error && filteredCharacters.length === 0 && (
          <p className="text-center text-gray-400 py-12">No characters found.</p>
        )}

        {!loading && !error && filteredCharacters.length > 0 && (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mb-8">
              {filteredCharacters.map(char => {
                const speciesName = char.species.length > 0 ? speciesMap[char.species[0]]?.name || 'unknown' : 'unknown';
                return (
                  <CharacterCard
                    key={char.url}
                    character={char}
                    speciesName={speciesName}
                    onClick={() => setSelectedCharacter(char)}
                  />
                );
              })}
            </div>
            <Pagination page={page} totalPages={totalPages} onPageChange={setPage} />
          </>
        )}
      </div>

      {selectedCharacter && (
        <CharacterModal
          character={selectedCharacter}
          planet={selectedCharacter.homeworld ? planets[selectedCharacter.homeworld] : null}
          filmCount={selectedCharacter.films.length}
          onClose={() => setSelectedCharacter(null)}
        />
      )}
    </div>
  );
};