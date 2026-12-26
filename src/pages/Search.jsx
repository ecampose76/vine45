import { useEffect, useRef, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import CourseCard from '../components/CourseCard.jsx';
import LessonCard from '../components/LessonCard.jsx';
import { IconSearch } from '../components/icons.jsx';
import { searchCourses, searchLessons } from '../data/service.js';

// Search covers series and single lessons: a guest looking for
// "Bordeaux" finds "Cabernet Sauvignon in Bordeaux" as its own
// completable lesson. Results group Series first, Lessons second;
// an empty query shows the full series grid. The query lives in the
// URL (?q=), so Back, reload, and sharing keep it (2026-12-22 full
// audit, finding 13).
const LESSON_PAGE = 48;

export default function Search() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [query, setQuery] = useState(() => searchParams.get('q') ?? '');
  const [series, setSeries] = useState([]);
  const [lessons, setLessons] = useState([]);
  const [shownLessons, setShownLessons] = useState(LESSON_PAGE);
  const inputRef = useRef(null);

  // Keep the URL and the box in step both ways: typing updates the
  // URL (replace, so Back is not a tour of every keystroke), and a
  // shared or restored link fills the box.
  useEffect(() => {
    const fromUrl = searchParams.get('q') ?? '';
    if (fromUrl !== query) setQuery(fromUrl);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchParams]);

  const onQueryChange = (value) => {
    setQuery(value);
    setShownLessons(LESSON_PAGE);
    setSearchParams(value.trim() ? { q: value } : {}, { replace: true });
  };

  useEffect(() => {
    let live = true;
    // Lessons come back uncapped (a generous ceiling) so the count
    // printed is the real count; display pages through them.
    Promise.all([searchCourses(query), searchLessons(query, 500)]).then(([s, l]) => {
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
  // Autofocus is a desktop kindness and a phone ambush: the keyboard
  // opening on arrival hides the very page the visitor came to see
  // (finding 46).
  const coarsePointer = typeof window !== 'undefined'
    && window.matchMedia?.('(pointer: coarse)').matches;

  return (
    <main className="page">
      <h1 className="page-title">Search</h1>
      <div className="search-box">
        <IconSearch />
        <input
          ref={inputRef}
          type="search"
          value={query}
          onChange={(e) => onQueryChange(e.target.value)}
          placeholder="Try “Cabernet”, “Napa”, “selling”…"
          aria-label="Search courses and lessons"
          autoFocus={!coarsePointer}
        />
        {query && (
          <button
            type="button"
            className="search-clear"
            aria-label="Clear search"
            onClick={() => {
              onQueryChange('');
              inputRef.current?.focus();
            }}
          >
            ×
          </button>
        )}
      </div>
      {!query && (
        <>
          <p className="search-suggested-label" id="search-suggested-label">
            Suggested searches
          </p>
          <div className="search-chips" role="group" aria-labelledby="search-suggested-label">
            {['Cabernet', 'Napa', 'Sparkling', 'Grapevine', 'Selling'].map((term) => (
              <button key={term} type="button" className="chip-btn" onClick={() => onQueryChange(term)}>
                {term}
              </button>
            ))}
          </div>
        </>
      )}
      {nothing ? (
        <p className="empty-note">
          Nothing for “{query}”, yet. Try a grape, a region, or a topic.
        </p>
      ) : (
        <>
          {series.length > 0 && (
            <section aria-label="Course results">
              <h2 className="search-group-title">
                {searching ? `Courses (${series.length})` : 'All courses'}
              </h2>
              <div className="poster-grid">
                {series.map((c) => (
                  <CourseCard key={c.id} course={c} />
                ))}
              </div>
            </section>
          )}
          {searching && lessons.length > 0 && (
            <section aria-label="Lesson results">
              <h2 className="search-group-title">Lessons ({lessons.length})</h2>
              <div className="poster-grid">
                {lessons.slice(0, shownLessons).map((lesson) => (
                  <LessonCard key={lesson.lessonId} episode={lesson} />
                ))}
              </div>
              {lessons.length > shownLessons && (
                <button
                  type="button"
                  className="btn btn-ghost form-submit"
                  onClick={() => setShownLessons((n) => n + LESSON_PAGE)}
                >
                  Show more lessons ({lessons.length - shownLessons} more)
                </button>
              )}
            </section>
          )}
        </>
      )}
    </main>
  );
}
