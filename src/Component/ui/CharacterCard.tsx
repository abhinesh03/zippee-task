import React from 'react';
import type { Character } from '../../types';


interface CharacterCardProps {
  character: Character;
  speciesName: string;
  onClick: () => void;
}

const speciesColors: Record<string, string> = {
  Human: 'bg-blue-100 border-blue-300',
  Droid: 'bg-gray-100 border-gray-300',
  Wookiee: 'bg-amber-100 border-amber-300',
  Rodian: 'bg-green-100 border-green-300',
  Hutt: 'bg-purple-100 border-purple-300',
  unknown: 'bg-slate-100 border-slate-300',
};

export const CharacterCard: React.FC<CharacterCardProps> = ({ character, speciesName, onClick }) => {
  const color = speciesColors[speciesName] || speciesColors['unknown'];
  const characterId = character.url.split('/').slice(-2, -1)[0];

  return (
    <div
      onClick={onClick}
      className={`relative overflow-hidden rounded-xl border-2 ${color} cursor-pointer transform transition-all hover:scale-105 hover:shadow-2xl`}
    >
      <img
        src={`https://picsum.photos/seed/${characterId}/400/300`}
        alt={character.name}
        className="w-full h-48 object-cover"
      />
      <div className="p-4 bg-gradient-to-t from-black/80 to-transparent absolute inset-0 flex items-end">
        <h3 className="text-xl font-bold text-white drop-shadow-lg">{character.name}</h3>
      </div>
      <div className="absolute top-2 right-2 bg-black/50 px-2 py-1 rounded-lg">
        <span className="text-xs font-semibold">{speciesName}</span>
      </div>
    </div>
  );
};