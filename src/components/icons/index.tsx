const iconProps = {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.7,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": true,
  focusable: "false",
} as const;

export function IconPie() {
  return (
    <svg {...iconProps}>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M12 12V3.5" />
      <path d="M12 12l6.2 5.8" />
    </svg>
  );
}

export function IconClipboard() {
  return (
    <svg {...iconProps}>
      <rect x="6" y="5" width="12" height="16" rx="2" />
      <path d="M9.5 5V3.5h5V5" />
      <path d="M9.5 10.5h5" />
      <path d="M9.5 14h5" />
    </svg>
  );
}

export function IconCalendar() {
  return (
    <svg {...iconProps}>
      <rect x="4" y="5.5" width="16" height="15" rx="2" />
      <path d="M8 3.5v4" />
      <path d="M16 3.5v4" />
      <path d="M4 10.5h16" />
    </svg>
  );
}

export function IconGrid() {
  return (
    <svg {...iconProps}>
      <rect x="4" y="4.5" width="16" height="15" rx="2" />
      <path d="M4 9.5h16" />
      <path d="M10 9.5v10" />
    </svg>
  );
}

export function IconUser() {
  return (
    <svg {...iconProps}>
      <circle cx="12" cy="8" r="3.5" />
      <path d="M5 20c1.2-3.2 3.8-5 7-5s5.8 1.8 7 5" />
    </svg>
  );
}

export function IconUserX() {
  return (
    <svg {...iconProps}>
      <circle cx="10" cy="8" r="3.5" />
      <path d="M3.5 20c1.1-3.2 3.5-5 6.5-5 1.5 0 2.9.4 4 1.2" />
      <path d="M16.5 15.5l5 5" />
      <path d="M21.5 15.5l-5 5" />
    </svg>
  );
}

export function IconBell() {
  return (
    <svg {...iconProps}>
      <path d="M6 16v-5a6 6 0 0 1 12 0v5l1.5 2.5H4.5L6 16Z" />
      <path d="M10 20a2 2 0 0 0 4 0" />
    </svg>
  );
}

export function IconMenu() {
  return (
    <svg {...iconProps} strokeWidth={2}>
      <path d="M4 7h16" />
      <path d="M4 12h16" />
      <path d="M4 17h16" />
    </svg>
  );
}
