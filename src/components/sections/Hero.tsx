import Image from "next/image";
import { site } from "@/lib/site";
import { Button } from "@/components/ui/Button";
import type { SiteStats } from "@/lib/site-settings";

type HeroProps = Partial<SiteStats>;

export function Hero({
  reviewCount = site.reviewCount,
  rating = site.rating,
  yearsExperience = site.yearsExperience,
  patientsServed = site.patientsServed,
}: HeroProps) {
  return (
    <section className="relative overflow-hidden bg-[linear-gradient(180deg,#eef4fa_0%,#f9fbfe_55%,#ffffff_100%)] pt-28 pb-16 md:pt-32 md:pb-24">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(99,153,194,0.18),transparent_50%)]" />
      <div className="relative mx-auto grid w-[min(1120px,calc(100%-2rem))] items-stretch gap-10 lg:grid-cols-[1.05fr_0.95fr]">

        {/* ── Left: copy ── */}
        <div className="animate-fade-up flex flex-col justify-center">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-blue/10 px-4 py-1.5">
            <span className="h-2 w-2 rounded-full bg-green-500 animate-pulse" />
            <span className="text-xs font-bold text-blue">Open till 9:30 PM · Sundays too</span>
          </div>
          <h1 className="max-w-xl text-4xl font-bold leading-[1.1] text-navy md:text-5xl lg:text-[3.25rem]">
            Dental Clinic in Mahalakshmi Layout, Bengaluru
          </h1>
          <p className="mt-5 max-w-lg text-lg leading-relaxed text-muted">
            Dental implants, full mouth rehabilitation, crowns, dentures & cosmetic smile
            makeovers — specialist prosthodontic care by Dr. Akshatha V (MDS).
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <Button href="/contact#book">Book Appointment</Button>
            <Button href="/services" variant="secondary">View Treatments</Button>
          </div>

          <div className="mt-10 flex flex-wrap gap-3">
            {[
              `${yearsExperience}+ Years Experience`,
              `${patientsServed} Happy Patients`,
              "5 min from Metro",
            ].map((item) => (
              <div
                key={item}
                className="rounded-2xl border border-line bg-white px-4 py-3 text-sm font-semibold text-navy shadow-[var(--shadow-sm)]"
              >
                <span className="mr-2 text-success">✔</span>
                {item}
              </div>
            ))}
          </div>

          {/* Doctor card */}
          <div className="mt-8">
            <div className="flex items-center gap-4 rounded-2xl border border-line bg-white/80 p-3 pr-5 shadow-[var(--shadow-sm)] backdrop-blur">
              <Image
                src="/images/doctor-portrait-clean.jpg"
                alt="Dr. Akshatha V — MDS Prosthodontist and Implantologist in Bengaluru"
                width={72}
                height={72}
                className="h-[72px] w-[72px] rounded-xl object-cover flex-shrink-0"
              />
              <div>
                <p className="font-bold text-navy">{site.doctor}</p>
                <p className="text-sm text-muted">{site.credentials}</p>
                <p className="mt-1 text-xs font-semibold text-blue">
                  {rating}★ · {reviewCount}+ Google reviews
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* ── Right: image — no opacity animation so LCP is not delayed ── */}
        <div className="h-full">
          <div className="relative h-full overflow-hidden rounded-[28px] shadow-[var(--shadow)] min-h-[260px] md:min-h-[380px] lg:min-h-[520px]">
            <Image
              src="/images/family-smile-consultation.jpg"
              alt="Patient smile restoration consultation"
              fill
              priority
              className="object-cover object-center"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-navy/70 to-transparent p-6 text-white">
              <p className="text-sm font-semibold uppercase tracking-wide text-white/80">
                Smile confidence restored
              </p>
              <p className="mt-1 text-lg font-bold">Specialist prosthodontic care</p>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
