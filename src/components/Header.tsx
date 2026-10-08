import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { company, navLinks } from '@/data/content';

/**
 * Sticky site header with the logo, anchor navigation, and a "Get a Quote"
 * button. Collapses to a hamburger menu below the `md` breakpoint.
 */
export default function Header() {
  const [open, setOpen] = useState(false);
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
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        {/* Logo */}
        <a
          href="#top"
          className="font-heading text-xl font-bold uppercase tracking-tight text-white sm:text-2xl"
        >
          {company.name}
        </a>

        {/* Desktop navigation */}
        <nav className="hidden items-center gap-8 md:flex" aria-label="Primary">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="font-heading text-sm uppercase tracking-wide text-white/90 transition-colors hover:text-white"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#contact"
            className="rounded-sm bg-white px-5 py-2 font-heading text-sm uppercase tracking-wide text-cobalt transition-colors hover:bg-dove"
          >
            Get a Quote
          </a>
        </nav>

        {/* Mobile menu toggle */}
        <button
          type="button"
          className="text-white md:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile dropdown menu */}
      {open && (
        <nav
          id="mobile-menu"
          className="border-t border-white/10 bg-cobalt px-4 pb-6 pt-2 md:hidden"
          aria-label="Mobile"
        >
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={closeMenu}
              className="block border-b border-white/10 py-3 font-heading text-base uppercase tracking-wide text-white"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#contact"
            onClick={closeMenu}
            className="mt-4 block rounded-sm bg-white px-5 py-3 text-center font-heading text-base uppercase tracking-wide text-cobalt"
          >
            Get a Quote
          </a>
        </nav>
      )}
    </header>
  );
}
