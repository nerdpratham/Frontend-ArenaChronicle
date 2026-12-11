import { useState } from "react";
import type { ReactNode } from "react";

const navLinks = ["News", "Highlights", "Standings", "Schedule"];

function SocialIcon({ children, label }: { children: ReactNode; label: string }) {
  return (
    <a
      href="#"
      aria-label={label}
      className="w-8 h-8 rounded-full bg-brand-green flex items-center justify-center text-white hover:bg-brand-orange transition-colors shrink-0"
    >
      {children}
    </a>
  );
}

function SocialIcons() {
  return (
    <>
      <SocialIcon label="Telegram">
        <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
          <path d="M21.9 4.3 18.6 20c-.2 1-.9 1.3-1.7.8l-4.8-3.5-2.3 2.2c-.3.3-.5.5-1 .5l.3-4.9 8.9-8.1c.4-.3-.1-.5-.6-.2L6.4 13 1.6 11.5c-1-.3-1-1 .2-1.5l19-7.3c.8-.3 1.6.2 1.3 1.6Z" />
        </svg>
      </SocialIcon>
      <SocialIcon label="Instagram">
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
          <rect x="3" y="3" width="18" height="18" rx="5" />
          <circle cx="12" cy="12" r="4" />
          <circle cx="17.3" cy="6.7" r="0.8" fill="currentColor" stroke="none" />
        </svg>
      </SocialIcon>
      <SocialIcon label="X">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
          <path d="M18.9 3H22l-7.2 8.2L23.3 21h-6.6l-5.2-6.8L5.6 21H2.5l7.7-8.8L1.5 3h6.8l4.7 6.2Zm-1.2 16h1.7L7.4 4.9H5.6Z" />
        </svg>
      </SocialIcon>
    </>
  );
}

function SignInLink() {
  return (
    <a
      href="/login"
      className="inline-flex w-fit items-center rounded-lg bg-brand-green px-4 py-2 text-xs font-bold uppercase tracking-wide text-white transition-colors hover:bg-brand-green-dark"
    >
      Sign in
    </a>
  );
}

interface NavbarProps {
  tickerOpen: boolean;
  onToggleTicker: () => void;
}

export default function Navbar({ tickerOpen, onToggleTicker }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <nav className="relative bg-brand-cream border-b border-brand-ink/10">
      <div className="flex items-center px-4 sm:px-6 lg:px-8 h-16 gap-4 lg:gap-8">
        {/* Logo */}
        <div className="flex items-center gap-2 shrink-0">
          <svg width="26" height="26" viewBox="0 0 28 28" fill="none">
            <polygon points="14,2 26,8 26,20 14,26 2,20 2,8" fill="var(--color-brand-green)" />
            <path d="M10 10 L14 7 L18 10 L16 16 H12 Z" fill="var(--color-brand-cream)" />
          </svg>
          <span className="text-brand-ink font-extrabold text-sm sm:text-base tracking-wide uppercase whitespace-nowrap">
            Arena Chronicle
          </span>
        </div>

        {/* Nav Links — desktop */}
        <div className="hidden lg:flex items-center gap-8 mx-auto">
          {navLinks.map((link) => (
            <a
              key={link}
              href="#"
              className="text-sm font-semibold text-brand-ink/70 hover:text-brand-orange uppercase tracking-wide transition-colors"
            >
              {link}
            </a>
          ))}
          <button
            type="button"
            onClick={onToggleTicker}
            aria-expanded={tickerOpen}
            className="flex items-center gap-1 text-sm font-semibold text-brand-ink/70 hover:text-brand-orange uppercase tracking-wide cursor-pointer transition-colors"
          >
            Leagues <span className={`text-xs transition-transform ${tickerOpen ? "rotate-180" : ""}`}>▾</span>
          </button>
        </div>

        {/* Social icons — desktop */}
        <div className="hidden lg:flex items-center gap-3 shrink-0">
          <SocialIcons />
          <SignInLink />
        </div>

        {/* Hamburger — mobile/tablet */}
        <button
          type="button"
          onClick={() => setMobileOpen((v) => !v)}
          aria-expanded={mobileOpen}
          aria-label="Toggle menu"
          className="lg:hidden ml-auto w-9 h-9 flex flex-col items-center justify-center gap-1.5 shrink-0"
        >
          <span className={`block w-6 h-0.5 bg-brand-ink transition-transform ${mobileOpen ? "translate-y-2 rotate-45" : ""}`} />
          <span className={`block w-6 h-0.5 bg-brand-ink transition-opacity ${mobileOpen ? "opacity-0" : ""}`} />
          <span className={`block w-6 h-0.5 bg-brand-ink transition-transform ${mobileOpen ? "-translate-y-2 -rotate-45" : ""}`} />
        </button>
      </div>

      {/* Mobile menu panel */}
      <div
        inert={!mobileOpen}
        className={`lg:hidden overflow-hidden transition-[max-height] duration-300 ease-in-out bg-brand-cream border-t border-brand-ink/10 ${
          mobileOpen ? "max-h-96" : "max-h-0"
        }`}
      >
        <div className="flex flex-col gap-4 px-4 sm:px-6 py-5">
          {navLinks.map((link) => (
            <a
              key={link}
              href="#"
              className="text-sm font-semibold text-brand-ink/70 hover:text-brand-orange uppercase tracking-wide transition-colors"
            >
              {link}
            </a>
          ))}
          <button
            type="button"
            onClick={onToggleTicker}
            aria-expanded={tickerOpen}
            className="flex items-center gap-1 text-sm font-semibold text-brand-ink/70 hover:text-brand-orange uppercase tracking-wide cursor-pointer transition-colors"
          >
            Leagues <span className={`text-xs transition-transform ${tickerOpen ? "rotate-180" : ""}`}>▾</span>
          </button>
          <div className="flex items-center gap-3 pt-2">
            <SocialIcons />
            <SignInLink />
          </div>
        </div>
      </div>
    </nav>
  );
}
