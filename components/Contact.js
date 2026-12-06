import Icon from "./Icons";
import { site } from "@/lib/site";

export default function Contact() {
  return (
    <section className="mx-auto max-w-6xl px-5 py-24">
      <div className="grid gap-5 md:grid-cols-3">
        <div className="rounded-3xl border border-ink/10 bg-white p-7">
          <Icon name="clock" className="h-7 w-7 text-teal" />
          <h3 className="mt-5 text-lg font-bold">Clinic timings</h3>
          <dl className="mt-3 space-y-2">
            {site.timings.map((t) => (
              <div key={t.day} className="flex justify-between gap-4 text-sm">
                <dt className="text-ink/60">{t.day}</dt>
                <dd className="font-semibold">{t.hours}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="rounded-3xl border border-ink/10 bg-white p-7">
          <Icon name="pin" className="h-7 w-7 text-teal" />
          <h3 className="mt-5 text-lg font-bold">Find us</h3>
          <p className="mt-3 text-sm leading-relaxed text-ink/70">{site.address}</p>
          <a
            href={site.mapsLink}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-teal"
          >
            Open in Google Maps <Icon name="arrow" className="h-4 w-4" />
          </a>
        </div>

        <div className="rounded-3xl bg-teal p-7 text-cream">
          <Icon name="phone" className="h-7 w-7" />
          <h3 className="mt-5 text-lg font-bold">Talk to us</h3>
          <a href={site.phoneLink} className="mt-3 block text-2xl font-semibold">
            {site.phoneDisplay}
          </a>
          <a href={`mailto:${site.email}`} className="mt-1 block text-sm text-cream/80">
            {site.email}
          </a>
        </div>
      </div>
    </section>
  );
}
