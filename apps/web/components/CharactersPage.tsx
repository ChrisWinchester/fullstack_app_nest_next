'use client';

import { useQueryState } from 'nuqs';
import { CharacterCard } from './CharacterCard';
import { CharacterFilters } from './CharacterFilters';
import { useCharacters } from '../lib/use-characters';
import type { Gender, Status } from '../__generated__/graphql';

export function CharactersPage() {
  const [status] = useQueryState<Status | ''>('status', {
    defaultValue: '',
    parse: (v): Status | '' => (v as Status | ''),
    serialize: (v) => v,
  });

  const [gender] = useQueryState<Gender | ''>('gender', {
    defaultValue: '',
    parse: (v): Gender | '' => (v as Gender | ''),
    serialize: (v) => v,
  });

  const [search] = useQueryState('search', { defaultValue: '' });

  const { data, isLoading, isError } = useCharacters({
    filter: {
      status: status || undefined,
      gender: gender || undefined,
      search: search || undefined,
    },
  });

  return (
    <>
      <CharacterFilters />

      {isLoading && (
        <div className="state-message">
          <div className="spinner" />
          <p>Loading characters...</p>
        </div>
      )}

      {isError && (
        <div className="state-message error">
          <p>Failed to load characters. Make sure the API is running on port 3000.</p>
        </div>
      )}

      {data && (
        <>
          <p className="result-count">
            {data.characters.length} character{data.characters.length !== 1 ? 's' : ''} found
          </p>
          {data.characters.length === 0 ? (
            <div className="state-message">
              <p>No characters match the current filters.</p>
            </div>
          ) : (
            <div className="character-grid">
              {data.characters.map((character) => (
                <CharacterCard key={character.id} character={character} />
              ))}
            </div>
          )}
        </>
      )}
    </>
  );
}
