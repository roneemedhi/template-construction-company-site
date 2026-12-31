import { hero } from '@/data/content';

/** Full-width hero with the headline, subhead, and two CTAs over a photo. */
export default function Hero() {
  return (
    <section id="top" className="relative flex min-h-screen items-center">
      {/* Background photo */}
      <img
        src={hero.image}
        alt="A white two-story home with a wraparound porch, black window frames, and a cobalt blue front door"
        className="absolute inset-0 h-full w-full object-cover"
      />
      {/* Subtle neutral scrim (not blue) just to keep the white text legible */}
      <div
        className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/30 to-transparent"
        aria-hidden="true"
      />

      <div className="relative mx-auto w-full max-w-7xl px-4 py-28 sm:px-6 sm:py-32 lg:px-8">
        <div className="max-w-2xl rounded-sm bg-black/90 p-6 sm:p-10">
          <h1 className="break-words text-4xl font-bold text-white min-[400px]:text-5xl sm:text-6xl lg:text-7xl">
            {hero.headline}
          </h1>
          <p className="mt-6 max-w-xl font-body text-lg text-white/90 sm:text-xl">
            {hero.subhead}
          </p>
          <div className="mt-10 flex flex-col gap-4 sm:flex-row">
            <a
              href="#contact"
              className="inline-flex min-h-[48px] items-center justify-center rounded-sm bg-white px-8 text-center font-heading text-base uppercase tracking-wide text-cobalt transition-colors hover:bg-dove"
            >
              Get a Quote
            </a>
            <a
              href="#projects"
              className="inline-flex min-h-[48px] items-center justify-center rounded-sm border-2 border-white px-8 text-center font-heading text-base uppercase tracking-wide text-white transition-colors hover:bg-white hover:text-cobalt"
            >
              View Projects
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
