import { useEffect } from 'react';
import { HashRouter, Routes, Route, useLocation } from 'react-router-dom';
import Nav from './components/Nav.jsx';
import TabBar from './components/TabBar.jsx';
import Footer from './components/Footer.jsx';
import Home from './pages/Home.jsx';
import Courses from './pages/Courses.jsx';
import Search from './pages/Search.jsx';
import MyVine45 from './pages/MyVine45.jsx';
import CoursePage from './pages/CoursePage.jsx';
import Landing from './pages/Landing.jsx';
import { SignIn, SignUp, ForgotPassword, ResetPassword } from './pages/Auth.jsx';
import Onboarding from './pages/Onboarding.jsx';
import CourseDetail from './pages/CourseDetail.jsx';
import Premium from './pages/Premium.jsx';
import Checkout from './pages/Checkout.jsx';
import Settings from './pages/Settings.jsx';
import Help from './pages/Help.jsx';
import About from './pages/About.jsx';
import { Terms, Privacy } from './pages/Legal.jsx';
import NotFound from './pages/NotFound.jsx';
import { ProgressProvider } from './state/progress.jsx';
import { AuthProvider } from './state/auth.js';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

// HashRouter: safe for GitHub Pages static hosting (no server rewrites).
// Journey: /welcome (front door) → /signup → /onboarding → Home catalog →
// /course/:id/detail (overview) → /course/:id (learning).
// Premium course Start detours free users through /premium → /checkout.
export default function App() {
  return (
    <AuthProvider>
    <ProgressProvider>
      <HashRouter>
        <ScrollToTop />
        <button
          type="button"
          className="skip-to-content"
          onClick={() => {
            const main = document.querySelector('main');
            if (main) { main.setAttribute('tabindex', '-1'); main.focus(); }
          }}
        >
          Skip to content
        </button>
        <Nav />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/welcome" element={<Landing />} />
          <Route path="/signin" element={<SignIn />} />
          <Route path="/signup" element={<SignUp />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />
          <Route path="/reset-password" element={<ResetPassword />} />
          <Route path="/onboarding" element={<Onboarding />} />
          <Route path="/courses" element={<Courses />} />
          <Route path="/search" element={<Search />} />
          <Route path="/my" element={<MyVine45 />} />
          <Route path="/course/:courseId/detail" element={<CourseDetail />} />
          <Route path="/course/:courseId" element={<CoursePage />} />
          <Route path="/course/:courseId/lesson/:lessonId" element={<CoursePage />} />
          <Route path="/premium" element={<Premium />} />
          <Route path="/checkout" element={<Checkout />} />
          <Route path="/settings" element={<Settings />} />
          <Route path="/help" element={<Help />} />
          <Route path="/about" element={<About />} />
          <Route path="/terms" element={<Terms />} />
          <Route path="/privacy" element={<Privacy />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
        <Footer />
        <TabBar />
      </HashRouter>
    </ProgressProvider>
    </AuthProvider>
  );
}
