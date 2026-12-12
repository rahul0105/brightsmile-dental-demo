import Icon from "./Icons";
import { site } from "@/lib/site";
import SectionHeading from "./SectionHeading";

export default function Services() {
  return (
    <section id="services" className="mx-auto max-w-6xl px-5 py-24">
      <div className="max-w-2xl">
        {/* <p className="text-sm font-semibold uppercase tracking-[0.2em] text-teal">Treatments</p>
        <h2 className="mt-3 font-display text-4xl font-semibold tracking-tight md:text-5xl">
          Everything your smile needs, under one roof.
        </h2>
        <p className="mt-4 text-lg text-ink/70">
          Starting prices are shown so you know what to expect before you walk in.
        </p> */}
        <SectionHeading
          eyebrow="Treatments"
          title="Everything your smile needs, under one roof."
          subtitle="Starting prices are shown so you know what to expect before you walk in."
        />
      </div>

      {/* .map() turns each service object into a card.
          "key" helps React track which card is which. */}
      <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {site.services.map((service) => (
          <article
            key={service.title}
            className="group flex flex-col rounded-3xl border border-ink/10 bg-white p-7 transition hover:-translate-y-1 hover:shadow-xl hover:shadow-ink/5"
          >
            <span className="grid h-12 w-12 place-items-center rounded-2xl bg-mint text-teal transition group-hover:bg-teal group-hover:text-cream">
              <Icon name={service.icon} />
            </span>
            <h3 className="mt-6 text-xl font-bold">{service.title}</h3>
            <p className="mt-2 flex-1 leading-relaxed text-ink/70">
              {service.description}
            </p>
            <p className="mt-6 border-t border-ink/10 pt-4 text-sm font-semibold text-teal-dark">
              {service.price}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}
