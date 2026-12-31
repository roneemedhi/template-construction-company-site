import { company, navLinks } from '@/data/content';

/** Site footer: logo, tagline, anchor links, service area, and copyright. */
export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-cobalt text-white">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2">
          <div className="max-w-md">
            <p className="font-heading text-2xl font-bold uppercase tracking-tight">
              {company.name}
            </p>
            <p className="mt-3 font-body text-white/70">{company.tagline}</p>
            <p className="mt-4 font-body text-sm text-white/60">{company.serviceArea}</p>
          </div>

          <nav className="md:justify-self-end" aria-label="Footer">
            <ul>
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="inline-flex min-h-[44px] items-center font-heading uppercase tracking-wide text-white/80 transition-colors hover:text-white"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="mt-12 border-t border-white/15 pt-6 font-body text-sm text-white/60">
          © {year} {company.name}. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
