import CourseCard from './CourseCard.jsx';

// A Learn next step inside a horizontal row: the standard course
// card with the editorial reason under it, so the recommendation
// explains itself instead of arriving as a bare poster.
export default function LearnNextItem({ course, reason }) {
  return (
    <div className="learn-next-item">
      <CourseCard course={course} />
      {reason && <p className="learn-next-reason">{reason}</p>}
    </div>
  );
}
