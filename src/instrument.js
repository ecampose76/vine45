import * as Sentry from "@sentry/react";

// Error monitoring only (Elias's Sentry project choices, 2026-12-24):
// no tracing, no session replay, no logs. The DSN is a public
// identifier, safe to ship in the bundle.
Sentry.init({
  dsn: "https://d4b215538334e35b3af06ad73514c4cf@o4512655148187648.ingest.us.sentry.io/4512655167586304",
  environment: "production",
});
