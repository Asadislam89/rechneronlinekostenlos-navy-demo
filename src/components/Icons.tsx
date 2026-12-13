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

export function CalcIcon({ slug, className = "h-8 w-8" }: { slug: string; className?: string }) {
  const common = { className, "aria-hidden": true as const, viewBox: "0 0 32 32", fill: "none" };
  switch (slug) {
    case "brutto-netto-rechner-2026":
      return (
        <svg {...common}>
          <circle cx="16" cy="16" r="13" stroke="currentColor" strokeWidth="2" />
          <path d="M16 8v16M11 12h10M11 20h10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          <path d="M8 16h16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" opacity="0.35" />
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
          <path d="M8 5h16l-8 11 8 11H8l8-11z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
        </svg>
      );
    case "rentenrechner":
      return (
        <svg {...common}>
          <path d="M7 27V15a9 9 0 0 1 18 0v12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          <path d="M4 27h24" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          <path d="M16 15v6M12.5 18h7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
    default:
      return (
        <svg {...common}>
          <rect x="6" y="4" width="20" height="24" rx="3" stroke="currentColor" strokeWidth="2" />
          <rect x="10" y="8" width="12" height="4" rx="1" fill="currentColor" />
          <path d="M10 16h3M14.5 16h3M19 16h3M10 21h3M14.5 21h3M19 21h3" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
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
