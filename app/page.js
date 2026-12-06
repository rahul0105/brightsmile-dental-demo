import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import Doctor from "@/components/Doctor";
import Testimonials from "@/components/Testimonials";
import AppointmentForm from "@/components/AppointmentForm";
import Faq from "@/components/Faq";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import { site } from "@/lib/site";

// page.js inside /app = the "/" route. The page itself is a Server
// Component; only Navbar, Faq and AppointmentForm run in the browser.
export default function Home() {
  return (
    <>
      <div className="bg-ink px-5 py-2 text-center text-xs text-cream/80">
        Demo website — {site.name} is a fictional clinic. Built by {site.builtBy.name}.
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
    </>
  );
}
