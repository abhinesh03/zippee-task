import { useMemo } from 'react';
import type { Character } from '../types';


export const useFilters = (
  characters: Character[],
  searchTerm: string,
  homeworldFilter: string,
  filmFilter: string,
  speciesFilter: string
) => {
  return useMemo(() => {
    return characters.filter(char => {
      const matchesSearch = char.name.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesHomeworld = !homeworldFilter || char.homeworld === homeworldFilter;
      const matchesFilm = !filmFilter || char.films.includes(filmFilter);
      const matchesSpecies = !speciesFilter || char.species.includes(speciesFilter);
      return matchesSearch && matchesHomeworld && matchesFilm && matchesSpecies;
    });
  }, [characters, searchTerm, homeworldFilter, filmFilter, speciesFilter]);
};