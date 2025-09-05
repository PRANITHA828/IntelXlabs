// lib/charactersApi.ts

// Fetch function for Rick & Morty characters
export async function fetchCharacters({ pageParam = 1 }) {
  const res = await fetch(`https://rickandmortyapi.com/api/character?page=${pageParam}`)
  if (!res.ok) {
    throw new Error('Failed to fetch characters')
  }
  return res.json()
}

// Extracts the next page from API response
export function getNextPageParam(lastPage : any) {
  if (lastPage.info.next) {
    const nextPage = new URL(lastPage.info.next).searchParams.get('page')
    return Number(nextPage)
  }
  return undefined
}
