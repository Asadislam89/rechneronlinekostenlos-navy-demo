"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { CALCULATORS } from "@/lib/data";
import { CalcIcon, CloseIcon, LogoIcon, MenuIcon, SearchIcon, SiteName, SunMoonIcon } from "./Icons";
import { toggleTheme } from "./Providers";

const NAV = [
  { href: "/alle-rechner", label: "Alle Rechner" },
  { href: "/kategorien", label: "Kategorien" },
  { href: "/ratgeber", label: "Ratgeber" },
  { href: "/kontakt", label: "Kontakt" },
];

export function SearchBox({
  placeholder = "Rechner suchen…",
  autoFocus = false,
  showButton = false,
  large = false,
  onNavigate,
}: {
  placeholder?: string;
  autoFocus?: boolean;
  showButton?: boolean;
  large?: boolean;
  onNavigate?: () => void;
}) {
  const router = useRouter();
  const [q, setQ] = useState("");
  const [open, setOpen] = useState(false);
  const boxRef = useRef<HTMLDivElement>(null);

  const results =
    q.trim().length > 0
      ? CALCULATORS.filter((c) =>
          `${c.title} ${c.shortTitle} ${c.description} ${c.keywords.join(" ")}`
            .toLowerCase()
            .includes(q.trim().toLowerCase()),
        )
      : [];

  useEffect(() => {
    function onClick(e: MouseEvent) {
      if (boxRef.current && !boxRef.current.contains(e.target as Node)) setOpen(false);
    }
    document.addEventListener("mousedown", onClick);
    return () => document.removeEventListener("mousedown", onClick);
  }, []);

  function go(href: string) {
    setOpen(false);
    setQ("");
    onNavigate?.();
    router.push(href);
  }

  return (
    <div ref={boxRef} className="relative w-full">
      <div className={`flex items-center gap-2 rounded-full bg-white shadow-lg ring-1 ring-black/5 dark:bg-white dark:shadow-black/40 ${large ? "py-2 pl-5 pr-2 shadow-[0_20px_44px_rgba(0,0,0,0.35)]" : "px-4 py-2.5"}`}>
        <span className="text-gold-600">
          <SearchIcon className="h-5 w-5" />
        </span>
        <input
          value={q}
          autoFocus={autoFocus}
          onChange={(e) => {
            setQ(e.target.value);
            setOpen(true);
          }}
          onFocus={() => setOpen(true)}
          onKeyDown={(e) => {
            if (e.key === "Enter" && results.length > 0) go(`/rechner/${results[0].slug}`);
            if (e.key === "Escape") setOpen(false);
          }}
          placeholder={placeholder}
          aria-label="Rechner suchen"
          className={`w-full min-w-0 bg-transparent text-navy-900 outline-none placeholder:text-navy-900/70 ${large ? "py-2 text-base" : "text-sm"}`}
        />
        {q && (
          <button
            type="button"
            onClick={() => setQ("")}
            aria-label="Suche löschen"
            className="text-navy-900/50 hover:text-navy-900"
          >
            <CloseIcon className="h-4 w-4" />
          </button>
        )}
        {showButton && (
          <button
            type="button"
            onClick={() => results.length > 0 && go(`/rechner/${results[0].slug}`)}
            className={large ? "shrink-0 rounded-full bg-gold-500 px-6 py-3 text-base font-extrabold text-white transition hover:bg-navy-850 sm:px-8" : "shrink-0 rounded-full bg-navy-850 px-5 py-1.5 text-sm font-bold text-white transition hover:bg-navy-800"}
          >
            Suchen
          </button>
        )}
      </div>
      {open && q.trim().length > 0 && (
        <div className="absolute left-0 right-0 top-full z-50 mt-2 overflow-hidden rounded-2xl bg-white shadow-xl ring-1 ring-black/10 dark:bg-navy-800 dark:ring-white/10">
          {results.length === 0 ? (
            <p className="px-4 py-3 text-sm text-navy-900/70 dark:text-white/70">
              Kein Rechner für „{q}“ gefunden.
            </p>
          ) : (
            results.map((c) => (
              <button
                key={c.slug}
                type="button"
                onClick={() => go(`/rechner/${c.slug}`)}
                className="flex w-full items-center gap-3 px-4 py-3 text-left hover:bg-navy-900/5 dark:hover:bg-white/5"
              >
                <span className="text-gold-600">
                  <CalcIcon slug={c.slug} className="h-6 w-6" />
                </span>
                <span>
                  <span className="block text-sm font-semibold text-navy-900 dark:text-white">
                    {c.title}
                  </span>
                  <span className="block text-xs text-navy-900/75 dark:text-white/75">
                    {c.description}
                  </span>
                </span>
              </button>
            ))
          )}
        </div>
      )}
    </div>
  );
}

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [isDark, setIsDark] = useState(false);

  // Theme-Status nach der Hydration aus dem DOM lesen (SSR kennt die
  // Klasse nicht; das Inline-Script im Layout setzt sie vor dem Paint).
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- DOM-Status nach Hydration lesen, sonst SSR-Mismatch
    setIsDark(document.documentElement.classList.contains("dark"));
  }, []);

  return (
    <header className="sticky top-0 z-40 bg-navy-900/95 text-white backdrop-blur dark:bg-navy-950/95">
      <div className="mx-auto flex h-16 max-w-7xl items-center gap-1.5 px-3 min-[420px]:gap-2 sm:gap-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex shrink-0 items-center gap-2.5" aria-label="RechnerOnlineKostenlos — Startseite">
          <LogoIcon className="h-8 w-8" />
          <SiteName className="text-[13px] min-[420px]:text-sm sm:text-lg" comClassName="hidden text-gold-400 min-[420px]:inline" />
        </Link>

        <nav className="ml-4 hidden items-center gap-6 lg:flex" aria-label="Hauptnavigation">
          {NAV.map((item) => (
            <Link key={item.href} href={item.href} className="text-sm font-medium text-white/85 transition hover:text-gold-300">
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="ml-auto hidden w-64 md:block">
          <SearchBox placeholder="Suche…" />
        </div>

        <span className="ml-auto hidden rounded-full bg-navy-850 px-3.5 py-1.5 text-xs font-bold text-white md:ml-0 lg:inline-block">
          ohne Anmeldung
        </span>

        <button
          type="button"
          onClick={() => setIsDark(toggleTheme() === "dark")}
          aria-label={isDark ? "Helle Ansicht einschalten" : "Dunkle Ansicht einschalten"}
          title={isDark ? "Helle Ansicht" : "Dunkle Ansicht"}
          className="ml-auto flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-gold-400/60 text-gold-300 transition hover:bg-gold-400/10 md:ml-0"
        >
          <SunMoonIcon className="h-5 w-5" />
        </button>

        <button
          type="button"
          onClick={() => setMenuOpen((v) => !v)}
          aria-label={menuOpen ? "Menü schließen" : "Menü öffnen"}
          aria-expanded={menuOpen}
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg text-white hover:bg-white/10 lg:hidden"
        >
          {menuOpen ? <CloseIcon /> : <MenuIcon />}
        </button>
      </div>

      {menuOpen && (
        <div className="border-t border-white/10 bg-navy-900 px-4 pb-5 pt-3 lg:hidden dark:bg-navy-950">
          <div className="mb-3 md:hidden">
            <SearchBox placeholder="Rechner suchen…" onNavigate={() => setMenuOpen(false)} />
          </div>
          <nav className="flex flex-col gap-1" aria-label="Mobile Navigation">
            {NAV.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="flex min-h-11 items-center rounded-lg px-3 py-2.5 text-sm font-medium text-white/90 hover:bg-white/10"
              >
                {item.label}
              </Link>
            ))}
            <Link
              href="/alle-rechner"
              onClick={() => setMenuOpen(false)}
              className="mt-2 rounded-lg bg-navy-850 px-3 py-2.5 text-center text-sm font-bold text-white"
            >
              Alle Rechner ansehen
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
