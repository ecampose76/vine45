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

export function IconPause() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <rect x="6" y="4.5" width="4" height="15" rx="1" />
      <rect x="14" y="4.5" width="4" height="15" rx="1" />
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

export function IconChevronDown() {
  return (<svg {...base}><path d="m6 9 6 6 6-6" /></svg>);
}
export function IconArrowRight() {
  return (<svg {...base}><path d="M4 12h15M13 6l6 6-6 6" /></svg>);
}
export function IconAward() {
  return (<svg {...base}><circle cx="12" cy="9" r="5.5" /><path d="m8.8 13.5-1.8 7 5-2.8 5 2.8-1.8-7" /></svg>);
}
export function IconGear() {
  return (<svg {...base}><circle cx="12" cy="12" r="3.2" /><path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M18.4 5.6l-2.1 2.1M7.7 16.3l-2.1 2.1" /></svg>);
}
export function IconShare() {
  return (<svg {...base}><path d="M12 15V4M8 7.5 12 3.5l4 4" /><path d="M5 13v7h14v-7" /></svg>);
}
export function IconDownload() {
  return (<svg {...base}><path d="M12 4v11M7.5 11 12 15.5 16.5 11" /><path d="M5 20h14" /></svg>);
}
export function IconEye() {
  return (<svg {...base}><path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12Z" /><circle cx="12" cy="12" r="3" /></svg>);
}
export function IconEyeOff() {
  return (<svg {...base}><path d="M4 4l16 16" /><path d="M9.9 6.2A9.6 9.6 0 0 1 12 6c6 0 9.5 6 9.5 6a17 17 0 0 1-3 3.7M6 8.5A16.6 16.6 0 0 0 2.5 12S6 18 12 18c1.2 0 2.3-.2 3.3-.6" /></svg>);
}
export function IconCard() {
  return (<svg {...base}><rect x="3" y="5.5" width="18" height="13" rx="2.5" /><path d="M3 10h18M7 15h4" /></svg>);
}
export function IconBook() {
  return (<svg {...base}><path d="M5 4h13a1 1 0 0 1 1 1v15H6a1 1 0 0 1-1-1Z" /><path d="M5 16.5A1.5 1.5 0 0 1 6.5 15H19" /></svg>);
}
export function IconSparkle() {
  return (<svg {...base}><path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8Z" /><path d="M19 16.5l.8 2.2 2.2.8-2.2.8L19 22.5l-.8-2.2-2.2-.8 2.2-.8Z" /></svg>);
}
export function IconHelp() {
  return (<svg {...base}><circle cx="12" cy="12" r="9" /><path d="M9.5 9.3A2.6 2.6 0 1 1 12 12.4V14" /><circle cx="12" cy="17.2" r="0.6" fill="currentColor" /></svg>);
}
export function IconArrowLeft() {
  return (<svg {...base}><path d="M20 12H5M11 6l-6 6 6 6" /></svg>);
}
export function IconList() {
  return (<svg {...base}><path d="M9 6h11M9 12h11M9 18h11" /><circle cx="4.5" cy="6" r="0.7" fill="currentColor" /><circle cx="4.5" cy="12" r="0.7" fill="currentColor" /><circle cx="4.5" cy="18" r="0.7" fill="currentColor" /></svg>);
}
export function IconGlass() {
  return (<svg {...base}><path d="M7 3.5h10c0 5-2 8-5 8s-5-3-5-8Z" /><path d="M12 11.5V19M8 21h8" /></svg>);
}
export function IconBookmark({ filled = false }) {
  return (
    <svg {...base} fill={filled ? 'currentColor' : 'none'}>
      <path d="M6.5 3.5h11V21L12 16.8 6.5 21Z" />
    </svg>
  );
}
export function IconTarget() {
  return (<svg {...base}><circle cx="12" cy="12" r="8.5" /><circle cx="12" cy="12" r="4.5" /><circle cx="12" cy="12" r="0.7" fill="currentColor" /></svg>);
}
