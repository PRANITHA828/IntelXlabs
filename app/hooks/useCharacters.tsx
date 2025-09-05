// hooks/useCharacters.ts
'use client'

import { useInfiniteQuery } from '@tanstack/react-query'
import { fetchCharacters, getNextPageParam } from '../../lib/characters'

export function useCharacters() {
  return useInfiniteQuery({
    queryKey: ['characters'],
    queryFn: fetchCharacters,
    initialPageParam: 1,
    getNextPageParam,
  })
}