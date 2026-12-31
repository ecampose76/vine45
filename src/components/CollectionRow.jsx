import CourseCard from './CourseCard.jsx';
import ScrollRow from './ScrollRow.jsx';

// One curated collection as a Home shelf: the shelf title, its
// one-line point of view, then the standard course cards. The
// featured shelf passes a class so it can sit a touch larger.
export default function CollectionRow({ collection, featured = false }) {
  if (!collection?.courses?.length) return null;
  return (
    <section
      className={`row-section${featured ? ' collection-featured' : ''}`}
      aria-label={collection.title}
    >
      <h2 className="row-title">{collection.title}</h2>
      {collection.blurb && <p className="collection-blurb">{collection.blurb}</p>}
      <ScrollRow>
        {collection.courses.map((c) => (
          <CourseCard key={c.id} course={c} />
        ))}
      </ScrollRow>
    </section>
  );
}
