import { useEffect, useState } from 'react';
import CourseCard from '../components/CourseCard.jsx';
import { IconSearch } from '../components/icons.jsx';
import { searchCourses } from '../data/service.js';

export default function Search() {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);

  useEffect(() => {
    let live = true;
    searchCourses(query).then((r) => {
      if (live) setResults(r);
    });
    return () => {
      live = false;
    };
  }, [query]);

  return (
    <main className="page">
      <div className="search-box">
        <IconSearch />
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Try “Bordeaux”, “pairing”, “basics”…"
          aria-label="Search courses"
          autoFocus
        />
      </div>
      {!query && (
        <div className="search-chips" aria-label="Popular searches">
          {['Basics', 'Bordeaux', 'Pairing', 'Champagne', 'Professional'].map((term) => (
            <button key={term} type="button" className="chip-btn" onClick={() => setQuery(term)}>
              {term}
            </button>
          ))}
        </div>
      )}
      {results.length > 0 ? (
        <div className="poster-grid">
          {results.map((c) => (
            <CourseCard key={c.id} course={c} />
          ))}
        </div>
      ) : (
        <p className="empty-note">
          Nothing for “{query}” — yet. Try a grape, a region, or start with the basics.
        </p>
      )}
    </main>
  );
}
