# BrightSmile Dental Studio — Demo Website

**🔗 Live demo:** https://brightsmile-dental-demo-three.vercel.app

A one-page website for a dental clinic, built with **Next.js 16 (App Router)** and **Tailwind CSS v4**.
BrightSmile is a fictional clinic. This is a demo/template by Rahul Chourasia.

## Features

- Data-driven template: the whole site reads from `lib/site.js`. Change that one file to make a site for a new client.
- Appointment form with validation that opens WhatsApp with a pre-filled booking message
- Mobile menu and FAQ accordion (client components with `useState`)
- Responsive layout, keyboard focus styles, SEO metadata
- Static export (`output: "export"`): no server needed

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000

## Deploy (free) on Vercel

1. Push this folder to a new GitHub repo.
2. Go to vercel.com → Add New Project → import the repo → Deploy.
3. Put the live link on rahulchourasia.in and in your CV.

## Folder structure

```
app/
  layout.js      wraps every page, sets <title> and fonts
  page.js        the "/" route, puts the sections together
  globals.css    Tailwind + colour and font tokens
components/      one file per section
AppointmentForm.js : use for appointform by controlling input and validating form data  using function validate
contact.js: it a simple component for 3 diffrent ui detail like clinic timing, address with map and contact number
Doctor.js :  simple component with doctor details
Faq.js:  Accordion component with single mode where state is created to put the index of faq
Footer.js: simple footer with website name and build by
Hero.js: Component where first user land and got the detail of whatsapp and call clinic,date& time
Icons.js: stores different icons as svg and export them for use
Navbar.js: component where navigation depend for mobile and laptop
Services: it a simple compoenent where dortor services are listed.
Testimonial.js: its a simple compoenent where patient opion are there
lib/site.js      all business data (edit this per client)
```

## Server vs Client Components

| Component                                             | Type   | Why                                        |
| ----------------------------------------------------- | ------ | ------------------------------------------ |
| Hero, Services, Doctor, Testimonials, Contact, Footer | Server | Only display data, no clicks or state      |
| Navbar                                                | Client | `useState` to open/close the mobile menu   |
| Faq                                                   | Client | `useState` for which question is open      |
| AppointmentForm                                       | Client | Controlled inputs, validation, `useEffect` |

## Your tasks — so this becomes YOUR project

Do these yourself (no AI writing the code; ask AI only to explain):

1. **Read every file.** For each component write one line in this README: what it does.
2. **Change the brand.** Make it a coaching institute or gym by editing only `lib/site.js`.
3. **Add a "Before / After" or "Gallery" section** as a new Server Component that reads from `site.js`.
4. **Add a sticky WhatsApp button** at the bottom-right on mobile.
5. **Extract a reusable `<SectionHeading>` component** — the eyebrow + h2 pattern repeats in 4 places.
6. **Week 7: convert to TypeScript** (`.js` → `.tsx`, add a type for the `site` object).
7. **Week 8: write 3 tests** with Jest + React Testing Library for `AppointmentForm` validation.

When you can explain every line, put it in your portfolio.
