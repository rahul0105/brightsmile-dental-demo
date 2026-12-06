import Icon from "./Icons";
import { site, whatsappLink } from "@/lib/site";

// No "use client" here: this is a Server Component. It has no state or
// clicks to handle, so Next.js renders it to plain HTML.
export default function Hero() {
  const { hero, stats } = site;

  return (
    <section id="top" className="relative overflow-hidden">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 pb-20 pt-12 md:grid-cols-[1.1fr_0.9fr] md:pt-20">
        <div>
          <p className="inline-flex items-center gap-2 rounded-full bg-mint px-3 py-1 text-sm font-semibold text-teal-dark">
            <span className="h-2 w-2 rounded-full bg-teal" />
            {hero.eyebrow}
          </p>

          <h1 className="mt-6 font-display text-5xl font-semibold leading-[1.05] tracking-tight md:text-6xl">
            {hero.title}
          </h1>

          <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink/75">{hero.subtitle}</p>

          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href={whatsappLink(`Hi ${site.shortName}, I'd like to book an appointment.`)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-coral px-6 py-3.5 font-semibold text-white shadow-lg shadow-coral/25 transition hover:bg-coral-dark"
            >
              <Icon name="whatsapp" className="h-5 w-5" />
              Book on WhatsApp
            </a>
            <a
              href={site.phoneLink}
              className="inline-flex items-center gap-2 rounded-full border border-ink/20 px-6 py-3.5 font-semibold transition hover:border-ink hover:bg-white"
            >
              <Icon name="phone" className="h-5 w-5" />
              Call the clinic
            </a>
          </div>

          <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm font-medium text-ink/70">
            {hero.highlights.map((item) => (
              <li key={item} className="flex items-center gap-2">
                <Icon name="check" className="h-4 w-4 text-teal" />
                {item}
              </li>
            ))}
          </ul>
        </div>

        {/* Visual: a calm card composition instead of a stock photo */}
        <div className="relative mx-auto w-full max-w-md">
          <div className="aspect-[4/5] rounded-[2.5rem] bg-gradient-to-br from-teal to-ink p-8 text-cream shadow-2xl shadow-ink/20">
            <div className="flex h-full flex-col justify-between">
              <div className="flex items-center justify-between">
                <span className="text-sm uppercase tracking-[0.2em] text-cream/70">Sector 62</span>
                <span className="rounded-full bg-cream/15 px-3 py-1 text-xs">Noida</span>
              </div>
              <Icon name="tooth" className="mx-auto h-40 w-40 text-cream/90" />
              <p className="font-display text-3xl leading-tight">
                Care that starts with listening.
              </p>
            </div>
          </div>

          <div className="absolute -left-4 top-[24%] rounded-2xl bg-white p-4 shadow-xl md:-left-10">
            <p className="text-xs font-semibold uppercase tracking-wide text-ink/50">Next slot</p>
            <p className="mt-1 font-semibold">Today, 5:30 PM</p>
          </div>

          <div className="absolute -right-3 top-[50%] flex items-center gap-3 rounded-2xl bg-white p-4 shadow-xl md:-right-8">
            <span className="grid h-10 w-10 place-items-center rounded-full bg-mint text-teal">
              <Icon name="clock" className="h-5 w-5" />
            </span>
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide text-ink/50">Sundays</p>
              <p className="font-semibold">10 AM – 2 PM</p>
            </div>
          </div>
        </div>
      </div>

      {/* Stats strip */}
      <div className="border-y border-ink/10 bg-white/60">
        <dl className="mx-auto grid max-w-6xl grid-cols-3 divide-x divide-ink/10 px-5">
          {stats.map((stat) => (
            <div key={stat.label} className="py-6 text-center">
              <dt className="text-xs font-medium text-ink/60 sm:text-sm">{stat.label}</dt>
              <dd className="order-first font-display text-2xl font-semibold sm:text-3xl">
                {stat.value}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
