// lib/charactersApi.ts

// Fetch function for Rick & Morty characters
export async function fetchCharacters({ pageParam = 1 }) {
  const res = await fetch(`https://rickandmortyapi.com/api/character?page=${pageParam}`)
  if (!res.ok) {
    throw new Error('Failed to fetch characters')
  }
  return res.json()
}

// Type for Rick & Morty API response
interface CharactersApiResponse {
  info: {
    count: number;
    pages: number;
    next: string | null;
    prev: string | null;
  };
  results: Character[];
}

export interface Character {
  id: number;
  name: string;
  status: string;
  species: string;
  type: string;
  gender: string;
  origin: {
    name: string;
    url: string;
  };
  location: {
    name: string;
    url: string;
  };
  image: string;
  episode: string[];
  url: string;
  created: string;
}

// Extracts the next page from API response
export function getNextPageParam(lastPage: CharactersApiResponse) {
  if (lastPage.info.next) {
    const nextPage = new URL(lastPage.info.next).searchParams.get('page');
    return nextPage ? Number(nextPage) : undefined;
  }
  return undefined;
}
