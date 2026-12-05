import type { Metadata } from "next";
import { Manrope, Lato } from "next/font/google";
import { site, services } from "@/lib/site";
import "./globals.css";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  display: "swap",
});

const lato = Lato({
  variable: "--font-lato",
  subsets: ["latin"],
  weight: ["400", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `Dental Clinic, Mahalakshmi Layout, Bengaluru | ${site.doctor}`,
    template: `%s | ${site.shortName}`,
  },
  description: `Top-rated dental clinic near Mahalakshmi Metro, Bengaluru. Dental implants, full mouth rehabilitation, crowns & smile makeovers by Dr. Akshatha V (MDS Prosthodontist). Open evenings till 9:30 PM & Sundays. ${site.rating}★ rated.`,
  keywords: [
    "prosthodontist in Bengaluru",
    "prosthodontist Mahalakshmi Layout",
    "dental implants Bengaluru",
    "dental implants cost Bengaluru",
    "full mouth rehabilitation Bengaluru",
    "MDS prosthodontist Bengaluru",
    "implant supported dentures Bengaluru",
    "smile makeover Bengaluru",
    "dental crowns Bengaluru",
    "dentures specialist Bengaluru",
    "tooth replacement Bengaluru",
    "cosmetic dentist Bengaluru",
    "prosthodontist Nandini Layout",
    "dental clinic Peenya",
    "dentist near Yeshwantpur",
    "prosthodontist Saraswati Nagar",
    "dental implants Kurubarahalli",
    "dentist Saraswatipura",
    "dental clinic near Peenya Industrial Area",
  ],
  authors: [{ name: site.doctor }],
  creator: site.doctor,
  publisher: site.name,
  alternates: {
    canonical: site.url,
  },
  openGraph: {
    title: `Dental Clinic in Mahalakshmi Layout, Bengaluru | ${site.doctor}`,
    description: `Top-rated dental clinic near Mahalakshmi Metro — implants, smile makeovers, crowns & full mouth rehabilitation by Dr. Akshatha V (MDS Prosthodontist). Open evenings till 9:30 PM.`,
    url: site.url,
    siteName: site.name,
    images: [
      {
        url: "/images/family-smile-consultation.jpg",
        width: 1200,
        height: 630,
        alt: `${site.doctor} — Specialist Prosthodontist in Bengaluru`,
      },
    ],
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: `Dental Clinic in Mahalakshmi Layout, Bengaluru | ${site.doctor}`,
    description: `Top-rated dental clinic near Mahalakshmi Metro — implants, smile makeovers, crowns & full mouth rehabilitation in Bengaluru. Open evenings till 9:30 PM.`,
    images: ["/images/family-smile-consultation.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
};

// ── Clinic / Dentist schema ────────────────────────────────────────────────────
const clinicSchema = {
  "@context": "https://schema.org",
  "@type": ["Dentist", "MedicalBusiness"],
  "@id": `${site.url}/#clinic`,
  name: site.name,
  alternateName: "Dr. Akshatha Dental Clinic",
  image: `${site.url}/images/doctor-portrait-clean.jpg`,
  url: site.url,
  telephone: site.phone,
  email: site.email,
  medicalSpecialty: "Prosthodontics",
  priceRange: "₹₹",
  address: {
    "@type": "PostalAddress",
    streetAddress: "K M Arcade, opp. Swimming Pool & Bus Stop, next to Buddha Statue",
    addressLocality: "Mahalakshmi Layout",
    addressRegion: "Karnataka",
    addressCountry: "IN",
    postalCode: "560096",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: 13.00261,
    longitude: 77.55663,
  },
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: site.rating,
    reviewCount: String(site.reviewCount),
    bestRating: "5",
    worstRating: "1",
  },
  openingHoursSpecification: [
    { "@type": "OpeningHoursSpecification", dayOfWeek: ["Monday", "Wednesday", "Friday"], opens: "11:00", closes: "21:30" },
    { "@type": "OpeningHoursSpecification", dayOfWeek: ["Tuesday"], opens: "10:00", closes: "21:30" },
    { "@type": "OpeningHoursSpecification", dayOfWeek: ["Thursday"], opens: "11:00", closes: "13:30" },
    { "@type": "OpeningHoursSpecification", dayOfWeek: ["Thursday"], opens: "16:30", closes: "21:30" },
    { "@type": "OpeningHoursSpecification", dayOfWeek: ["Saturday"], opens: "10:30", closes: "21:30" },
    { "@type": "OpeningHoursSpecification", dayOfWeek: ["Sunday"], opens: "12:00", closes: "19:30" },
  ],
  employee: {
    "@type": "Physician",
    "@id": `${site.url}/about#doctor`,
    name: site.doctor,
    jobTitle: "MDS Prosthodontist & Implantologist",
    medicalSpecialty: "Prosthodontics",
    url: `${site.url}/about`,
    image: `${site.url}/images/doctor-portrait-clean.jpg`,
    hasCredential: {
      "@type": "EducationalOccupationalCredential",
      credentialCategory: "PostgraduateDegree",
      name: "MDS — Prosthodontics and Crown & Bridge",
      recognizedBy: { "@type": "Organization", name: "Rajiv Gandhi University of Health Sciences, Karnataka" },
    },
    alumniOf: {
      "@type": "CollegeOrUniversity",
      name: "Rajiv Gandhi University of Health Sciences",
      address: { "@type": "PostalAddress", addressLocality: "Bengaluru", addressCountry: "IN" },
    },
    knowsAbout: [
      "Dental Implants",
      "Full Mouth Rehabilitation",
      "Zirconia Crowns",
      "Ceramic Bridges",
      "Complete Dentures",
      "Implant-Supported Dentures",
      "Cosmetic Veneers",
      "Smile Makeover",
      "All-on-4 Dental Implants",
    ],
    worksFor: { "@id": `${site.url}/#clinic` },
  },
  hasMap: site.mapsUrl,
  // sameAs: list of verified profiles — add URLs to site.ts; empty strings are filtered out
  sameAs: [
    site.gbpPage,
    site.instagram,
    site.facebook,
    site.practo,
    site.justdial,
  ].filter(Boolean),
  availableService: services.map((s) => ({
    "@type": "MedicalProcedure",
    name: s.title,
    url: `${site.url}/services/${s.slug}`,
    description: s.summary,
  })),
  areaServed: [
    { "@type": "City", name: "Bengaluru" },
    { "@type": "Neighborhood", name: "Mahalakshmi Layout" },
    { "@type": "Neighborhood", name: "Rajajinagar" },
    { "@type": "Neighborhood", name: "Basaveshwaranagar" },
    { "@type": "Neighborhood", name: "Yeshwanthpur" },
    { "@type": "Neighborhood", name: "Malleshwaram" },
    { "@type": "Neighborhood", name: "Nandini Layout" },
    { "@type": "Neighborhood", name: "Peenya" },
    { "@type": "Neighborhood", name: "Saraswati Nagar" },
    { "@type": "Neighborhood", name: "Kurubarahalli" },
    { "@type": "Neighborhood", name: "Saraswatipura" },
    { "@type": "Neighborhood", name: "Vijayanagar" },
  ],
  landmark: "Near Mahalakshmi Metro Station",
};

// ── WebSite schema with SearchAction ──────────────────────────────────────────
const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${site.url}/#website`,
  url: site.url,
  name: site.name,
  description: `Specialist prosthodontic clinic in ${site.area}, ${site.city}`,
  publisher: { "@id": `${site.url}/#clinic` },
};

const GA_ID = process.env.NEXT_PUBLIC_GA_ID;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-IN" className={`${manrope.variable} ${lato.variable} h-full`}>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        {/* Google Analytics 4 — active once NEXT_PUBLIC_GA_ID env var is set */}
        {GA_ID && (
          <>
            <script async src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} />
            <script
              dangerouslySetInnerHTML={{
                __html: `window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${GA_ID}',{page_path:window.location.pathname});`,
              }}
            />
          </>
        )}
      </head>
      <body className="min-h-full flex flex-col antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(clinicSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
        />
        {children}
      </body>
    </html>
  );
}
