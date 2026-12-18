import { useEffect, useState } from 'react';
import CourseCard from '../components/CourseCard.jsx';
import LessonCard from '../components/LessonCard.jsx';
import { IconSearch } from '../components/icons.jsx';
import { searchCourses, searchLessons } from '../data/service.js';

// Search covers series AND single lessons (episodes): a guest looking for
// "Bordeaux" finds "Cabernet Sauvignon in Bordeaux" as its own completable
// episode. Results group Series first, Episodes
// second; empty query keeps the full series grid.
export default function Search() {
  const [query, setQuery] = useState('');
  const [series, setSeries] = useState([]);
  const [episodes, setEpisodes] = useState([]);

  useEffect(() => {
    let live = true;
    Promise.all([searchCourses(query), searchLessons(query)]).then(([s, e]) => {
      if (!live) return;
      setSeries(s);
      setEpisodes(e);
    });
    return () => {
      live = false;
    };
  }, [query]);

  const searching = query.trim().length > 0;
  const nothing = searching && series.length === 0 && episodes.length === 0;

  return (
    <main className="page">
      <h1 className="sr-only">Search</h1>
      <div className="search-box">
        <IconSearch />
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Try “Cabernet”, “Napa”, “selling”…"
          aria-label="Search series and lessons"
          autoFocus
        />
      </div>
      {!query && (
        <div className="search-chips" aria-label="Popular searches">
          {['Cabernet', 'Napa', 'Sparkling', 'Grapevine', 'Selling'].map((term) => (
            <button key={term} type="button" className="chip-btn" onClick={() => setQuery(term)}>
              {term}
            </button>
          ))}
        </div>
      )}
      {nothing ? (
        <p className="empty-note">
          Nothing for “{query}”, yet. Try a grape, a region, or a method.
        </p>
      ) : (
        <>
          {series.length > 0 && (
            <section aria-label="Series results">
              {searching && <div className="search-group-title">Series</div>}
              <div className="poster-grid">
                {series.map((c) => (
                  <CourseCard key={c.id} course={c} />
                ))}
              </div>
            </section>
          )}
          {searching && episodes.length > 0 && (
            <section aria-label="Episode results">
              <div className="search-group-title">Episodes</div>
              <div className="poster-grid">
                {episodes.map((episode) => (
                  <LessonCard key={episode.lessonId} episode={episode} />
                ))}
              </div>
            </section>
          )}
        </>
      )}
    </main>
  );
}
