import { Quote } from 'lucide-react';
import { testimonials } from '@/data/content';
import SectionHeading from '@/components/SectionHeading';

/** Three client testimonials with name, project type, and town. */
export default function Testimonials() {
  return (
    <section id="testimonials" className="bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Kind words"
          title="Testimonials"
          intro="We would rather let our clients do the talking."
          centered
        />

        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-3">
          {testimonials.map((t) => (
            <figure
              key={t.name}
              className="flex h-full flex-col rounded-sm bg-dove p-8 shadow-sm"
            >
              <Quote size={32} className="text-cobalt" aria-hidden="true" />
              <blockquote className="mt-4 flex-1 font-body text-ink/80">
                “{t.quote}”
              </blockquote>
              <figcaption className="mt-6 border-t border-ink/10 pt-4">
                <div className="font-heading text-lg font-bold uppercase tracking-tight text-ink">
                  {t.name}
                </div>
                <div className="font-body text-sm text-ink/60">
                  {t.projectType} · {t.town}
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
