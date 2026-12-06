"use client";

import { useState } from "react";
import Icon from "./Icons";
import { site } from "@/lib/site";

export default function Faq() {
  // Stores which question is open. null = all closed.
  const [openIndex, setOpenIndex] = useState(0);

  function toggle(index) {
    setOpenIndex(openIndex === index ? null : index);
  }

  return (
    <section id="faq" className="mx-auto max-w-3xl px-5 py-24">
      <h2 className="text-center font-display text-4xl font-semibold tracking-tight md:text-5xl">
        Common questions
      </h2>

      <div className="mt-12 divide-y divide-ink/10 rounded-3xl border border-ink/10 bg-white">
        {site.faqs.map((item, index) => {
          const isOpen = openIndex === index;
          return (
            <div key={item.q}>
              <h3>
                <button
                  type="button"
                  onClick={() => toggle(index)}
                  aria-expanded={isOpen}
                  aria-controls={`faq-panel-${index}`}
                  className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left text-lg font-semibold"
                >
                  {item.q}
                  <Icon
                    name="plus"
                    className={`h-5 w-5 shrink-0 text-teal transition-transform duration-200 ${
                      isOpen ? "rotate-45" : ""
                    }`}
                  />
                </button>
              </h3>
              {isOpen && (
                <p id={`faq-panel-${index}`} className="px-6 pb-6 leading-relaxed text-ink/70">
                  {item.a}
                </p>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
