import { Suspense, lazy, useEffect, useRef } from 'react';
import { HashRouter, Navigate, Routes, Route, useLocation, useNavigationType } from 'react-router-dom';
import Nav from './components/Nav.jsx';
import TabBar from './components/TabBar.jsx';
import Footer from './components/Footer.jsx';
import Home from './pages/Home.jsx';

// Route-level code splitting (PageSpeed fix, 2026-12-18): Home is the
// landing route and stays in the entry chunk; every other page loads
// on demand instead of shipping in the first download.
const Courses = lazy(() => import('./pages/Courses.jsx'));
const PathPage = lazy(() => import('./pages/PathPage.jsx'));
const Search = lazy(() => import('./pages/Search.jsx'));
const MyVine45 = lazy(() => import('./pages/MyVine45.jsx'));
const CoursePage = lazy(() => import('./pages/CoursePage.jsx'));
const Landing = lazy(() => import('./pages/Landing.jsx'));
const SignIn = lazy(() => import('./pages/Auth.jsx').then((m) => ({ default: m.SignIn })));
const SignUp = lazy(() => import('./pages/Auth.jsx').then((m) => ({ default: m.SignUp })));
const ForgotPassword = lazy(() => import('./pages/Auth.jsx').then((m) => ({ default: m.ForgotPassword })));
const ResetPassword = lazy(() => import('./pages/Auth.jsx').then((m) => ({ default: m.ResetPassword })));
const Onboarding = lazy(() => import('./pages/Onboarding.jsx'));
const CourseDetail = lazy(() => import('./pages/CourseDetail.jsx'));
const Premium = lazy(() => import('./pages/Premium.jsx'));
const Checkout = lazy(() => import('./pages/Checkout.jsx'));
const Settings = lazy(() => import('./pages/Settings.jsx'));
const Help = lazy(() => import('./pages/Help.jsx'));
const About = lazy(() => import('./pages/About.jsx'));
const Terms = lazy(() => import('./pages/Legal.jsx').then((m) => ({ default: m.Terms })));
const Privacy = lazy(() => import('./pages/Legal.jsx').then((m) => ({ default: m.Privacy })));
const NotFound = lazy(() => import('./pages/NotFound.jsx'));
import { ProgressProvider } from './state/progress.jsx';
import { AuthProvider, useAuth } from './state/auth.js';

// Signed-in visitors do not belong on the sign-in, sign-up, or
// forgot-password pages (finding 29): send them to their account
// instead of letting them re-run an auth form they are past.
// Reset-password is deliberately NOT guarded: a recovery session
// exists precisely so that page can work.
function GuestOnly({ children }) {
  const { session, loading } = useAuth();
  if (!loading && session) return <Navigate to="/my" replace />;
  return children;
}

// Scroll memory (2026-12-22 full audit, finding 20): forward
// navigation starts at the top; Back and Forward restore the
// position the page was left at. The map lives for the session, so
// the Home shelf no longer dumps the reader at the top on return.
const scrollPositions = new Map();

function ScrollToTop() {
  const { pathname, search } = useLocation();
  const navType = useNavigationType();
  const key = pathname + search;
  const prevKeyRef = useRef(key);

  useEffect(() => {
    const prevKey = prevKeyRef.current;
    if (prevKey !== key) {
      scrollPositions.set(prevKey, window.scrollY);
      prevKeyRef.current = key;
    }
    if (navType === 'POP') {
      const saved = scrollPositions.get(key);
      // Two frames: the destination page has to render before the
      // browser can scroll past its old height.
      requestAnimationFrame(() => requestAnimationFrame(() => {
        window.scrollTo(0, saved ?? 0);
      }));
    } else {
      window.scrollTo(0, 0);
    }
    const onScroll = () => scrollPositions.set(key, window.scrollY);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [key, navType]);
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
        <Suspense fallback={<main className="route-loading" aria-busy="true" />}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/welcome" element={<Landing />} />
          <Route path="/signin" element={<GuestOnly><SignIn /></GuestOnly>} />
          <Route path="/signup" element={<GuestOnly><SignUp /></GuestOnly>} />
          <Route path="/forgot-password" element={<GuestOnly><ForgotPassword /></GuestOnly>} />
          <Route path="/reset-password" element={<ResetPassword />} />
          <Route path="/onboarding" element={<Onboarding />} />
          <Route path="/courses" element={<Courses />} />
          <Route path="/path/:pathId" element={<PathPage />} />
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
        </Suspense>
        <Footer />
        <TabBar />
      </HashRouter>
    </ProgressProvider>
    </AuthProvider>
  );
}
