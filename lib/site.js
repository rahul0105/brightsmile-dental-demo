// ---------------------------------------------------------------
// SITE DATA — the only file you edit for a new client.
// Every section of the site reads from this object, so changing
// the name, services or timings here updates the whole website.
// ---------------------------------------------------------------

export const site = {
  name: "BrightSmile Dental Studio",
  shortName: "BrightSmile",
  tagline: "Gentle dental care in Sector 62, Noida",
  // Demo only: replace with the client's real WhatsApp number
  // (country code + number, no "+" or spaces), e.g. "919876543210".
  whatsapp: "910000000000",
  phoneDisplay: "+91 00000 00000",
  phoneLink: "tel:+910000000000",
  email: "hello@example.com",
  address: "Shop 12, Demo Plaza, Sector 62, Noida, UP 201309",
  mapsLink: "https://www.google.com/maps/search/?api=1&query=Sector+62+Noida",

  hero: {
    eyebrow: "Now booking for this week",
    title: "A dental visit you won't dread.",
    subtitle:
      "Check-ups, cleaning, braces and root canals with clear prices upfront and a doctor who explains every step.",
    highlights: ["Painless techniques", "Open on Sundays", "Clear pricing"],
  },

  stats: [
    { value: "12+", label: "Years of practice" },
    { value: "8", label: "Treatments offered" },
    { value: "7 days", label: "Open every week" },
  ],

  services: [
    {
      icon: "tooth",
      title: "Check-up & Cleaning",
      description: "Full oral exam, scaling and polishing in one 40-minute visit.",
      price: "From ₹800",
    },
    {
      icon: "sparkle",
      title: "Teeth Whitening",
      description: "In-clinic whitening that brightens your smile by several shades.",
      price: "From ₹6,000",
    },
    {
      icon: "shield",
      title: "Root Canal",
      description: "Modern rotary RCT done under local anaesthesia, usually in two sittings.",
      price: "From ₹4,500",
    },
    {
      icon: "align",
      title: "Braces & Aligners",
      description: "Metal, ceramic or clear aligners with a plan made for your teeth.",
      price: "From ₹35,000",
    },
    {
      icon: "crown",
      title: "Crowns & Bridges",
      description: "Natural-looking zirconia and ceramic crowns that last for years.",
      price: "From ₹5,000",
    },
    {
      icon: "child",
      title: "Kids' Dentistry",
      description: "Patient, playful care for children, from first teeth onwards.",
      price: "From ₹600",
    },
  ],

  doctor: {
    name: "Dr. Ananya Mehra",
    initials: "AM",
    role: "BDS, MDS — Conservative Dentistry",
    bio: "Dr. Mehra believes a good dentist explains before treating. Every patient gets a written plan, the cost before work starts, and time to ask questions.",
    points: [
      "Sterilised instruments for every patient",
      "Digital X-rays with lower radiation",
      "Treatment plan and cost shared upfront",
    ],
  },

  // Sample testimonials for the demo. For a real client, use only
  // genuine reviews the client gives you permission to show.
  testimonials: [
    {
      quote: "I had been avoiding a root canal for a year. It turned out to be far easier than I feared.",
      name: "Sample patient",
      detail: "Root canal",
    },
    {
      quote: "My son actually asks when his next visit is. The staff were very patient with him.",
      name: "Sample parent",
      detail: "Kids' dentistry",
    },
    {
      quote: "They told me the full cost on day one and stuck to it. No surprises.",
      name: "Sample patient",
      detail: "Braces",
    },
  ],

  timings: [
    { day: "Monday – Saturday", hours: "10:00 AM – 8:00 PM" },
    { day: "Sunday", hours: "10:00 AM – 2:00 PM" },
  ],

  timeSlots: ["Morning (10–1)", "Afternoon (1–5)", "Evening (5–8)"],

  faqs: [
    {
      q: "Do I need to book in advance?",
      a: "Booking is recommended so you don't wait, but walk-ins are welcome when a chair is free.",
    },
    {
      q: "Is root canal treatment painful?",
      a: "With local anaesthesia most patients feel pressure, not pain. We check you are comfortable throughout.",
    },
    {
      q: "Do you accept UPI and cards?",
      a: "Yes. We accept UPI, debit and credit cards, and cash.",
    },
    {
      q: "How long does a check-up take?",
      a: "A routine check-up with cleaning takes about 40 minutes.",
    },
  ],

  nav: [
    { label: "Services", href: "#services" },
    { label: "Doctor", href: "#doctor" },
    { label: "FAQ", href: "#faq" },
    { label: "Book", href: "#book" },
  ],

  builtBy: { name: "Rahul Chourasia", url: "https://rahulchourasia.in" },
};

// Builds a WhatsApp "click to chat" link with a pre-filled message.
export function whatsappLink(message) {
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`;
}
