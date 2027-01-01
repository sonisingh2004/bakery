"use client";

import { useState, useSyncExternalStore } from "react";

function subscribePrefersDark(callback: () => void) {
  const media = window.matchMedia("(prefers-color-scheme: dark)");
  media.addEventListener("change", callback);
  return () => media.removeEventListener("change", callback);
}

const navLinks = [
  { href: "#menu", label: "Bakes" },
  { href: "#cakes", label: "Cakes" },
  { href: "#story", label: "Our story" },
  { href: "#photos", label: "Photos" },
  { href: "#reviews", label: "Reviews" },
  { href: "#faq", label: "FAQ" },
] as const;

export default function SiteNav() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [theme, setTheme] = useState<"light" | "dark" | null>(() => {
    if (typeof document === "undefined") return null;
    const attr = document.documentElement.getAttribute("data-theme");
    return attr === "light" || attr === "dark" ? attr : null;
  });

  const isSystemDark = useSyncExternalStore(
    subscribePrefersDark,
    () => window.matchMedia("(prefers-color-scheme: dark)").matches,
    () => false,
  );
  const activeTheme = theme ?? (isSystemDark ? "dark" : "light");

  function selectTheme(next: "light" | "dark") {
    setTheme(next);
    document.documentElement.setAttribute("data-theme", next);
    document.documentElement.style.colorScheme = next;
    try {
      localStorage.setItem("bakery-theme", next);
    } catch {
      // Ignore storage errors in restricted contexts
    }
  }

  const themeToggle = (
    <div
      role="group"
      aria-label="Color theme"
      className="inline-flex items-center gap-0.5 rounded-full border border-[var(--check)] bg-[var(--butter)] p-0.5 shadow-[2px_2px_0_var(--check)]"
    >
      <button
        type="button"
        onClick={() => selectTheme("light")}
        aria-pressed={activeTheme === "light"}
        className={`inline-flex min-h-[28px] cursor-pointer items-center gap-1 rounded-full border-0 px-2.5 py-0.5 text-xs font-bold transition ${
          activeTheme === "light"
            ? "bg-[var(--jam)] text-[var(--bg)]"
            : "bg-transparent text-[var(--ink)] opacity-80 hover:opacity-100"
        }`}
      >
        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
          <circle cx="12" cy="12" r="4" />
          <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
        </svg>
        <span className="hidden min-[380px]:inline">Cream</span>
      </button>
      <button
        type="button"
        onClick={() => selectTheme("dark")}
        aria-pressed={activeTheme === "dark"}
        className={`inline-flex min-h-[28px] cursor-pointer items-center gap-1 rounded-full border-0 px-2.5 py-0.5 text-xs font-bold transition ${
          activeTheme === "dark"
            ? "bg-[var(--jam)] text-[var(--bg)]"
            : "bg-transparent text-[var(--ink)] opacity-80 hover:opacity-100"
        }`}
      >
        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M20 14.5A8 8 0 0 1 9.5 4a7 7 0 1 0 10.5 10.5Z" />
        </svg>
        <span className="hidden min-[380px]:inline">Cocoa</span>
      </button>
    </div>
  );

  return (
    <nav
      aria-label="Primary"
      className="relative border-0 border-b-2 border-dotted border-[var(--check)] pt-5 pb-4"
    >
      <div className="flex items-center justify-between gap-3">
        <a
          href="#"
          className="inline-flex min-w-0 items-center gap-2 no-underline"
        >
          <svg
            width="22"
            height="22"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="shrink-0 text-[var(--jam)]"
            aria-hidden="true"
          >
            <path d="M12 3c1 1 1.2 2 .4 3.2-.8 1-.4 1.8-.4 1.8" />
            <path d="M5 13h14l-1.2 6a2 2 0 0 1-2 1.6H8.2a2 2 0 0 1-2-1.6L5 13Z" />
            <path d="M4 13c0-2.2 3.6-4 8-4s8 1.8 8 4" />
          </svg>
          <b className="truncate text-base tracking-tight sm:text-lg">Little Tin Bakehouse</b>
        </a>

        {/* Desktop navigation */}
        <div className="hidden items-center gap-1 text-[0.92rem] md:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              className="rounded-full px-2.5 py-1 whitespace-nowrap no-underline transition hover:bg-[var(--butter)]"
              href={link.href}
            >
              {link.label}
            </a>
          ))}
          <div className="mx-1">{themeToggle}</div>
          <a
            className="rounded-full bg-[var(--jam)] px-4 py-1.5 font-bold whitespace-nowrap text-[var(--bg)] no-underline transition hover:brightness-105"
            href="#order"
          >
            Order
          </a>
        </div>

        {/* Mobile controls: theme toggle + hamburger button */}
        <div className="flex shrink-0 items-center gap-2 md:hidden">
          {themeToggle}
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-menu"
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border-2 border-[var(--check)] bg-[var(--bg)] text-[var(--ink)] transition hover:bg-[var(--butter)]"
          >
            {menuOpen ? (
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
                <path d="M18 6L6 18M6 6l12 12" />
              </svg>
            ) : (
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
                <path d="M4 7h16M4 12h16M4 17h16" />
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* Mobile dropdown menu */}
      {menuOpen && (
        <div
          id="mobile-nav-menu"
          className="mt-3 rounded-2xl border-2 border-dotted border-[var(--check)] bg-[var(--bg)] p-3 shadow-[4px_6px_0_var(--check)] md:hidden"
        >
          <div className="grid grid-cols-2 gap-1.5">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="flex min-h-[42px] items-center rounded-xl px-3 font-bold no-underline transition hover:bg-[var(--butter)]"
              >
                {link.label}
              </a>
            ))}
          </div>
          <a
            href="#order"
            onClick={() => setMenuOpen(false)}
            className="btn mt-2.5 block w-full text-center"
          >
            Order on WhatsApp
          </a>
        </div>
      )}
    </nav>
  );
}
