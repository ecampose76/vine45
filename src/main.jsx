import React from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.jsx';
import ErrorBoundary from './components/ErrorBoundary.jsx';
import './styles.css';

// Supabase recovery links land with tokens in the hash, which HashRouter
// would read as a route (404). Stash them and route to reset-password.
if (window.location.hash.includes('type=recovery') && window.location.hash.includes('access_token=')) {
  sessionStorage.setItem('vine45-recovery-hash', window.location.hash.slice(1));
  window.location.hash = '/reset-password';
}

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <ErrorBoundary>
      <App />
    </ErrorBoundary>
  </React.StrictMode>,
);
