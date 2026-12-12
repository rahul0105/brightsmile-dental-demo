import { site } from "@/lib/site";
import SectionHeading from "./SectionHeading";

export default function Testimonials() {
  return (
    <section className="mx-auto max-w-6xl px-5 py-24">
      <div className="flex flex-wrap items-end justify-between gap-4">
        {/* <h2 className="font-display text-4xl font-semibold tracking-tight md:text-5xl">
          What patients say
        </h2> */}
        <SectionHeading title="What patients say" />
        {/* Honest label: these are placeholders, not real reviews */}
        <p className="rounded-full bg-sand px-3 py-1 text-xs font-semibold text-ink/60">
          Sample testimonials for this demo
        </p>
      </div>

      <div className="mt-12 grid gap-5 md:grid-cols-3">
        {site.testimonials.map((t, index) => (
          <figure
            key={index}
            className="flex flex-col rounded-3xl bg-sand/70 p-7"
          >
            <span className="font-display text-6xl leading-none text-coral">
              &ldquo;
            </span>
            <blockquote className="mt-2 flex-1 text-lg leading-relaxed">
              {t.quote}
            </blockquote>
            <figcaption className="mt-6 text-sm">
              <span className="font-bold">{t.name}</span>
              <span className="text-ink/60"> · {t.detail}</span>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
