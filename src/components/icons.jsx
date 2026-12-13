// Inline SVG icons (stroke style, currentColor). No emoji icons.
const base = {
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.9,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  viewBox: '0 0 24 24',
  'aria-hidden': true,
};

export function IconSearch() {
  return (
    <svg {...base}>
      <circle cx="11" cy="11" r="7" />
      <path d="m20.5 20.5-4.6-4.6" />
    </svg>
  );
}

export function IconBell() {
  return (
    <svg {...base}>
      <path d="M18 9a6 6 0 1 0-12 0c0 6-2.5 7-2.5 7h17S18 15 18 9Z" />
      <path d="M10 20a2.2 2.2 0 0 0 4 0" />
    </svg>
  );
}

export function IconHome() {
  return (
    <svg {...base}>
      <path d="M4 11.5 12 4l8 7.5" />
      <path d="M6 9.5V20h12V9.5" />
      <path d="M9.5 20v-5h5v5" />
    </svg>
  );
}

export function IconCourses() {
  return (
    <svg {...base}>
      <rect x="3.5" y="5" width="13" height="14" rx="2.5" />
      <path d="M16.5 8.5h1a3 3 0 0 1 3 3v5a3 3 0 0 1-3 3h-1" />
      <path d="m8.2 9.3 4.3 2.7-4.3 2.7Z" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function IconSmile() {
  return (
    <svg {...base}>
      <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
      <circle cx="9" cy="10" r="0.6" fill="currentColor" />
      <circle cx="15" cy="10" r="0.6" fill="currentColor" />
      <path d="M8.5 14.5c1 1.2 2.2 1.8 3.5 1.8s2.5-.6 3.5-1.8" />
    </svg>
  );
}

export function IconPlay() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M7 4.5v15l13-7.5Z" />
    </svg>
  );
}

export function IconPlus() {
  return (
    <svg {...base} strokeWidth={2.1}>
      <path d="M12 5v14M5 12h14" />
    </svg>
  );
}

export function IconCheck() {
  return (
    <svg {...base} strokeWidth={2.4}>
      <path d="m4.5 12.5 5 5 10-11" />
    </svg>
  );
}

// Quiet paywall indicator (Prime Video style): small padlock, muted.
export function IconLock() {
  return (
    <svg {...base} strokeWidth={2.1}>
      <rect x="5" y="10.5" width="14" height="9.5" rx="2" />
      <path d="M8.5 10.5V8a3.5 3.5 0 0 1 7 0v2.5" />
    </svg>
  );
}
