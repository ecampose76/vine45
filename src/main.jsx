import './instrument.js';
import React from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.jsx';
import ErrorBoundary from './components/ErrorBoundary.jsx';
import './styles.css';

// Supabase auth links land with tokens (or errors) in the hash, which
// HashRouter would read as a route (404). Stash them and route to the
// page that knows what to do with them.
const bootHash = window.location.hash;
if (bootHash.includes('access_token=')) {
  if (bootHash.includes('type=recovery')) {
    sessionStorage.setItem('vine45-recovery-hash', bootHash.slice(1));
    window.location.hash = '/reset-password';
  } else if (bootHash.includes('type=signup')) {
    // Email confirmation (only fires if confirmation is ever enabled):
    // the AuthProvider consumes the stash and sets the session, and
    // the new account lands on onboarding instead of a 404 (2026-12-22
    // full audit, finding 4).
    sessionStorage.setItem('vine45-signup-hash', bootHash.slice(1));
    window.location.hash = '/onboarding';
  }
} else if (bootHash.includes('error_code=') || bootHash.includes('error=')) {
  // An expired or already-used auth link redirects back with error
  // parameters and no token (finding 9). Stash a marker so the reset
  // page can say the link expired instead of showing its generic
  // no-session text.
  sessionStorage.setItem('vine45-auth-link-error', bootHash.slice(1));
  window.location.hash = '/reset-password';
}

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <ErrorBoundary>
      <App />
    </ErrorBoundary>
  </React.StrictMode>,
);
