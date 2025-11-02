
export interface Character {
  name: string;
  height: string;
  mass: string;
  birth_year: string;
  films: string[];
  species: string[];
  homeworld: string;
  created: string;
  url: string;
}

export interface Planet {
  name: string;
  terrain: string;
  climate: string;
  population: string;
}

export interface Film {
  title: string;
  url: string;
}

export interface Species {
  name: string;
  url: string;
}