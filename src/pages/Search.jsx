import { useEffect, useState } from 'react';
import CourseCard from '../components/CourseCard.jsx';
import LessonCard from '../components/LessonCard.jsx';
import { IconSearch } from '../components/icons.jsx';
import { searchCourses, searchLessons } from '../data/service.js';

// Search covers series and single lessons: a guest looking for
// "Bordeaux" finds "Cabernet Sauvignon in Bordeaux" as its own
// completable lesson. Results group Series first, Lessons second;
// an empty query shows the full series grid.
export default function Search() {
  const [query, setQuery] = useState('');
  const [series, setSeries] = useState([]);
  const [lessons, setLessons] = useState([]);

  useEffect(() => {
    let live = true;
    Promise.all([searchCourses(query), searchLessons(query)]).then(([s, l]) => {
      if (!live) return;
      setSeries(s);
      setLessons(l);
    });
    return () => {
      live = false;
    };
  }, [query]);

  const searching = query.trim().length > 0;
  const nothing = searching && series.length === 0 && lessons.length === 0;

  return (
    <main className="page">
      <h1 className="page-title">Search</h1>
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
        <>
          <p className="search-suggested-label" id="search-suggested-label">
            Suggested searches
          </p>
          <div className="search-chips" role="group" aria-labelledby="search-suggested-label">
            {['Cabernet', 'Napa', 'Sparkling', 'Grapevine', 'Selling'].map((term) => (
              <button key={term} type="button" className="chip-btn" onClick={() => setQuery(term)}>
                {term}
              </button>
            ))}
          </div>
        </>
      )}
      {nothing ? (
        <p className="empty-note">
          Nothing for “{query}”, yet. Try a grape, a region, or a method.
        </p>
      ) : (
        <>
          {series.length > 0 && (
            <section aria-label="Series results">
              <h2 className="search-group-title">{searching ? 'Series' : 'All series'}</h2>
              <div className="poster-grid">
                {series.map((c) => (
                  <CourseCard key={c.id} course={c} />
                ))}
              </div>
            </section>
          )}
          {searching && lessons.length > 0 && (
            <section aria-label="Lesson results">
              <h2 className="search-group-title">Lessons</h2>
              <div className="poster-grid">
                {lessons.map((lesson) => (
                  <LessonCard key={lesson.lessonId} episode={lesson} />
                ))}
              </div>
            </section>
          )}
        </>
      )}
    </main>
  );
}
