import React from 'react';
import { X } from 'lucide-react';
// import { Character, Planet } from '../../types';
import { formatDate, formatHeight, formatPopulation } from '../../utils/formatters';
import { Button } from './Button';
import type { Character, Planet } from '../../types';

interface CharacterModalProps {
  character: Character;
  planet: Planet | null;
  filmCount: number;
  onClose: () => void;
}

export const CharacterModal: React.FC<CharacterModalProps> = ({ character, planet, filmCount, onClose }) => {
  const characterId = character.url.split('/').slice(-2, -1)[0];

  return (
    <div className="fixed inset-0 bg-black/80 flex items-center justify-center p-4 z-50" onClick={onClose}>
      <div
        className="bg-gray-800 rounded-2xl max-w-2xl w-full max-h-screen overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative">
          <img
            src={`https://picsum.photos/seed/${characterId}/800/400`}
            alt={character.name}
            className="w-full h-64 object-cover rounded-t-2xl"
          />
          <Button
            onClick={onClose}
            className="absolute top-4 right-4 p-2 bg-black/50 rounded-full hover:bg-black/70 transition-colors"
          >
            <X className="w-6 h-6" />
          </Button>
          <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-6">
            <h2 className="text-3xl font-bold text-white drop-shadow-lg">{character.name}</h2>
          </div>
        </div>

        <div className="p-6 space-y-6">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <p className="text-sm text-gray-400">Height</p>
              <p className="text-lg font-semibold">{formatHeight(character.height)}</p>
            </div>
            <div>
              <p className="text-sm text-gray-400">Mass</p>
              <p className="text-lg font-semibold">{character.mass === 'unknown' ? 'Unknown' : `${character.mass} kg`}</p>
            </div>
            <div>
              <p className="text-sm text-gray-400">Birth Year</p>
              <p className="text-lg font-semibold">{character.birth_year}</p>
            </div>
            <div>
              <p className="text-sm text-gray-400">Films</p>
              <p className="text-lg font-semibold">{filmCount}</p>
            </div>
            <div>
              <p className="text-sm text-gray-400">Date Added</p>
              <p className="text-lg font-semibold">{formatDate(character.created)}</p>
            </div>
          </div>

          {planet && (
            <div className="border-t border-gray-700 pt-6">
              <h3 className="text-xl font-bold mb-4 text-yellow-400">Homeworld</h3>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-gray-400">Name</p>
                  <p className="text-lg font-semibold">{planet.name}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-400">Population</p>
                  <p className="text-lg font-semibold">{formatPopulation(planet.population)}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-400">Terrain</p>
                  <p className="text-lg font-semibold capitalize">{planet.terrain}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-400">Climate</p>
                  <p className="text-lg font-semibold capitalize">{planet.climate}</p>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};