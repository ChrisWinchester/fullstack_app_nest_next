'use client';

import { useQueryState } from 'nuqs';
import type { Gender, Status } from '../__generated__/graphql';

export function CharacterFilters() {
  const [status, setStatus] = useQueryState<Status | ''>('status', {
    defaultValue: '',
    parse: (v): Status | '' => (v as Status | ''),
    serialize: (v) => v,
  });

  const [gender, setGender] = useQueryState<Gender | ''>('gender', {
    defaultValue: '',
    parse: (v): Gender | '' => (v as Gender | ''),
    serialize: (v) => v,
  });

  const [search, setSearch] = useQueryState('search', {
    defaultValue: '',
  });

  return (
    <div className="filters">
      <div className="filter-group">
        <label htmlFor="search-input" className="filter-label">Search</label>
        <input
          id="search-input"
          type="text"
          placeholder="Search by name or description..."
          value={search}
          onChange={(e) => setSearch(e.target.value || null)}
          className="filter-input"
        />
      </div>

      <div className="filter-group">
        <label htmlFor="status-select" className="filter-label">Status</label>
        <select
          id="status-select"
          value={status}
          onChange={(e) => setStatus((e.target.value as Status) || null)}
          className="filter-select"
        >
          <option value="">All Statuses</option>
          <option value="ALIVE">Alive</option>
          <option value="DEAD">Dead</option>
          <option value="UNKNOWN">Unknown</option>
        </select>
      </div>

      <div className="filter-group">
        <label htmlFor="gender-select" className="filter-label">Gender</label>
        <select
          id="gender-select"
          value={gender}
          onChange={(e) => setGender((e.target.value as Gender) || null)}
          className="filter-select"
        >
          <option value="">All Genders</option>
          <option value="MALE">Male</option>
          <option value="FEMALE">Female</option>
          <option value="UNKNOWN">Unknown</option>
        </select>
      </div>

      {(status || gender || search) && (
        <button
          onClick={() => {
            setStatus(null);
            setGender(null);
            setSearch(null);
          }}
          className="clear-button"
        >
          Clear Filters
        </button>
      )}
    </div>
  );
}
