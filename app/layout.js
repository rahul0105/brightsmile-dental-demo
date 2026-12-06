import "@fontsource-variable/fraunces";
import "@fontsource-variable/manrope";
import "./globals.css";
import { site } from "@/lib/site";

// Next.js reads this object and writes the <title> and <meta> tags
// for you. This is what Google shows in search results.
export const metadata = {
  title: `${site.name} | Dentist in Sector 62, Noida`,
  description: site.hero.subtitle,
};

// layout.js wraps every page. It is a Server Component by default.
export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
