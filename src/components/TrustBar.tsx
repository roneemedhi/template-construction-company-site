import { stats } from '@/data/content';

/** Horizontal bar of four headline stats under the hero. */
export default function TrustBar() {
  return (
    <section className="bg-cobalt-dark">
      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-8 px-4 py-12 sm:px-6 lg:grid-cols-4 lg:px-8">
        {stats.map((stat) => (
          <div key={stat.label} className="min-w-0 text-center">
            <div className="break-words font-heading text-3xl font-bold text-white min-[400px]:text-4xl sm:text-5xl">
              {stat.value}
            </div>
            <div className="mt-2 font-body text-sm uppercase tracking-wide text-white/70">
              {stat.label}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
