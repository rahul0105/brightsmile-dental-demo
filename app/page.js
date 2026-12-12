import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import Doctor from "@/components/Doctor";
import Testimonials from "@/components/Testimonials";
import AppointmentForm from "@/components/AppointmentForm";
import Faq from "@/components/Faq";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import Icon from "@/components/Icons";
import { site, whatsappLink } from "@/lib/site";

// page.js inside /app = the "/" route. The page itself is a Server
// Component; only Navbar, Faq and AppointmentForm run in the browser.
export default function Home() {
  return (
    <>
      <div className="bg-ink px-5 py-2 text-center text-xs text-cream/80">
        Demo website — {site.name} is a fictional clinic. Built by{" "}
        {site.builtBy.name}.
      </div>
      <Navbar />
      <main>
        <Hero />
        <Services />
        <Doctor />
        <Testimonials />
        <AppointmentForm />
        <Faq />
        <Contact />
      </main>
      <Footer />
      {/* Mobile whatsapp icon on right down sticky */}

      <a
        href={whatsappLink(
          `Hi ${site.shortName}, I'd like to book an appointment.`,
        )}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Book an appointment on WhatsApp"
        className="inline-flex z-10 fixed bottom-6 right-6 items-center rounded-full bg-coral px-3 py-1.5 text-sm text-white transition hover:bg-coral-dark md:hidden"
      >
        <Icon name="whatsapp" className="h-6 w-6" />
      </a>
    </>
  );
}
