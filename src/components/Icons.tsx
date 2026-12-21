/** Kleine Inline-SVG-Icons (keine externen Assets, keine Emoji als UI-Icons). */

export function LogoIcon({ className = "h-8 w-8" }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
      <rect x="3" y="3" width="26" height="26" rx="6" fill="#1D6AC4" />
      <rect x="8" y="7" width="16" height="5" rx="1.5" fill="#101D3C" />
      <rect x="8" y="15" width="4" height="4" rx="1" fill="#101D3C" />
      <rect x="14" y="15" width="4" height="4" rx="1" fill="#101D3C" />
      <rect x="20" y="15" width="4" height="4" rx="1" fill="#101D3C" />
      <rect x="8" y="21" width="4" height="4" rx="1" fill="#101D3C" />
      <rect x="14" y="21" width="4" height="4" rx="1" fill="#101D3C" />
      <rect x="20" y="21" width="4" height="4" rx="1" fill="#101D3C" />
    </svg>
  );
}

/** Markenname mit 3D-Effekt: „Online" blau abgesetzt (wie Logo-Vorlage). */
export function SiteName({ className = "", comClassName = "text-gold-400" }: { className?: string; comClassName?: string }) {
  return (
    <span className={`logo-3d ${className}`}>
      Rechner<span className="logo-3d-accent">Online</span>Kostenlos
      <span className={comClassName}>.com</span>
    </span>
  );
}

export function CalcIcon({ slug, className = "h-8 w-8" }: { slug: string; className?: string }) {
  const common = { className, "aria-hidden": true as const, viewBox: "0 0 32 32", fill: "none" };
  switch (slug) {
    case "brutto-netto-rechner":
      return (
        <svg {...common}>
          <circle cx="16" cy="16" r="13" stroke="currentColor" strokeWidth="2" />
          <path d="M21.5 11.5c-1.4-1.9-3.5-2.8-5.7-2.8-3.6 0-6.3 3.2-6.3 7.3s2.7 7.3 6.3 7.3c2.2 0 4.3-.9 5.7-2.8M6.5 13.8h6.8M6.5 18.2h6.8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
    case "wunschnetto-rechner":
      return (
        <svg {...common}>
          <circle cx="16" cy="16" r="13" stroke="currentColor" strokeWidth="2" />
          <path d="M10 13h10M17 9.5 20.5 13 17 16.5M22 20H12M15 16.5 11.5 20 15 23.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" transform="translate(0,-1)" />
        </svg>
      );
    case "prozentrechner":
      return (
        <svg {...common}>
          <circle cx="10" cy="10" r="4" stroke="currentColor" strokeWidth="2" />
          <circle cx="22" cy="22" r="4" stroke="currentColor" strokeWidth="2" />
          <path d="M24 8L8 24" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
    case "mehrwertsteuer-rechner":
      return (
        <svg {...common}>
          <rect x="6" y="4" width="20" height="24" rx="3" stroke="currentColor" strokeWidth="2" />
          <path d="M10 10h12M10 15h12M10 20h7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
    case "arbeitszeitrechner":
      return (
        <svg {...common}>
          <circle cx="16" cy="16" r="13" stroke="currentColor" strokeWidth="2" />
          <path d="M16 9v7l5 3" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
    case "stundenlohnrechner":
      return (
        <svg {...common}>
          <rect x="4" y="11" width="24" height="15" rx="2.5" stroke="currentColor" strokeWidth="2" />
          <path d="M11 11V8.5A2.5 2.5 0 0 1 13.5 6h5A2.5 2.5 0 0 1 21 8.5V11M4 17.5h24" stroke="currentColor" strokeWidth="2" />
          <rect x="13.5" y="15.5" width="5" height="4" rx="1" stroke="currentColor" strokeWidth="2" />
        </svg>
      );
    case "rentenrechner":
      return (
        <svg {...common}>
          <path d="M5 27h22" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          <path d="M9 27v-7M16 27V14M23 27V9" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
          <path d="M7 16l7-4 6 2.5L26 8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "teilzeitrechner":
      return (
        <svg {...common}>
          <circle cx="16" cy="16" r="12" stroke="currentColor" strokeWidth="2" />
          <path d="M16 16V6a10 10 0 0 1 8.7 5L16 16Z" fill="currentColor" opacity="0.55" />
          <path d="M16 16l6.5 6.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
    case "urlaubsanspruch-teilzeit":
      return (
        <svg {...common}>
          <rect x="5" y="7" width="22" height="19" rx="3" stroke="currentColor" strokeWidth="2" />
          <path d="M5 13h22M11 4v6M21 4v6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          <path d="M11 21l3 3 6-6" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    default:
      return (
        <svg {...common}>
          <rect x="7" y="3.5" width="18" height="25" rx="3" stroke="currentColor" strokeWidth="2" />
          <rect x="10.5" y="7" width="11" height="4.5" rx="1" fill="currentColor" />
          <path d="M11 16h.01M16 16h.01M21 16h.01M11 20.5h.01M16 20.5h.01M21 20.5h.01M11 25h.01M16 25h.01M21 25h.01" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" />
        </svg>
      );
  }
}

export function SearchIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <circle cx="11" cy="11" r="7" stroke="currentColor" strokeWidth="2" />
      <path d="M16.5 16.5L21 21" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

export function SunMoonIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="2" />
      <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

export function MenuIcon({ className = "h-6 w-6" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

export function CloseIcon({ className = "h-6 w-6" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

export function ShieldIcon({ className = "h-6 w-6" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path d="M12 3l7 3v5c0 4.5-3 8.5-7 10-4-1.5-7-5.5-7-10V6l7-3z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
      <path d="M9 12l2 2 4-4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function BookIcon({ className = "h-6 w-6" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path d="M4 5a2 2 0 012-2h6v16H6a2 2 0 00-2 2V5z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
      <path d="M12 3h6a2 2 0 012 2v14a2 2 0 00-2-2h-6" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
    </svg>
  );
}

export function FormulaIcon({ className = "h-6 w-6" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <rect x="3" y="4" width="18" height="16" rx="2" stroke="currentColor" strokeWidth="2" />
      <path d="M7 9h2M7 13h2M7 17h2M13 9h2M13 13h2M13 17h2" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

export function CheckIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path d="M5 13l4 4L19 7" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function ChevronIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path d="M6 9l6 6 6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
