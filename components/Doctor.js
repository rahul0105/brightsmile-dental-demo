import Icon from "./Icons";
import { site } from "@/lib/site";
import SectionHeading from "./SectionHeading";

export default function Doctor() {
  const { doctor } = site;

  return (
    <section id="doctor" className="bg-ink py-24 text-cream">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 md:grid-cols-[0.8fr_1.2fr]">
        <div className="relative mx-auto aspect-square w-full max-w-sm rounded-[2.5rem] bg-gradient-to-br from-teal to-teal-dark">
          <span className="absolute inset-0 grid place-items-center font-display text-8xl font-semibold text-cream/90">
            {doctor.initials}
          </span>
          <span className="absolute -bottom-4 left-6 rounded-full bg-coral px-4 py-2 text-sm font-semibold">
            Lead dentist
          </span>
        </div>

        <div>
          {/* <p className="text-sm font-semibold uppercase tracking-[0.2em] text-mint">Meet your doctor</p>
          <h2 className="mt-3 font-display text-4xl font-semibold tracking-tight md:text-5xl">
            {doctor.name}
          </h2>
          <p className="mt-2 text-cream/70">{doctor.role}</p> */}

          <SectionHeading
            eyebrow="Meet your doctor"
            title={doctor.name}
            subtitle={doctor.role}
            light={true}
          />
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-cream/85">
            {doctor.bio}
          </p>

          <ul className="mt-8 space-y-3">
            {doctor.points.map((point) => (
              <li key={point} className="flex items-start gap-3">
                <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-mint text-ink">
                  <Icon name="check" className="h-4 w-4" />
                </span>
                {point}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
