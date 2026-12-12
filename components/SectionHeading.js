export default function SectionHeading({
  eyebrow,
  title,
  subtitle,
  light = false,
}) {
  return (
    <>
      {eyebrow && (
        <p
          className={`text-sm font-semibold uppercase tracking-[0.2em] ${light ? "text-mint" : "text-teal"}`}
        >
          {eyebrow}
        </p>
      )}
      <h2 className="mt-3 font-display text-4xl font-semibold tracking-tight md:text-5xl">
        {title}
      </h2>
      {subtitle && (
        <p
          className={`mt-4 text-lg ${light ? "text-cream/70" : "text-ink/70"}`}
        >
          {subtitle}
        </p>
      )}
    </>
  );
}
