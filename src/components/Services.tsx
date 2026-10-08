import { services } from '@/data/content';
import SectionHeading from '@/components/SectionHeading';

/** Grid of service cards: icon, title, and a short description. */
export default function Services() {
  return (
    <section id="services" className="py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="What we do"
          title="Services"
          intro="One accountable team for every stage of your build, from the first pour to the final punch list."
        />

        <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => {
            const Icon = service.icon;
            return (
              <article
                key={service.title}
                className="group rounded-sm bg-white p-8 shadow-sm transition-shadow duration-300 hover:shadow-xl"
              >
                <span className="inline-flex h-14 w-14 items-center justify-center rounded-sm bg-cobalt text-white transition-colors group-hover:bg-cobalt-dark">
                  <Icon size={28} aria-hidden="true" />
                </span>
                <h3 className="mt-6 text-2xl font-bold text-ink">{service.title}</h3>
                <p className="mt-3 font-body text-ink/70">{service.description}</p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
