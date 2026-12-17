function IconFrame({ size = 16, className = "", children }) {
  return (
    <svg
      className={`ui-icon ${className}`.trim()}
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.65"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      {children}
    </svg>
  );
}

export function Arrow({ direction = "diagonal", size = 16 }) {
  const path = {
    diagonal: "M7 17L17 7M9 7h8v8",
    down: "M12 5v14m-6-6l6 6 6-6",
    left: "M19 12H5m6-6l-6 6 6 6",
    right: "M5 12h14m-6-6l6 6-6 6",
  }[direction];

  return (
    <IconFrame size={size} className={`icon-arrow arrow-${direction}`}>
      <path d={path} />
    </IconFrame>
  );
}

export function Close({ size = 18 }) {
  return (
    <IconFrame size={size} className="icon-close">
      <path d="M18 6L6 18M6 6l12 12" />
    </IconFrame>
  );
}

export function Sun({ size = 17 }) {
  return (
    <IconFrame size={size} className="icon-sun">
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2m0 16v2M4.93 4.93l1.41 1.41m11.32 11.32l1.41 1.41M2 12h2m16 0h2M4.93 19.07l1.41-1.41m11.32-11.32l1.41-1.41" />
    </IconFrame>
  );
}

export function Moon({ size = 17 }) {
  return (
    <IconFrame size={size} className="icon-moon">
      <path d="M20.5 14.5A8.5 8.5 0 0 1 9.5 3.5a8.5 8.5 0 1 0 11 11Z" />
    </IconFrame>
  );
}

export function MapPin({ size = 15 }) {
  return (
    <IconFrame size={size} className="icon-pin">
      <path d="M12 21s-6-5.33-6-10a6 6 0 1 1 12 0c0 4.67-6 10-6 10Z" />
      <circle cx="12" cy="11" r="2.2" />
    </IconFrame>
  );
}

export function Mail({ size = 15 }) {
  return (
    <IconFrame size={size} className="icon-mail">
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="M3 7l9 6 9-6" />
    </IconFrame>
  );
}

export function Send({ size = 15 }) {
  return (
    <IconFrame size={size} className="icon-send">
      <path d="M22 2L11 13" />
      <path d="M22 2l-7 20-4-9-9-4 20-7Z" />
    </IconFrame>
  );
}

export function GitHub({ size = 15 }) {
  return (
    <IconFrame size={size} className="icon-github">
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.4 5.4 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65S8.93 17.38 9 18v4" />
      <path d="M9 18c-4.51 2-5-2-7-2" />
    </IconFrame>
  );
}

export function ExternalLink({ size = 15 }) {
  return (
    <IconFrame size={size} className="icon-ext">
      <path d="M15 3h6v6" />
      <path d="M10 14L21 3" />
      <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
    </IconFrame>
  );
}

export function Grid({ size = 15 }) {
  return (
    <IconFrame size={size} className="icon-cat">
      <rect x="3" y="3" width="7" height="7" rx="1" />
      <rect x="14" y="3" width="7" height="7" rx="1" />
      <rect x="14" y="14" width="7" height="7" rx="1" />
      <rect x="3" y="14" width="7" height="7" rx="1" />
    </IconFrame>
  );
}

export function Globe({ size = 15 }) {
  return (
    <IconFrame size={size} className="icon-cat">
      <circle cx="12" cy="12" r="9" />
      <path d="M3.6 9h16.8M3.6 15h16.8" />
      <path d="M12 3a14.5 14.5 0 0 1 0 18 14.5 14.5 0 0 1 0-18Z" />
    </IconFrame>
  );
}

export function Smartphone({ size = 15 }) {
  return (
    <IconFrame size={size} className="icon-cat">
      <rect x="6" y="2" width="12" height="20" rx="2" />
      <path d="M11 18h2" />
    </IconFrame>
  );
}

export function PenTool({ size = 15 }) {
  return (
    <IconFrame size={size} className="icon-cat">
      <path d="M12 19l7-7 3 3-7 7-3-3Z" />
      <path d="M18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5Z" />
      <path d="M2 2l7.586 7.586" />
      <circle cx="11" cy="11" r="1.5" />
    </IconFrame>
  );
}

export function BarChart({ size = 15 }) {
  return (
    <IconFrame size={size} className="icon-cat">
      <path d="M4 20h16" />
      <path d="M7 20v-7" />
      <path d="M12 20V8" />
      <path d="M17 20v-11" />
    </IconFrame>
  );
}

export function Briefcase({ size = 15 }) {
  return (
    <IconFrame size={size} className="icon-cat">
      <rect x="3" y="7" width="18" height="13" rx="2" />
      <path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
      <path d="M3 13h18" />
    </IconFrame>
  );
}

export function GraduationCap({ size = 15 }) {
  return (
    <IconFrame size={size} className="icon-cat">
      <path d="M22 10L12 5 2 10l10 5 10-5Z" />
      <path d="M6 12v5c0 1.66 2.69 3 6 3s6-1.34 6-3v-5" />
      <path d="M22 10v5" />
    </IconFrame>
  );
}

export function Calendar({ size = 15 }) {
  return (
    <IconFrame size={size} className="icon-cat">
      <rect x="3" y="4" width="18" height="17" rx="2" />
      <path d="M16 2v4M8 2v4M3 10h18" />
    </IconFrame>
  );
}

export function Wrench({ size = 15 }) {
  return (
    <IconFrame size={size} className="icon-cat">
      <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76Z" />
    </IconFrame>
  );
}

export function Award({ size = 15 }) {
  return (
    <IconFrame size={size} className="icon-award">
      <circle cx="12" cy="9" r="6" />
      <path d="M8.5 14l-1.5 8 5-3 5 3-1.5-8" />
    </IconFrame>
  );
}

export function Code({ size = 15 }) {
  return (
    <IconFrame size={size} className="icon-cat">
      <path d="M16 18l6-6-6-6" />
      <path d="M8 6l-6 6 6 6" />
    </IconFrame>
  );
}

export function Database({ size = 15 }) {
  return (
    <IconFrame size={size} className="icon-cat">
      <ellipse cx="12" cy="5" rx="8" ry="3" />
      <path d="M4 5v14c0 1.66 3.58 3 8 3s8-1.34 8-3V5" />
      <path d="M4 12c0 1.66 3.58 3 8 3s8-1.34 8-3" />
    </IconFrame>
  );
}

export function Layers({ size = 15 }) {
  return (
    <IconFrame size={size} className="icon-cat">
      <path d="M12 2L2 7l10 5 10-5-10-5Z" />
      <path d="M2 12l10 5 10-5" />
      <path d="M2 17l10 5 10-5" />
    </IconFrame>
  );
}

export function CategoryIcon({ category, size = 15 }) {
  switch (category) {
    case "Web Development":
      return <Globe size={size} />;
    case "Mobile Apps":
      return <Smartphone size={size} />;
    case "UI/UX":
      return <PenTool size={size} />;
    case "Data & Analytics":
      return <BarChart size={size} />;
    default:
      return <Grid size={size} />;
  }
}
