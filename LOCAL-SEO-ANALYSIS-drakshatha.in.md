# Local SEO Analysis — drakshatha.in
**Akshatha Dental Clinic, Mahalakshmi Layout, Bengaluru**
*Audit date: 2026-11-28 | Focus: Google Maps Pack ranking & GBP optimisation*

---

## Local SEO Score: 63/100

| Dimension | Weight | Score | Status |
|-----------|--------|-------|--------|
| GBP Signals | 25% | 62/100 | ⚠️ Partial |
| Reviews & Reputation | 20% | 60/100 | ⚠️ Partial |
| Local On-Page SEO | 20% | 75/100 | ✅ Good |
| NAP Consistency & Citations | 15% | 48/100 | ❌ Needs work |
| Local Schema Markup | 10% | 72/100 | ✅ Good |
| Local Link & Authority | 10% | 40/100 | ❌ Low |

---

## Business Profile

- **Type:** Brick-and-mortar
- **Industry:** Healthcare → Dental (Dentist subtype)
- **Address:** K M Arcade, opp. Swimming Pool & Bus Stop, next to Buddha Statue, Mahalakshmi Layout, Bengaluru, Karnataka 560096
- **Phone:** +91 63643 49943
- **Hours:** 11 AM – 9:30 PM, daily
- **GBP:** 4.8 ⭐ · 87 reviews
- **Competitor (Devita Dental, Rajajinagar):** 4.9 ⭐ · 100 reviews

---

## 1. GBP Signals — 62/100

| Check | Status | Notes |
|-------|--------|-------|
| Rating | ✅ | 4.8 (above 4.5 threshold) |
| Review count | ✅ | 87 (above 10 threshold) |
| Hours visible | ⚠️ | GBP showed "Opens 12 PM" at time of search vs website 11 AM — verify GBP hours |
| Photos | ✅ | Photos visible in GBP carousel |
| Instagram linked | ✅ | Instagram profile appears on GBP |
| GBP posts | ❓ | Unknown — need to verify inside GBP dashboard |
| Q&A content | ❓ | Unknown — seed with common patient questions |
| Google Verified badge | ❓ | Verify eligibility (replaced Guaranteed/Screened Oct 2025) |
| GBP website link | ✅ | Links to drakshatha.in |

**Critical gap:** GBP hours discrepancy — GBP showed "Opens 12 PM" but website states 11 AM. If GBP hours are wrong, patients see the clinic as closed when it isn't, and Google's "open at search time" ranking boost is lost.

---

## 2. Reviews & Reputation — 60/100

| Check | Status | Notes |
|-------|--------|-------|
| Total reviews | ✅ | 87 (above 10 threshold) |
| Star rating | ✅ | 4.8 (above 4.5 threshold) |
| Review velocity | ⚠️ | 18-day rule: rankings drop if no new reviews for 3 weeks |
| Competitor gap | ⚠️ | Devita: 100 reviews, 4.9 — 13 reviews behind |
| Owner responses | ❓ | Cannot verify without GBP dashboard access |
| Multi-platform reviews | ⚠️ | Practo/JustDial listings present but not confirmed active |
| Review gating | ✅ | No pre-screening detected on site |

**Key action:** Ask every satisfied patient to leave a Google review. 13 reviews closes the Devita gap. Post the review link (https://g.page/r/CcptNvhnF_qkEBE/review) on the receipt/invoice WhatsApp message.

---

## 3. Local On-Page SEO — 75/100

| Check | Status | Notes |
|-------|--------|-------|
| City in homepage title | ✅ | "Prosthodontist in Bengaluru" |
| H1 with local intent | ✅ | Homepage hero has location context |
| NAP in page HTML (footer) | ✅ | Address, phone visible in footer |
| Dedicated service pages | ✅ | 5 service pages (implants, crowns, dentures, rehab, smile makeover) |
| Service page H1s with Bengaluru | ✅ | Fixed in this audit (all 5 now include location) |
| Maps embed on contact page | ✅ | Google Maps iframe present |
| Maps embed on homepage | ❌ | No embed — adds geographic reinforcement signal |
| Click-to-call (tel: link) | ✅ | Present in header and footer |
| Internal linking (hub-and-spoke) | ✅ | All service pages linked from footer/header |
| Above-fold CTA | ✅ | "Book Appointment" button in header |

**Fixed in this audit:** `dental-implants` and `cosmetic-smile-makeover` H1s now include "in Bengaluru" location signal.

**Remaining gap:** Add Google Maps embed to homepage (not just contact page).

---

## 4. NAP Consistency & Citations — 48/100

### NAP on-site vs schema

| Source | Name | Address | Phone |
|--------|------|---------|-------|
| Website footer | Akshatha Dental Clinic | K M Arcade, Mahalakshmi Layout, 560096 | +91 63643 49943 |
| JSON-LD schema | Akshatha Dental Clinic | K M Arcade, Mahalakshmi Layout, 560096 | +916364349943 |
| GBP (live) | Akshatha Dental Clinic | K M Arcade, Mahalakshmi Layout, 560096 | 063643 49943 |

✅ On-site NAP is consistent across page, schema, and GBP.

### Citation directory status

| Directory | Status | Notes |
|-----------|--------|-------|
| Google Business Profile | ✅ | Verified, 87 reviews |
| Practo | ⚠️ | Listed but URL returns 404 — may be inactive or slug changed |
| JustDial | ⚠️ | Visible in Google search results but listing URL not confirmed |
| Bing Places | ❓ | Not verified — critical (powers ChatGPT, Copilot, Alexa) |
| Apple Maps | ❓ | Not verified |
| MediBuddy | ❓ | Not verified |
| Eka Care | ⚠️ | Appeared in Google results but listing not confirmed |
| Data aggregators | ❌ | No submission to Data Axle / Foursquare |

### sameAs in schema

Currently only GBP URL in `sameAs`. Practo and JustDial fields in `site.ts` are empty strings → filtered out.

**Action needed:** Add verified Practo and JustDial URLs to `src/lib/site.ts` fields `practo:` and `justdial:` — they will automatically appear in schema `sameAs`.

---

## 5. Local Schema Markup — 72/100

| Property | Status | Notes |
|----------|--------|-------|
| Schema type | ✅ | `Dentist` + `MedicalBusiness` (correct subtype, not generic LocalBusiness) |
| `name` | ✅ | Present |
| `address` (PostalAddress) | ✅ | Full address with postalCode |
| `telephone` | ✅ | +916364349943 |
| `geo` | ✅ | lat 13.00261, long 77.55663 (5 decimal places) |
| `openingHoursSpecification` | ✅ | Full 7-day spec |
| `priceRange` | ✅ | "₹₹" |
| `email` | ✅ | care@akshathadental.com |
| `aggregateRating` | ✅ | **Fixed** — now pulls dynamically from site.ts (was hardcoded 4.9/50) |
| `areaServed` | ✅ | 5 neighborhoods + Bengaluru city |
| `sameAs` | ⚠️ | Only GBP — Practo, JustDial empty |
| `Physician` employee schema | ✅ | Dr. Akshatha V with medicalSpecialty |
| `availableService` | ✅ | 5 MedicalProcedure entries |
| `FAQPage` | ℹ️ | Present — Google retired FAQ rich results May 2026, no SERP benefit but no harm |

**Fixed in this audit:** `aggregateRating` in `layout.tsx` now uses `site.rating` / `site.reviewCount` dynamically.

---

## 6. Local Link & Authority Signals — 40/100

| Signal | Status |
|--------|--------|
| Chamber of Commerce | ❌ Not visible |
| Press / local media mentions | ❌ None detected |
| Community involvement | ❌ None detected |
| "Best of Bengaluru" lists | ❌ None detected |
| Specialist directory (IDA/MCI) | ❓ Not verified |

This is the weakest dimension and the hardest to fix with code alone — it requires outreach.

---

## Top 10 Priority Actions

### 🔴 Critical — Fix immediately

**1. Verify & fix GBP hours**
GBP showed "Opens 12 PM" at time of audit. Website says 11 AM. If GBP hours are wrong:
- Login to GBP → Info → Hours → set 11:00 AM – 9:30 PM for all 7 days
- This directly affects "open at search time" ranking factor (Whitespark factor #5)

**2. Activate Bing Places listing**
Bing Places powers ChatGPT, Copilot, and Alexa local results. If you're not listed, you're invisible to AI-generated recommendations. Claim at: https://www.bingplaces.com — import directly from GBP.

**3. Fix Practo listing URL**
The Practo URL in Google results (nandini-layout slug) returns 404. Either:
- Login to Practo and update the listing if it exists
- Or create a new listing at practo.com/for-doctors
Once active, add the URL to `src/lib/site.ts` → `practo:` field (auto-adds to schema `sameAs`)

### 🟠 High — Fix within 1 week

**4. Add Google Maps embed to homepage**
Contact page has the embed; homepage doesn't. Add a compact map section to the homepage — reinforces geographic signal for Maps Pack ranking. The embed URL is already in `site.ts.mapsUrl`.

**5. Set up weekly GBP review requests**
Currently 13 reviews behind Devita (87 vs 100). Send the review link (https://g.page/r/CcptNvhnF_qkEBE/review) to every patient via WhatsApp after their appointment. 2–3 reviews/week closes the gap in 5 weeks.

**6. Seed GBP Q&A section**
Login to GBP → Q&A → ask and answer 5 common patient questions yourself:
- "Do you treat dental implants?"
- "Is Dr. Akshatha a specialist?"
- "What are your hours?"
- "Do you accept walk-ins?"
- "Where is the clinic near Mahalakshmi Metro?"
Owned Q&As appear in Maps Pack and control the narrative.

**7. Add JustDial URL to site.ts**
Find the confirmed JustDial listing URL and add it to `src/lib/site.ts` → `justdial:` field. This auto-adds to schema `sameAs` and citation signal.

### 🟡 Medium — Within 1 month

**8. Add weekly GBP posts**
GBP posts have no direct ranking impact but trigger "Post Justifications" (your post text appears in Maps Pack snippet). Post weekly: patient education tips, treatment facts, before/after cases (without patient photos). 150–300 words, link to a service page.

**9. Claim Apple Maps listing**
Apple Maps powers Siri, Spotlight, and Apple CarPlay navigation. Claim at: register.apple.com/placesonmaps. Business hours, photos, and categories transfer from GBP data.

**10. Build one local citation per month**
Target Indian dental directories: IDA (Indian Dental Association) directory, Lybrate, Healthgrades India, Sulekha Doctors. Each adds a citation signal and backlink. Priority: Lybrate and Sulekha (high DA, appear in Maps Pack justifications).

---

## Limitations

This audit could NOT assess:
- **Geo-grid ranking position** — actual Maps Pack rank at different distances from the clinic (requires a geo-grid tool like Local Falcon or BrightLocal)
- **GBP Insights data** — views, searches, clicks to call, direction requests (requires GBP dashboard access)
- **Domain Authority / backlink profile** — requires Moz/Ahrefs
- **Review velocity history** — whether review cadence is above or below the 18-day rule
- **GBP post history** — whether posts are active

---

## What Was Fixed in This Audit

| Fix | File | Impact |
|-----|------|--------|
| `aggregateRating` now dynamic | `src/app/layout.tsx` | Schema serves correct 4.8/87 to Google |
| Dental implants H1 → "in Bengaluru" | `src/lib/site.ts` | Local signal in top service page H1 |
| Smile makeover H1 → "in Bengaluru" | `src/lib/site.ts` | Local signal in cosmetic service H1 |
| New blog: prosthodontist vs clinic for implants | `src/lib/blog.ts` | Targets competitor content gap |
| reviewCount 50→87, rating 4.9→4.8 | `src/lib/site.ts` | Accurate site metadata |
