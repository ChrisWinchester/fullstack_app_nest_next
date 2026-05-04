import { Suspense } from 'react';
import { CharactersPage } from '../components/CharactersPage';

export default function HomePage() {
  return (
    <main className="container">
      <header className="page-header">
        <h1 className="page-title">Character Manager</h1>
        <p className="page-subtitle">Browse and filter your favourite characters</p>
      </header>
      <Suspense
        fallback={
          <div className="state-message">
            <div className="spinner" />
            <p>Loading...</p>
          </div>
        }
      >
        <CharactersPage />
      </Suspense>
    </main>
  );
}
