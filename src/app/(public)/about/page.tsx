export const revalidate = 86400;

import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { site } from "@/lib/site";
import { Section } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";
import { CtaBand } from "@/components/sections/CtaBand";

export const metadata: Metadata = {
  title: `Dr. Akshatha V — MDS Prosthodontist & Implantologist in Bengaluru`,
  description: `Dr. Akshatha V is an MDS Prosthodontist & Implantologist with ${site.yearsExperience}+ years of experience at Akshatha Dental Clinic, Mahalakshmi Layout, Bengaluru. Specialist in dental implants, full mouth rehabilitation, crowns, dentures, and smile makeovers.`,
  alternates: { canonical: "/about" },
  openGraph: {
    title: `Dr. Akshatha V | MDS Prosthodontist in Bengaluru`,
    description: `${site.yearsExperience}+ years of specialist prosthodontic experience. Dental implants, full mouth rehabilitation, crowns & smile makeovers — Mahalakshmi Layout, Bengaluru.`,
    url: "/about",
    type: "profile",
    images: [
      {
        url: "/images/doctor-portrait-clean.jpg",
        width: 700,
        height: 880,
        alt: "Dr. Akshatha V — MDS Prosthodontist and Implantologist in Bengaluru",
      },
    ],
  },
};

const doctorSchema = {
  "@context": "https://schema.org",
  "@type": "Physician",
  "@id": `${site.url}/about#doctor`,
  name: site.doctor,
  jobTitle: "MDS Prosthodontist & Implantologist",
  description: `Dr. Akshatha V is an MDS-qualified Prosthodontist and Implantologist with over ${site.yearsExperience} years of clinical experience at Akshatha Dental Clinic, Mahalakshmi Layout, Bengaluru. She specialises in dental implants, full mouth rehabilitation, crowns, bridges, complete and partial dentures, and cosmetic smile makeovers.`,
  medicalSpecialty: "Prosthodontics",
  image: `${site.url}/images/doctor-portrait-clean.jpg`,
  url: `${site.url}/about`,
  telephone: site.phone,
  worksFor: {
    "@id": `${site.url}/#clinic`,
    "@type": "MedicalBusiness",
    name: site.name,
  },
  hasCredential: [
    {
      "@type": "EducationalOccupationalCredential",
      credentialCategory: "degree",
      name: "MDS — Prosthodontics & Implantology",
      recognizedBy: {
        "@type": "Organization",
        name: "Rajiv Gandhi University of Health Sciences, Karnataka",
      },
    },
    {
      "@type": "EducationalOccupationalCredential",
      credentialCategory: "degree",
      name: "BDS — Bachelor of Dental Surgery",
    },
  ],
  knowsAbout: [
    "Dental Implants",
    "Full Mouth Rehabilitation",
    "Crowns and Bridges",
    "Complete and Partial Dentures",
    "Implant-Supported Dentures",
    "All-on-4 Dental Implants",
    "Cosmetic Smile Makeover",
    "Porcelain Veneers",
    "Zirconia Crowns",
    "Teeth Whitening",
    "Bruxism Management",
    "Occlusal Rehabilitation",
  ],
  address: {
    "@type": "PostalAddress",
    streetAddress: "K M Arcade, opp. Swimming Pool & Bus Stop, next to Buddha Statue",
    addressLocality: "Mahalakshmi Layout",
    addressRegion: "Karnataka",
    postalCode: "560096",
    addressCountry: "IN",
  },
  areaServed: [
    "Mahalakshmi Layout",
    "Yeshwanthpur",
    "Vijayanagar",
    "Rajajinagar",
    "Basaveshwara Nagar",
    "Jalahalli",
    "Bengaluru",
  ],
};

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: site.url },
    { "@type": "ListItem", position: 2, name: "About Doctor", item: `${site.url}/about` },
  ],
};

const CREDENTIALS = [
  { label: "Qualification", value: "MDS — Prosthodontics & Implantology" },
  { label: "Undergraduate", value: "BDS — Bachelor of Dental Surgery" },
  { label: "Specialty", value: "Prosthodontics (tooth restoration & replacement)" },
  { label: "Experience", value: `${site.yearsExperience}+ years of specialist clinical practice` },
  { label: "Focus areas", value: "Implants, Full Mouth Rehab, Crowns, Dentures" },
  { label: "Also treats", value: "Smile Makeovers, Veneers, Whitening" },
  { label: "Patient type", value: "Adults, families, and geriatric patients" },
  { label: "Clinic", value: `${site.name}, ${site.area}, Bengaluru 560096` },
];

const EXPERTISE = [
  {
    title: "Dental Implants",
    desc: "Single-tooth implants, multiple implants, implant-supported bridges, All-on-4 full-arch restoration. CBCT scan-based treatment planning.",
    href: "/services/dental-implants",
  },
  {
    title: "Full Mouth Rehabilitation",
    desc: "Comprehensive reconstruction for severely worn, damaged, or missing teeth — combining implants, crowns, and bridges in a staged plan.",
    href: "/services/full-mouth-rehabilitation",
  },
  {
    title: "Crowns & Bridges",
    desc: "Precision zirconia, e.max, and ceramic crowns and bridges — planned and fitted by a specialist for natural aesthetics and bite harmony.",
    href: "/services/crowns-bridges",
  },
  {
    title: "Dentures",
    desc: "Complete and partial dentures, including implant-supported dentures for superior stability — custom-fitted for comfort and natural appearance.",
    href: "/services/dentures",
  },
  {
    title: "Cosmetic Smile Makeover",
    desc: "Porcelain veneers, teeth whitening, bonding, and gum contouring combined into a personalised smile design plan.",
    href: "/services/cosmetic-smile-makeover",
  },
  {
    title: "All-on-4 Implants",
    desc: "Full-arch fixed restoration using 4 strategically placed implants — a permanent alternative to complete dentures.",
    href: "/all-on-4-dental-implants-bangalore",
  },
];

const AREAS_SERVED = [
  "Mahalakshmi Layout",
  "Yeshwanthpur",
  "Vijayanagar",
  "Rajajinagar",
  "Basaveshwara Nagar",
  "Jalahalli",
  "Nagarbhavi",
  "Peenya",
  "Mathikere",
  "Chord Road",
  "Nandi Hills Layout",
  "Bengaluru North & West",
];

export default function AboutPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(doctorSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      {/* Hero */}
      <section className="bg-bg-soft pt-28 pb-12">
        <div className="mx-auto w-[min(1120px,calc(100%-2rem))]">
          <nav aria-label="Breadcrumb" className="mb-6 text-xs text-muted">
            <ol className="flex items-center gap-1.5">
              <li><Link href="/" className="hover:text-blue">Home</Link></li>
              <li aria-hidden>/</li>
              <li className="text-navy font-semibold">About Doctor</li>
            </ol>
          </nav>
          <div className="text-center">
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-blue">Meet Your Specialist</p>
            <h1 className="mt-3 text-4xl font-bold md:text-5xl">{site.doctor}</h1>
            <p className="mx-auto mt-3 max-w-2xl text-lg text-muted">
              MDS Prosthodontist &amp; Implantologist · {site.yearsExperience}+ years experience · Mahalakshmi Layout, Bengaluru
            </p>
          </div>
        </div>
      </section>

      {/* Bio + credentials */}
      <Section>
        <div className="grid items-start gap-12 md:grid-cols-2">
          <div className="overflow-hidden rounded-[28px] shadow-[var(--shadow)] md:sticky md:top-24">
            <Image
              src="/images/doctor-portrait-clean.jpg"
              alt="Dr. Akshatha V, MDS Prosthodontist and Implantologist at Akshatha Dental Clinic, Mahalakshmi Layout, Bengaluru"
              width={700}
              height={880}
              className="w-full object-cover"
              priority
            />
          </div>
          <div>
            <h2 className="text-3xl font-bold">A Specialist in Restoring Smiles</h2>
            <p className="mt-4 leading-relaxed text-muted">
              Dr. Akshatha V holds an MDS in Prosthodontics &amp; Implantology — the postgraduate specialist qualification in tooth restoration and replacement. After completing her BDS, she pursued three additional years of specialist training, qualifying as a Prosthodontist.
            </p>
            <p className="mt-4 leading-relaxed text-muted">
              With over {site.yearsExperience} years of clinical practice at Akshatha Dental Clinic, she treats patients who need more than routine dentistry: people with multiple missing teeth, severely worn-down dentitions, failing restorations, jaw bite problems, or those seeking a complete smile transformation.
            </p>
            <p className="mt-4 leading-relaxed text-muted">
              Her approach is methodical and patient-centred — every treatment plan is built around a thorough diagnosis, and patients are given clear explanations of all their options before any procedure begins. She believes in honest, transparent consultations without pressure.
            </p>

            {/* Trust signals */}
            <div className="mt-6 flex flex-wrap gap-3">
              {[
                { stat: `${site.yearsExperience}+`, label: "Years of specialist practice" },
                { stat: site.patientsServed, label: "Patients treated" },
                { stat: site.rating + "★", label: "Google rating" },
              ].map((item) => (
                <div key={item.stat} className="rounded-2xl border border-line bg-bg-soft px-5 py-3 text-center min-w-[100px]">
                  <p className="text-2xl font-extrabold text-navy">{item.stat}</p>
                  <p className="text-xs text-muted mt-0.5">{item.label}</p>
                </div>
              ))}
            </div>

            {/* Credentials table */}
            <div className="mt-8">
              <h3 className="text-lg font-bold text-navy mb-4">Qualifications &amp; Background</h3>
              <ul className="space-y-3">
                {CREDENTIALS.map((item) => (
                  <li key={item.label} className="flex gap-3 border-b border-line pb-3 text-sm">
                    <span className="w-28 flex-shrink-0 font-semibold text-navy">{item.label}</span>
                    <span className="text-muted">{item.value}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <Button href="/contact#book">Book a Consultation</Button>
              <Button href="/services" variant="secondary">View Treatments</Button>
            </div>
          </div>
        </div>
      </Section>

      {/* What is a prosthodontist */}
      <Section alt>
        <div className="mx-auto max-w-3xl">
          <h2 className="text-2xl font-bold text-navy">What is a Prosthodontist?</h2>
          <p className="mt-4 leading-relaxed text-muted">
            A prosthodontist is a dental specialist who completes a 3-year postgraduate MDS programme in Prosthodontics after their BDS degree. This specialist training — recognised by the Dental Council of India — focuses on the diagnosis, treatment planning, rehabilitation, and maintenance of patients with missing or damaged teeth and oral and maxillofacial tissues.
          </p>
          <p className="mt-4 leading-relaxed text-muted">
            In practical terms, prosthodontists manage complex cases that general dentists refer: dental implants, full mouth rehabilitation, advanced crowns and bridges, complete and partial dentures, and cosmetic smile design — often coordinating with oral surgeons, periodontists, and orthodontists where needed.
          </p>
          <p className="mt-4 leading-relaxed text-muted">
            In India, the title &quot;MDS Prosthodontist&quot; is a protected postgraduate qualification. When choosing a specialist for implants, full mouth rehabilitation, or complex restorations, verifying the MDS qualification ensures you are seeing a formally trained specialist, not simply a practitioner who performs these procedures.
          </p>

          <h2 className="mt-10 text-2xl font-bold text-navy">When Should You See a Prosthodontist?</h2>
          <ul className="mt-4 space-y-2 text-muted leading-relaxed">
            {[
              "You have one or more missing teeth and are considering implants, bridges, or dentures",
              "Your teeth are severely worn down from grinding (bruxism) or acid erosion",
              "You need multiple crowns or bridges and want a coordinated, specialist-planned approach",
              "You are considering All-on-4 or full-arch implant-supported restoration",
              "You have had failing or repeated dental work and need a comprehensive rehabilitation plan",
              "You want a smile makeover involving veneers, crowns, and cosmetic treatments",
              "You are a senior patient needing specialist denture or implant-supported denture care",
              "Your general dentist has referred you for complex restorative treatment",
            ].map((item) => (
              <li key={item} className="flex gap-2">
                <span className="mt-1 text-success flex-shrink-0">✓</span>
                {item}
              </li>
            ))}
          </ul>
        </div>
      </Section>

      {/* Clinical approach */}
      <Section>
        <div className="mx-auto max-w-3xl">
          <h2 className="text-2xl font-bold text-navy mb-4">Dr. Akshatha&apos;s Clinical Approach</h2>
          <div className="grid gap-5 sm:grid-cols-2">
            {[
              {
                title: "Diagnosis before treatment",
                body: "Every case begins with a thorough clinical examination, photographs, X-rays, and when needed, a 3D CBCT scan. Treatment is planned on evidence, not assumption.",
              },
              {
                title: "Clear explanations",
                body: "Patients receive a full explanation of their condition, all treatment options (including no treatment), expected outcomes, risks, and cost — before anything is committed to.",
              },
              {
                title: "Staged treatment planning",
                body: "Complex cases are broken into phases — managing cost, healing time, and patient comfort — rather than rushing to complete everything at once.",
              },
              {
                title: "Function and aesthetics together",
                body: "Every restoration is planned for bite harmony, durability, and natural appearance. Cosmetic results are only lasting when they are built on a sound functional foundation.",
              },
              {
                title: "Conservative where possible",
                body: "Preserving tooth structure is a core principle. The least invasive option that achieves the clinical goal is always considered first.",
              },
              {
                title: "Long-term relationships",
                body: "Many patients have been attending the clinic for years. Continuity of care and knowing a patient&apos;s full dental history leads to better decisions over time.",
              },
            ].map((item) => (
              <div key={item.title} className="rounded-2xl border border-line bg-white p-5 shadow-[var(--shadow-sm)]">
                <h3 className="font-bold text-navy mb-2">{item.title}</h3>
                <p className="text-sm text-muted leading-relaxed">{item.body}</p>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* Expertise / Treatments */}
      <Section alt>
        <div className="mx-auto max-w-3xl">
          <h2 className="text-2xl font-bold text-navy mb-6">Specialist Treatments at Akshatha Dental Clinic</h2>
          <div className="grid gap-4 sm:grid-cols-2">
            {EXPERTISE.map((t) => (
              <Link
                key={t.href}
                href={t.href}
                className="rounded-2xl border border-line bg-white p-5 shadow-[var(--shadow-sm)] hover:border-blue hover:shadow-[var(--shadow)] transition group"
              >
                <h3 className="font-bold text-navy group-hover:text-blue">{t.title}</h3>
                <p className="mt-1 text-sm text-muted">{t.desc}</p>
                <p className="mt-3 text-xs font-bold text-blue">Learn more →</p>
              </Link>
            ))}
          </div>
        </div>
      </Section>

      {/* Areas served */}
      <Section>
        <div className="mx-auto max-w-3xl">
          <h2 className="text-2xl font-bold text-navy mb-2">Areas Served</h2>
          <p className="text-muted mb-6">
            Akshatha Dental Clinic is located in Mahalakshmi Layout, Bengaluru — easily accessible from the following areas:
          </p>
          <div className="flex flex-wrap gap-2">
            {AREAS_SERVED.map((area) => (
              <span
                key={area}
                className="rounded-full border border-line bg-bg-soft px-4 py-1.5 text-sm font-medium text-navy"
              >
                {area}
              </span>
            ))}
          </div>
          <p className="mt-5 text-sm text-muted">
            The clinic is located near Mahalakshmi Metro Station (Green Line) and the Mahalakshmi Layout bus stop — making it accessible by public transport from most parts of Bengaluru North and West.
          </p>
          <p className="mt-3 text-sm text-muted font-medium">
            Address: {site.address}
          </p>
        </div>
      </Section>

      {/* FAQ — why choose a specialist */}
      <Section alt>
        <div className="mx-auto max-w-3xl">
          <h2 className="text-2xl font-bold text-navy mb-6">Frequently Asked Questions</h2>
          <div className="divide-y divide-line border border-line rounded-2xl overflow-hidden">
            {[
              {
                q: "What is the difference between an MDS Prosthodontist and a general dentist?",
                a: "An MDS Prosthodontist has completed a BDS degree plus 3 additional years of postgraduate specialist training (MDS) in Prosthodontics, recognised by the Dental Council of India. This specialist training focuses on complex tooth restoration and replacement — implants, full mouth rehabilitation, advanced crowns and bridges, and dentures. A general dentist provides routine dental care but typically refers complex restorative cases to a prosthodontist.",
              },
              {
                q: "How do I book a consultation with Dr. Akshatha?",
                a: `You can book through the online form at drakshatha.in/contact, call us at ${site.phoneDisplay}, or message on WhatsApp. The clinic is open Monday–Saturday from 10 AM and Sunday from 12 PM. Same-day appointments are available depending on availability.`,
              },
              {
                q: "Does Dr. Akshatha treat children?",
                a: "Dr. Akshatha's specialist training is in adult and geriatric prosthodontics — the restoration and replacement of teeth in adults. For paediatric dental care (children), you would typically see a general dentist or paediatric dental specialist. For adults aged 18 and above, all prosthodontic services are available.",
              },
              {
                q: "Does the clinic provide a treatment plan and cost breakdown before starting?",
                a: "Yes. After your clinical examination and any imaging needed, Dr. Akshatha provides a detailed treatment plan specifying what procedures are recommended, the sequence of treatment, the materials to be used, and the cost breakdown for each stage. No treatment is started without your informed consent and a clear understanding of costs.",
              },
              {
                q: "Is there parking near the clinic?",
                a: "The clinic is located at K M Arcade, Mahalakshmi Layout — there is street parking available in the area. The clinic is also accessible from Mahalakshmi Metro Station on the Green Line.",
              },
            ].map((faq) => (
              <details key={faq.q} className="group bg-white">
                <summary className="flex cursor-pointer items-center justify-between gap-4 p-5 hover:bg-bg-soft transition-colors list-none">
                  <span className="font-semibold text-navy text-sm leading-snug">{faq.q}</span>
                  <span className="flex-shrink-0 text-muted group-open:rotate-180 transition-transform text-lg">↓</span>
                </summary>
                <div className="px-5 pb-5 text-sm text-muted leading-relaxed">{faq.a}</div>
              </details>
            ))}
          </div>
        </div>
      </Section>

      <CtaBand />
    </>
  );
}
