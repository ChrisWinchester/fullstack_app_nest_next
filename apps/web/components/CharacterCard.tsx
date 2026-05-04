import type { GetCharactersQuery } from '../__generated__/graphql';

type Character = GetCharactersQuery['characters'][number];

const statusColors: Record<string, string> = {
  ALIVE: '#4caf50',
  DEAD: '#f44336',
  UNKNOWN: '#9e9e9e',
};

export function CharacterCard({ character }: { character: Character }) {
  const statusColor = statusColors[character.status] ?? '#9e9e9e';

  return (
    <div className="character-card">
      <div className="character-image-wrapper">
        <img
          src={character.image}
          alt={character.name}
          className="character-image"
          loading="lazy"
        />
      </div>
      <div className="character-info">
        <h3 className="character-name">{character.name}</h3>
        <div className="character-badges">
          <span className="badge" style={{ backgroundColor: statusColor }}>
            {character.status}
          </span>
          <span className="badge badge-gender">{character.gender}</span>
        </div>
        <p className="character-description">{character.description}</p>
      </div>
    </div>
  );
}
