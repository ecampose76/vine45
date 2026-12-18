import { Component } from 'react';

// Top-level error boundary (audit fix C, 2026-12-18): a render crash
// anywhere in the app shows this calm Vine45 fallback instead of a
// white screen. Wraps <App /> in main.jsx, outside the router and the
// auth/progress providers, so it catches provider crashes too and its
// fallback depends on nothing but styles.css. No error reporting is
// wired up yet (see ANALYTICS-PROPOSAL.md); componentDidCatch only
// logs to the console so the failure is still visible in dev tools.
export default class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error, info) {
    console.error('Vine45 crashed:', error, info);
  }

  render() {
    if (!this.state.hasError) return this.props.children;
    return (
      <main className="error-boundary" role="alert">
        <p className="error-boundary-mark" aria-hidden="true">Vine45</p>
        <h1 className="error-boundary-title">
          Something went <span className="b">sideways.</span>
        </h1>
        <p className="error-boundary-copy">
          That is on us, not you. Your progress is saved. Reload the page
          and you should be right back where you left off.
        </p>
        <div className="error-boundary-actions">
          <button
            type="button"
            className="btn btn-primary"
            onClick={() => window.location.reload()}
          >
            Reload Vine45
          </button>
          <a
            className="btn btn-ghost"
            href="#/"
            onClick={() => this.setState({ hasError: false })}
          >
            Back to Home
          </a>
        </div>
      </main>
    );
  }
}
