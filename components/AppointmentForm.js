"use client";

import { useEffect, useState } from "react";
import Icon from "./Icons";
import { site, whatsappLink } from "@/lib/site";
import SectionHeading from "./SectionHeading";

const emptyForm = {
  name: "",
  phone: "",
  service: "",
  date: "",
  slot: site.timeSlots[0],
  note: "",
};

// Returns an object of error messages. Empty object = form is valid.
function validate(form, today) {
  const errors = {};
  if (form.name.trim().length < 2) errors.name = "Please enter your name.";
  if (!/^[6-9]\d{9}$/.test(form.phone))
    errors.phone = "Enter a 10-digit mobile number.";
  if (!form.service) errors.service = "Choose a treatment.";
  if (!form.date) errors.date = "Pick a date.";
  else if (today && form.date < today)
    errors.date = "Date can't be in the past.";
  return errors;
}

export default function AppointmentForm() {
  const [form, setForm] = useState(emptyForm);
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(false);
  const [today, setToday] = useState("");

  // Runs once in the browser after the first render. We set "today" here
  // (not at build time) so the date picker always blocks past dates.
  useEffect(() => {
    setToday(new Date().toISOString().split("T")[0]);
  }, []);

  // One handler for every input: the input's "name" decides which
  // field of the form object to update. These are controlled inputs.
  function handleChange(event) {
    const { name, value } = event.target;
    setForm({ ...form, [name]: value });
    if (errors[name]) setErrors({ ...errors, [name]: undefined });
  }

  function handleSubmit(event) {
    event.preventDefault();
    const found = validate(form, today);
    setErrors(found);
    if (Object.keys(found).length > 0) return;

    const message = [
      `Hi ${site.shortName}, I'd like to book an appointment.`,
      `Name: ${form.name}`,
      `Phone: ${form.phone}`,
      `Treatment: ${form.service}`,
      `Date: ${form.date} (${form.slot})`,
      form.note && `Note: ${form.note}`,
    ]
      .filter(Boolean)
      .join("\n");

    window.open(whatsappLink(message), "_blank", "noopener,noreferrer");
    setSent(true);
  }

  const inputClass = (field) =>
    `mt-2 w-full rounded-xl border bg-white px-4 py-3 outline-none transition focus:border-teal focus:ring-4 focus:ring-teal/15 ${
      errors[field] ? "border-coral" : "border-ink/15"
    }`;

  return (
    <section id="book" className="bg-mint/60 py-24">
      <div className="mx-auto grid max-w-6xl gap-12 px-5 md:grid-cols-[0.9fr_1.1fr]">
        <div>
          {/* <p className="text-sm font-semibold uppercase tracking-[0.2em] text-teal">Book a visit</p>
          <h2 className="mt-3 font-display text-4xl font-semibold tracking-tight md:text-5xl">
            Pick a time. We&apos;ll confirm on WhatsApp.
          </h2> 
          <p className="mt-4 text-lg text-ink/70">
            Fill in the form and your details open in WhatsApp, ready to send. The clinic replies
            to confirm your slot.
          </p>*/}
          <SectionHeading
            eyebrow="Book a visit"
            title="Pick a time. We'll confirm on WhatsApp."
            subtitle=" Fill in the form and your details open in WhatsApp, ready to send. The clinic replies
            to confirm your slot."
          />
        </div>

        <div className="rounded-3xl bg-white p-6 shadow-xl shadow-ink/5 sm:p-8">
          {sent ? (
            <div className="py-10 text-center" role="status">
              <span className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-mint text-teal">
                <Icon name="check" className="h-7 w-7" />
              </span>
              <h3 className="mt-5 text-2xl font-bold">WhatsApp opened</h3>
              <p className="mt-2 text-ink/70">
                Press send in WhatsApp and the clinic will confirm your slot.
              </p>
              <button
                type="button"
                onClick={() => {
                  setForm(emptyForm);
                  setSent(false);
                }}
                className="mt-6 font-semibold text-teal underline underline-offset-4"
              >
                Book another appointment
              </button>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              noValidate
              className="grid gap-5 sm:grid-cols-2"
            >
              <label className="text-sm font-semibold">
                Full name
                <input
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  className={inputClass("name")}
                  autoComplete="name"
                />
                {errors.name && (
                  <span className="mt-1 block text-coral-dark">
                    {errors.name}
                  </span>
                )}
              </label>

              <label className="text-sm font-semibold">
                Mobile number
                <input
                  name="phone"
                  value={form.phone}
                  onChange={handleChange}
                  inputMode="numeric"
                  maxLength={10}
                  placeholder="10 digits"
                  className={inputClass("phone")}
                  autoComplete="tel-national"
                />
                {errors.phone && (
                  <span className="mt-1 block text-coral-dark">
                    {errors.phone}
                  </span>
                )}
              </label>

              <label className="text-sm font-semibold sm:col-span-2">
                Treatment
                <select
                  name="service"
                  value={form.service}
                  onChange={handleChange}
                  className={inputClass("service")}
                >
                  <option value="">Select a treatment</option>
                  {site.services.map((s) => (
                    <option key={s.title} value={s.title}>
                      {s.title}
                    </option>
                  ))}
                  <option value="Not sure / consultation">
                    Not sure / consultation
                  </option>
                </select>
                {errors.service && (
                  <span className="mt-1 block text-coral-dark">
                    {errors.service}
                  </span>
                )}
              </label>

              <label className="text-sm font-semibold">
                Preferred date
                <input
                  type="date"
                  name="date"
                  min={today}
                  value={form.date}
                  onChange={handleChange}
                  className={inputClass("date")}
                />
                {errors.date && (
                  <span className="mt-1 block text-coral-dark">
                    {errors.date}
                  </span>
                )}
              </label>

              <label className="text-sm font-semibold">
                Time of day
                <select
                  name="slot"
                  value={form.slot}
                  onChange={handleChange}
                  className={inputClass("slot")}
                >
                  {site.timeSlots.map((slot) => (
                    <option key={slot}>{slot}</option>
                  ))}
                </select>
              </label>

              <label className="text-sm font-semibold sm:col-span-2">
                Anything we should know?{" "}
                <span className="font-normal text-ink/50">(optional)</span>
                <textarea
                  name="note"
                  rows={3}
                  value={form.note}
                  onChange={handleChange}
                  className={inputClass("note")}
                />
              </label>

              <button
                type="submit"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-coral px-6 py-4 font-semibold text-white transition hover:bg-coral-dark sm:col-span-2"
              >
                <Icon name="whatsapp" className="h-5 w-5" />
                Send booking request
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
