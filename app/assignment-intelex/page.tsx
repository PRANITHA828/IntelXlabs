// app/characters/page.tsx
'use client'

import React from 'react'
import { useCharacters } from '../hooks/useCharacters'
import Image from 'next/image'
import { Character } from '../../lib/characters'

export default function Characters() {
  const {
    data,
    error,
    fetchNextPage,
    hasNextPage,
    isFetching,
    isFetchingNextPage,
    status,
  } = useCharacters()

  if (status === 'pending') {
    return (
      <div className="flex justify-center items-center h-screen">
        <p className="text-lg font-medium text-gray-600">Loading...</p>
      </div>
    )
  }

  if (status === 'error') {
    return (
      <div className="flex justify-center items-center h-screen">
        <p className="text-red-500">Error: {(error as Error).message}</p>
      </div>
    )
  }

  return (
    <div className="p-6 max-w-6xl mx-auto">
      <h1 className="text-3xl font-bold mb-6 text-center text-green-600">
        Rick & Morty Characters
      </h1>

      {/* Grid of Characters */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {data?.pages.map((page, i) => (
          <React.Fragment key={i}>
            {page.results.map((character: Character) => (
              <div
                key={character.id}
                className="bg-white rounded-xl shadow-md hover:shadow-xl transition-shadow duration-300 overflow-hidden"
              >
                <Image
                  src={character.image}
                  alt={character.name}
                  width={300}
                  height={300}
                  className="w-full h-48 object-cover"
                />
                <div className="p-4">
                  <h2 className="text-lg font-semibold text-gray-800">
                    {character.name}
                  </h2>
                  <p className="text-sm text-gray-500">{character.species}</p>
                  <p
                    className={`text-sm mt-2 font-medium ${
                      character.status === 'Alive'
                        ? 'text-green-600'
                        : character.status === 'Dead'
                        ? 'text-red-600'
                        : 'text-gray-500'
                    }`}
                  >
                    {character.status}
                  </p>
                </div>
              </div>
            ))}
          </React.Fragment>
        ))}
      </div>

      {/* Load More Button */}
      <div className="mt-8 flex justify-center">
        <button
          onClick={() => fetchNextPage()}
          disabled={!hasNextPage || isFetchingNextPage}
          className="px-6 py-2 bg-green-600 text-white font-medium rounded-lg shadow hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isFetchingNextPage
            ? 'Loading more...'
            : hasNextPage
            ? 'Load More'
            : 'Nothing more to load'}
        </button>
      </div>

      {/* Bottom Fetching Indicator */}
      {isFetching && !isFetchingNextPage && (
        <p className="text-center text-gray-500 mt-2">Fetching...</p>
      )}
    </div>
  )
}
