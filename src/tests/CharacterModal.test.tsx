import { render, screen, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom';
import type { Character, Planet } from '../types';
import { CharacterModal } from '../Component/ui/CharacterModal';
// import { CharacterModal } from '../components/ui/CharacterModal';
// import { Character, Planet } from '../types';
import { test, jest } from '@jest/globals';

const mockCharacter: Character = {
  name: 'Luke Skywalker',
  height: '172',
  mass: '77',
  birth_year: '19BBY',
  films: ['https://swapi.dev/api/films/1/'],
  species: [],
  homeworld: 'https://swapi.dev/api/planets/1/',
  created: '2014-12-09T13:50:51.644000Z',
  url: 'https://swapi.dev/api/people/1/'
};

const mockPlanet: Planet = {
  name: 'Tatooine',
  terrain: 'desert',
  climate: 'arid',
  population: '200000'
};

test('modal displays character details and closes on overlay click', () => {
  const handleClose = jest.fn();
  render(
    <CharacterModal
      character={mockCharacter}
      planet={mockPlanet}
      filmCount={1}
      onClose={handleClose}
    />
  );

  expect(screen.getByText('Luke Skywalker')).toBeInTheDocument();
  expect(screen.getByText('1.72 m')).toBeInTheDocument();
  expect(screen.getByText('77 kg')).toBeInTheDocument();
  expect(screen.getByText('Tatooine')).toBeInTheDocument();

  fireEvent.click(screen.getByRole('button', { name: /close/i }));
  expect(handleClose).toHaveBeenCalled();
});
}
