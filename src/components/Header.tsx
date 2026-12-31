import { useState, useEffect } from 'react';
import { Menu, X, Moon, Sun } from 'lucide-react';
import { company, navLinks } from '@/data/content';

/**
 * Sticky site header with the logo, anchor navigation, and a "Get a Quote"
 * button. Collapses to a hamburger menu below the `md` breakpoint.
 */
const THEME_KEY = 'template-construction-company-site:theme';

export default function Header() {
  const [open, setOpen] = useState(false);
  const [theme, setTheme] = useState<'light' | 'dark'>(() =>
    document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light'
  );

  const toggleTheme = () => {
    const next = theme === 'dark' ? 'light' : 'dark';
    setTheme(next);
    document.documentElement.dataset.theme = next;
    document.documentElement.style.colorScheme = next;
    try { window.localStorage.setItem(THEME_KEY, next); } catch { /* private mode */ }
  };
  // Switch the header to a solid background once the user scrolls past the hero.
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const closeMenu = () => setOpen(false);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        scrolled || open ? 'bg-cobalt shadow-lg' : 'bg-cobalt/90'
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center gap-4 px-4 py-4 sm:px-6 lg:px-8">
        {/* Logo */}
        <a
          href="#top"
          className="inline-flex min-h-[44px] min-w-0 items-center font-heading text-lg font-bold uppercase leading-tight tracking-tight text-white min-[400px]:text-xl sm:text-2xl"
        >
          {company.name}
        </a>

        {/* Desktop navigation */}
        <nav className="ml-auto hidden items-center gap-2 lg:flex" aria-label="Primary">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="inline-flex min-h-[44px] items-center px-3 font-heading text-sm uppercase tracking-wide text-white/90 transition-colors hover:text-white"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#contact"
            className="ml-2 inline-flex min-h-[44px] items-center rounded-sm bg-white px-5 font-heading text-sm uppercase tracking-wide text-cobalt transition-colors hover:bg-dove"
          >
            Get a Quote
          </a>
        </nav>

        <div className="ml-auto flex shrink-0 items-center gap-1 lg:ml-0">
        <button
          type="button"
          className="theme-toggle inline-flex h-11 min-w-[44px] items-center justify-center gap-2 rounded-sm px-2 font-heading text-sm uppercase tracking-wide text-white transition-colors hover:bg-white/10 sm:px-3"
          aria-pressed={theme === 'dark'}
          aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
          onClick={toggleTheme}
        >
          {theme === 'dark' ? <Sun size={20} aria-hidden="true" /> : <Moon size={20} aria-hidden="true" />}
          <span className="hidden sm:inline">{theme === 'dark' ? 'Light' : 'Dark'}</span>
        </button>

        {/* Mobile menu toggle */}
        <button
          type="button"
          className="inline-flex h-11 w-11 items-center justify-center text-white lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X size={28} /> : <Menu size={28} />}
        </button>
        </div>
      </div>

      {/* Mobile dropdown menu */}
      {open && (
        <nav
          id="mobile-menu"
          className="border-t border-white/10 bg-cobalt px-4 pb-6 pt-2 lg:hidden"
          aria-label="Mobile"
        >
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={closeMenu}
              className="flex min-h-[48px] items-center border-b border-white/10 font-heading text-base uppercase tracking-wide text-white"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#contact"
            onClick={closeMenu}
            className="mt-4 flex min-h-[48px] items-center justify-center rounded-sm bg-white px-5 text-center font-heading text-base uppercase tracking-wide text-cobalt"
          >
            Get a Quote
          </a>
        </nav>
      )}
    </header>
  );
}
