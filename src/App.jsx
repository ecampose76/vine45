import { useEffect } from 'react';
import { HashRouter, Routes, Route, useLocation } from 'react-router-dom';
import Nav from './components/Nav.jsx';
import TabBar from './components/TabBar.jsx';
import Home from './pages/Home.jsx';
import Courses from './pages/Courses.jsx';
import Search from './pages/Search.jsx';
import MyVine45 from './pages/MyVine45.jsx';
import CoursePage from './pages/CoursePage.jsx';
import { ProgressProvider } from './state/progress.jsx';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

// HashRouter: safe for GitHub Pages static hosting (no server rewrites).
export default function App() {
  return (
    <ProgressProvider>
      <HashRouter>
        <ScrollToTop />
        <Nav />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/courses" element={<Courses />} />
          <Route path="/search" element={<Search />} />
          <Route path="/my" element={<MyVine45 />} />
          <Route path="/course/:courseId" element={<CoursePage />} />
          <Route path="/course/:courseId/lesson/:lessonId" element={<CoursePage />} />
        </Routes>
        <TabBar />
      </HashRouter>
    </ProgressProvider>
  );
}
