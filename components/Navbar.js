"use client";
// "use client" = this component runs in the browser, because it needs
// state (useState) to open and close the mobile menu.

import { useState } from "react";
import Icon from "./Icons";
import { site, whatsappLink } from "@/lib/site";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-ink/10 bg-cream/90 backdrop-blur">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4">
        <a href="#top" className="flex items-center gap-2">
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-teal text-cream">
            <Icon name="tooth" className="h-5 w-5" />
          </span>
          <span className="font-display text-xl font-semibold tracking-tight">
            {site.shortName}
          </span>
        </a>

        {/* Desktop links */}
        <ul className="hidden items-center gap-8 text-sm font-medium md:flex">
          {site.nav.map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                className="text-ink/75 transition hover:text-ink"
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        <a
          href={whatsappLink(
            `Hi ${site.shortName}, I'd like to book an appointment.`,
          )}
          target="_blank"
          rel="noopener noreferrer"
          className="hidden items-center gap-2 rounded-full bg-coral px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-coral-dark md:inline-flex"
        >
          <Icon name="whatsapp" className="h-4 w-4" />
          Book on WhatsApp
        </a>
        {/* Mobile menu button */}
        <button
          type="button"
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          aria-label={open ? "Close menu" : "Open menu"}
          className="grid h-10 w-10 place-items-center rounded-lg md:hidden"
        >
          <Icon name={open ? "close" : "menu"} />
        </button>
      </nav>

      {/* Mobile menu: rendered only when open is true */}
      {open && (
        <ul className="space-y-1 border-t border-ink/10 px-5 pb-5 pt-2 md:hidden">
          {site.nav.map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                onClick={() => setOpen(false)}
                className="block rounded-lg px-3 py-3 font-medium hover:bg-sand"
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      )}
    </header>
  );
}
