import { Check } from 'lucide-react';
import { about } from '@/data/content';
import SectionHeading from '@/components/SectionHeading';

/** Two-column about section: photo on the left, story + values on the right. */
export default function About() {
  return (
    <section id="about" className="py-20 sm:py-28">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
        {/* Photo */}
        <div className="overflow-hidden rounded-sm shadow-lg">
          <img
            src={about.image}
            alt="A designer working on architectural blueprints at a drafting table"
            loading="lazy"
            className="aspect-[4/5] w-full object-cover"
          />
        </div>

        {/* Story + values */}
        <div>
          <SectionHeading eyebrow="About us" title={about.heading} />
          <p className="mt-6 font-body text-lg text-ink/70">{about.story}</p>

          <ul className="mt-8 space-y-5">
            {about.values.map((value) => (
              <li key={value.title} className="flex gap-4">
                <span className="mt-1 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-sm bg-cobalt text-white">
                  <Check size={18} aria-hidden="true" />
                </span>
                <div>
                  <h3 className="text-xl font-bold text-ink">{value.title}</h3>
                  <p className="font-body text-ink/70">{value.detail}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
