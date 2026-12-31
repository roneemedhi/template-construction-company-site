import { useState, useEffect } from 'react';
import { MapPin, X } from 'lucide-react';
import { projects, type Project } from '@/data/content';
import SectionHeading from '@/components/SectionHeading';

/**
 * Project gallery. Clicking a card opens a lightbox (a simple modal — no
 * routing) showing a larger image and a longer description.
 */
export default function Projects() {
  // The currently open project, or null when the lightbox is closed.
  const [active, setActive] = useState<Project | null>(null);

  // Close the lightbox on the Escape key and lock body scroll while open.
  useEffect(() => {
    if (!active) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActive(null);
    };
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [active]);

  return (
    <section id="projects" className="bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Recent work"
          title="Projects"
          intro="A sample of the homes and businesses we have built across the region."
        />

        <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <button
              key={project.title}
              type="button"
              onClick={() => setActive(project)}
              className="group block overflow-hidden rounded-sm bg-dove text-left shadow-sm transition-shadow duration-300 hover:shadow-xl"
            >
              <div className="aspect-[4/3] overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="p-6">
                <p className="font-heading text-xs uppercase tracking-widest text-cobalt">
                  {project.type}
                </p>
                <h3 className="mt-2 text-2xl font-bold text-ink">{project.title}</h3>
                <p className="mt-2 flex items-center gap-1 font-body text-sm text-ink/75">
                  <MapPin size={14} aria-hidden="true" />
                  {project.location}
                </p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      {active && (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center bg-ink/80 p-4"
          role="dialog"
          aria-modal="true"
          aria-label={active.title}
          onClick={() => setActive(null)}
        >
          <div
            className="relative max-h-[90vh] w-full max-w-3xl overflow-auto rounded-sm bg-white"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setActive(null)}
              aria-label="Close"
              className="absolute right-3 top-3 inline-flex h-12 w-12 items-center justify-center rounded-sm bg-white/90 text-ink shadow hover:bg-white"
            >
              <X size={22} />
            </button>
            <img
              src={active.image}
              alt={active.title}
              className="aspect-video w-full object-cover"
            />
            <div className="p-6 sm:p-8">
              <p className="font-heading text-xs uppercase tracking-widest text-cobalt">
                {active.type} · {active.location}
              </p>
              <h3 className="mt-2 text-3xl font-bold text-ink">{active.title}</h3>
              <p className="mt-4 font-body text-ink/70">{active.description}</p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
