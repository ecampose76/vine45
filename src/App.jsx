import { HashRouter, Routes, Route } from 'react-router-dom';
import Nav from './components/Nav.jsx';
import Home from './pages/Home.jsx';
import CoursePage from './pages/CoursePage.jsx';
import { ProgressProvider } from './state/progress.jsx';

// HashRouter: safe for GitHub Pages static hosting (no server rewrites).
export default function App() {
  return (
    <ProgressProvider>
      <HashRouter>
        <Nav />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/course/:courseId" element={<CoursePage />} />
          <Route path="/course/:courseId/lesson/:lessonId" element={<CoursePage />} />
        </Routes>
      </HashRouter>
    </ProgressProvider>
  );
}
