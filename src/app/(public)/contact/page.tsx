export const revalidate = 3600;

import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/lib/site";
import { Section } from "@/components/ui/Section";
import { AppointmentForm } from "@/components/sections/AppointmentForm";
import { Button } from "@/components/ui/Button";

export const metadata: Metadata = {
  title: `Book Appointment | ${site.rating}★ Dental Clinic, Mahalakshmi Layout Bengaluru`,
  description: `Book a consultation with Dr. Akshatha V, MDS Prosthodontist, Mahalakshmi Layout, Bengaluru. Open evenings till 9:30 PM — Mon–Sat, and 7:30 PM on Sundays. ${site.rating}★ Google rating. Call or WhatsApp to confirm.`,
  alternates: { canonical: "/contact" },
  openGraph: {
    title: `Contact & Book Appointment | ${site.name}, Bengaluru`,
    description: `Book a consultation at ${site.name}, ${site.area}, Bengaluru. Mon–Sat 10:30 AM–9:30 PM, Sun till 7:30 PM. Call or WhatsApp ${site.phoneDisplay}.`,
    url: "/contact",
  },
};

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: site.url },
    { "@type": "ListItem", position: 2, name: "Contact & Book", item: `${site.url}/contact` },
  ],
};

export default function ContactPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      <section className="bg-bg-soft pt-28 pb-12">
        <div className="mx-auto w-[min(1120px,calc(100%-2rem))]">
          <nav aria-label="Breadcrumb" className="mb-6 text-xs text-muted">
            <ol className="flex items-center gap-1.5">
              <li><Link href="/" className="hover:text-blue">Home</Link></li>
              <li aria-hidden>/</li>
              <li className="text-navy font-semibold">Contact &amp; Book</li>
            </ol>
          </nav>
          <div className="text-center">
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-blue">Mahalakshmi Layout, Bengaluru</p>
            <h1 className="mt-3 text-4xl font-bold md:text-5xl">Book Your Consultation</h1>
            <p className="mx-auto mt-4 max-w-2xl text-lg text-muted">
              Limited appointments available daily — open till 9:30 PM. We confirm on WhatsApp.
            </p>
          </div>
        </div>
      </section>

      <Section>
        <div className="grid gap-10 lg:grid-cols-2">
          {/* Left: Clinic info */}
          <div>
            <h2 className="text-2xl font-bold">Clinic Details</h2>
            <ul className="mt-6 space-y-5 text-sm leading-relaxed text-navy-soft">
              <li>
                <strong className="block text-navy mb-1">Address</strong>
                <address className="not-italic text-muted">
                  K M Arcade, opp. Swimming Pool &amp; Bus Stop,<br />
                  next to Buddha Statue, Mahalakshmi Layout,<br />
                  Bengaluru, Karnataka 560096
                </address>
                <a
                  href={`https://www.google.com/maps/search/Akshatha+Dental+Clinic+Mahalakshmi+Layout+Bengaluru`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2 inline-block text-xs font-semibold text-blue hover:underline"
                >
                  Get directions on Google Maps →
                </a>
              </li>
              <li>
                <strong className="block text-navy mb-1">Phone</strong>
                <a href={`tel:${site.phone}`} className="text-blue hover:underline font-semibold">
                  {site.phoneDisplay}
                </a>
              </li>
              <li>
                <strong className="block text-navy mb-1">Hours</strong>
                <table className="text-muted text-xs mt-1 border-separate" style={{borderSpacing: "0 2px"}}>
                  <tbody>
                    <tr><td className="pr-4 font-medium text-navy-soft">Mon, Wed, Fri</td><td>11:00 AM – 9:30 PM</td></tr>
                    <tr><td className="pr-4 font-medium text-navy-soft">Tuesday</td><td>10:00 AM – 9:30 PM</td></tr>
                    <tr><td className="pr-4 font-medium text-navy-soft">Thursday</td><td>11:00 AM – 1:30 PM &amp; 4:30 – 9:30 PM</td></tr>
                    <tr><td className="pr-4 font-medium text-navy-soft">Saturday</td><td>10:30 AM – 9:30 PM</td></tr>
                    <tr><td className="pr-4 font-medium text-navy-soft">Sunday</td><td>12:00 PM – 7:30 PM</td></tr>
                  </tbody>
                </table>
              </li>
              <li>
                <strong className="block text-navy mb-1">Email</strong>
                <a href={`mailto:${site.email}`} className="text-blue hover:underline">
                  {site.email}
                </a>
              </li>
            </ul>

            <div className="mt-6 flex flex-wrap gap-3">
              <Button href={`tel:${site.phone}`} variant="secondary">
                📞 Call Now
              </Button>
              <Button
                href={`https://wa.me/${site.whatsapp}?text=${encodeURIComponent(
                  "Hi, I would like to book a dental consultation."
                )}`}
              >
                💬 WhatsApp
              </Button>
            </div>

            {/* How to find us */}
            <div className="mt-8 rounded-2xl border border-line bg-bg-soft p-5">
              <h3 className="font-semibold text-navy mb-2 text-sm">How to Find Us</h3>
              <p className="text-xs text-muted leading-relaxed">
                Located in <strong className="text-navy">Mahalakshmi Layout</strong>, a short drive from
                Rajajinagar Metro Station. Opposite the swimming pool &amp; bus stop, next to the Buddha statue.
                Easily accessible from Rajajinagar, Malleshwaram, Basaveshwaranagar, Yeshwanthpur, Vijayanagar,
                Nandini Layout, Peenya, Saraswati Nagar, Kurubarahalli, and Saraswatipura.
              </p>
            </div>

            {/* Nearby areas */}
            <div className="mt-4 rounded-2xl border border-line bg-bg-soft p-5">
              <h3 className="font-semibold text-navy mb-2 text-sm">Patients Visit From</h3>
              <p className="text-xs text-muted leading-relaxed">
                Mahalakshmi Layout · Rajajinagar · Malleshwaram · Basaveshwaranagar ·
                Vijayanagar · Yeshwanthpur · Nandini Layout · Peenya · Saraswati Nagar ·
                Kurubarahalli · Saraswatipura · Sadashivanagar · Mathikere · Nagarbhavi and across Bengaluru.
              </p>
            </div>

            <div className="mt-6 overflow-hidden rounded-3xl border border-line shadow-[var(--shadow-sm)]">
              <iframe
                title={`${site.name} location — Mahalakshmi Layout, Bengaluru`}
                src={site.mapsEmbed}
                className="h-64 w-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                aria-label="Google Map showing Akshatha Dental Clinic in Mahalakshmi Layout, Bengaluru"
              />
            </div>
          </div>

          {/* Right: Booking form */}
          <div id="book">
            <AppointmentForm />
          </div>
        </div>
      </Section>
    </>
  );
}
