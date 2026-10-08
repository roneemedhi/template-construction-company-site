interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  intro?: string;
  /** Center the heading block. Defaults to false (left-aligned). */
  centered?: boolean;
}

/** Shared heading block used at the top of each content section. */
export default function SectionHeading({
  eyebrow,
  title,
  intro,
  centered = false,
}: SectionHeadingProps) {
  return (
    <div className={`max-w-2xl ${centered ? 'mx-auto text-center' : ''}`}>
      {eyebrow && (
        <p className="font-heading text-sm uppercase tracking-widest text-cobalt">
          {eyebrow}
        </p>
      )}
      <h2 className="mt-2 text-4xl font-bold text-ink sm:text-5xl">{title}</h2>
      {intro && <p className="mt-4 font-body text-lg text-ink/70">{intro}</p>}
      {/* Strong horizontal accent line — a nod to solid, built-to-last design. */}
      <div
        className={`mt-6 h-1 w-20 bg-cobalt ${centered ? 'mx-auto' : ''}`}
        aria-hidden="true"
      />
    </div>
  );
}
