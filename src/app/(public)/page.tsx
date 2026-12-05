// ISR: revalidate every 60s so FAQ / stat edits appear quickly
export const revalidate = 60;

import type { Metadata } from "next";
import { Hero } from "@/components/sections/Hero";
import { ServicesGrid } from "@/components/sections/ServicesGrid";
import { BeforeAfterGallery } from "@/components/sections/BeforeAfterGallery";
import { DoctorSection } from "@/components/sections/DoctorSection";
import { FaqSection } from "@/components/sections/FaqSection";
import { EmergencyStrip } from "@/components/sections/EmergencyStrip";
import { HomeBooking } from "@/components/sections/HomeBooking";
import { CtaBand } from "@/components/sections/CtaBand";
import { AppDownloadStrip } from "@/components/sections/AppDownloadStrip";
import { prisma } from "@/lib/prisma";
import { faqs as staticFaqs, site } from "@/lib/site";
import { getSiteStats } from "@/lib/site-settings";
import { getGoogleReviews } from "@/lib/google-reviews";

export const metadata: Metadata = {
  title: `Dental Clinic, Mahalakshmi Layout, Bengaluru | Implants & Smile Makeovers | ${site.doctor}`,
  description: `Top-rated dental clinic near Mahalakshmi Metro, Bengaluru. Implants, smile makeovers, crowns & full mouth rehab by Dr. Akshatha V (MDS Prosthodontist). Open evenings till 9:30 PM & Sundays. ${site.rating}★ on Google.`,
  alternates: { canonical: "/" },
  openGraph: {
    title: `Dental Clinic in Mahalakshmi Layout, Bengaluru | ${site.doctor}`,
    description: `Top-rated dental clinic near Mahalakshmi Metro — implants, smile makeovers, crowns & full mouth rehabilitation by MDS Prosthodontist Dr. Akshatha V. Open till 9:30 PM evenings.`,
    url: "/",
    type: "website",
  },
};

async function getActiveFaqs(): Promise<{ q: string; a: string }[]> {
  try {
    const rows = await prisma.siteFaq.findMany({
      where: { isActive: true },
      orderBy: [{ sortOrder: "asc" }, { createdAt: "asc" }],
    });
    return rows.length > 0 ? rows.map((r) => ({ q: r.question, a: r.answer })) : staticFaqs;
  } catch {
    return staticFaqs;
  }
}

export default async function HomePage() {
  const [faqItems, googleReviews, stats] = await Promise.all([
    getActiveFaqs(),
    getGoogleReviews(),   // live from Google Places API (cached 6h)
    getSiteStats(),       // for years experience + patients served
  ]);

  // FAQPage schema for homepage FAQ section
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqItems.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <Hero
        reviewCount={googleReviews.reviewCount}
        rating={googleReviews.rating}
        yearsExperience={stats.yearsExperience}
        patientsServed={stats.patientsServed}
      />
      <EmergencyStrip />
      <ServicesGrid />
      <BeforeAfterGallery />
      <CtaBand />
      <DoctorSection />
      <HomeBooking />
      <AppDownloadStrip />
      <FaqSection items={faqItems} />
      {/* Location strip — geographic signal for local pack */}
      <section className="border-t border-line bg-bg-soft py-10">
        <div className="mx-auto w-[min(1120px,calc(100%-2rem))]">
          <div className="grid gap-6 md:grid-cols-2 items-center">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-blue mb-2">Find Us</p>
              <h2 className="text-2xl font-bold text-navy mb-3">Mahalakshmi Layout, Bengaluru</h2>
              <address className="not-italic text-sm text-muted leading-relaxed mb-4">
                K M Arcade, opp. Swimming Pool &amp; Bus Stop,<br />
                next to Buddha Statue, Mahalakshmi Layout,<br />
                Bengaluru, Karnataka 560096
              </address>
              <p className="text-sm text-muted mb-1">🕐 {site.hoursShort}</p>
              <p className="text-sm text-muted mb-4">📍 Near Mahalakshmi Metro Station</p>
              <a
                href="https://www.google.com/maps/search/Akshatha+Dental+Clinic+Mahalakshmi+Layout+Bengaluru"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm font-semibold text-blue hover:underline"
              >
                Get directions on Google Maps →
              </a>
            </div>
            <div className="rounded-2xl overflow-hidden shadow-[var(--shadow)] h-[280px]">
              <iframe
                src="https://maps.google.com/maps?q=Akshatha+Dental+Clinic+KM+Arcade+Mahalakshmi+Layout+Bengaluru&z=15&output=embed"
                width="100%"
                height="280"
                style={{ border: 0 }}
                loading="lazy"
                allowFullScreen
                referrerPolicy="no-referrer-when-downgrade"
                title="Akshatha Dental Clinic — Mahalakshmi Layout, Bengaluru"
              />
            </div>
          </div>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
