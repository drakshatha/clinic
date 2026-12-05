export const site = {
  name: "Akshatha Dental Clinic",
  shortName: "Akshatha Dental",
  doctor: "Dr. Akshatha V",
  credentials: "MDS Prosthodontist & Implantologist",
  tagline: "Prosthodontist in Mahalakshmi Layout, Bengaluru",
  phone: "+916364349943",
  phoneDisplay: "+91 63643 49943",
  whatsapp: "916364349943",
  email: "care@akshathadental.com",
  city: "Bengaluru",
  area: "Mahalakshmi Layout",
  address: "K M Arcade, opp. Swimming Pool & Bus Stop, next to Buddha Statue, Mahalakshmi Layout, Bengaluru 560096",
  hours: "Mon–Wed & Fri: 11 AM–9:30 PM · Tue: 10 AM–9:30 PM · Thu: 11 AM–1:30 PM & 4:30–9:30 PM · Sat: 10:30 AM–9:30 PM · Sun: 12 PM–7:30 PM",
  hoursShort: "Mon–Sat 10 AM – 9:30 PM · Sun 12 PM–7:30 PM",
  openHour: 10,
  closeHour: 21,
  yearsExperience: 11,
  patientsServed: "1000+",
  rating: "4.8",
  reviewCount: 87,
  url: "https://drakshatha.in",
  // Direct write-review link (confirmed from Google Business Profile)
  googleReviewUrl: "https://g.page/r/CcptNvhnF_qkEBE/review",
  mapsEmbed:
    "https://maps.google.com/maps?q=Akshatha+Dental+Clinic+KM+Arcade+Mahalakshmi+Layout+Bengaluru&z=15&output=embed",
  // Shareable Google Maps link (non-embed) — used in schema sameAs / hasMap
  mapsUrl: "https://maps.google.com/maps?q=Akshatha+Dental+Clinic+KM+Arcade+Mahalakshmi+Layout+Bengaluru",
  // Social & directory profile URLs — fill these in once verified, leave "" to omit from schema
  instagram: "",   // e.g. "https://www.instagram.com/akshathadental"
  facebook: "",    // e.g. "https://www.facebook.com/akshathadental"
  practo: "",      // e.g. "https://www.practo.com/bengaluru/doctor/dr-akshatha-v"
  justdial: "",    // e.g. "https://www.justdial.com/Bangalore/Akshatha-Dental-Clinic-..."
  gbpPage: "https://g.page/r/CcptNvhnF_qkEBE", // GBP page (not the review form)
} as const;

export type Service = {
  slug: string;
  title: string;
  shortTitle: string;
  summary: string;
  description: string;
  benefits: string[];
  steps: { title: string; body: string }[];
  faqs: { q: string; a: string }[];
  startingFrom: string;
  image: string;
  keywords: string[];
};

export const services: Service[] = [
  {
    slug: "full-mouth-rehabilitation",
    title: "Full Mouth Rehabilitation in Bengaluru",
    shortTitle: "Full Mouth Rehab",
    summary:
      "Complete rebuilding of severely worn, damaged, or missing teeth — restoring bite, function, and smile aesthetics through a coordinated specialist plan.",
    description:
      "Full mouth rehabilitation (also called full mouth reconstruction) is a comprehensive prosthodontic treatment plan that rebuilds every tooth in the mouth. It is recommended when multiple teeth are severely worn down (tooth wear from grinding/bruxism), decayed, damaged, or missing. Dr. Akshatha V, MDS Prosthodontist at Akshatha Dental Clinic, Mahalakshmi Layout, designs personalised full mouth rehabilitation plans combining implants, crowns, bridges, inlays, and dentures — restoring chewing function, speech, bite comfort, and smile aesthetics.",
    benefits: [
      "Restores chewing function and normal bite",
      "Rebuilds facial support lost through tooth wear or tooth loss",
      "Addresses pain from jaw muscle fatigue and bite collapse",
      "Improves speech clarity affected by missing or worn teeth",
      "Coordinated treatment across all teeth — not piecemeal fixes",
      "Phased plan aligned to your budget and timeline",
    ],
    steps: [
      { title: "Comprehensive examination", body: "Digital bite analysis, X-rays, and study models assess all teeth, gums, jaw joints (TMJ), and facial proportions." },
      { title: "Diagnosis & treatment plan", body: "A detailed, staged treatment plan is designed — specifying which teeth need implants, crowns, bridges, or other restorations, in what sequence, and at what cost." },
      { title: "Provisional restorations", body: "Temporary crowns or veneers are placed to test the new bite and aesthetics before any permanent work is committed to." },
      { title: "Phased restoration", body: "Permanent restorations are placed in planned stages — implants first, then crowns and bridges, then fine details. Healing time between stages is built into the plan." },
      { title: "Final bite refinement", body: "Bite is verified, adjusted, and confirmed comfortable. A night guard is provided if grinding was a contributing factor." },
    ],
    faqs: [
      {
        q: "What is full mouth rehabilitation in dentistry?",
        a: "Full mouth rehabilitation (or full mouth reconstruction) is a comprehensive treatment plan that rebuilds all or most of the teeth in both jaws. It is used when teeth are severely worn down, extensively decayed, or missing across multiple areas — requiring a coordinated approach rather than individual tooth fixes. Treatment typically combines implants, crowns, bridges, and sometimes dentures, planned and delivered by a prosthodontist.",
      },
      {
        q: "Who needs full mouth rehabilitation?",
        a: "Full mouth rehabilitation is recommended for patients with: (1) severe tooth wear due to bruxism (grinding) or acid erosion; (2) multiple missing teeth affecting bite and function; (3) teeth broken down by decay that have been patched repeatedly; (4) jaw pain or bite collapse from years of tooth loss; or (5) patients who want to restore a functional, comfortable, and aesthetic smile after significant dental neglect or trauma.",
      },
      {
        q: "How much does full mouth rehabilitation cost in Bengaluru?",
        a: "Full mouth rehabilitation cost in Bengaluru varies considerably based on the number of teeth involved and the treatments required. At Akshatha Dental Clinic, indicative costs start from ₹50,000 for simpler cases and can range to several lakhs for complex cases involving multiple implants and crowns. A detailed cost breakdown is provided at your consultation after a clinical examination.",
      },
      {
        q: "How long does full mouth rehabilitation take?",
        a: "Most full mouth rehabilitation plans are completed over 3–12 months. Simple cases (crowns only, no implants) can be done faster. Cases involving implants require a healing period of 3–6 months between implant placement and crown fitting. Treatment is phased to manage cost, healing, and lifestyle disruption.",
      },
      {
        q: "Is full mouth rehabilitation painful?",
        a: "All procedures are performed under local anaesthesia. Mild soreness after surgical steps (extractions, implant placement) is managed with prescribed pain relief and usually settles within a few days. Most patients find the experience more manageable than expected once a clear plan is in place.",
      },
      {
        q: "What is the difference between full mouth rehabilitation and a smile makeover?",
        a: "A smile makeover focuses primarily on aesthetics — changing the appearance of teeth that are structurally sound. Full mouth rehabilitation addresses both function and aesthetics — it is used when the bite, tooth structure, or missing teeth need to be rebuilt from a clinical standpoint. Many full mouth rehabilitation cases include cosmetic improvements, but the driver is functional need.",
      },
    ],
    startingFrom: "₹50,000+",
    image: "/images/doctor-procedure-care.jpg",
    keywords: [
      "full mouth rehabilitation Bengaluru",
      "full mouth reconstruction Bengaluru",
      "full mouth rehabilitation specialist Bengaluru",
      "complete mouth restoration Bengaluru",
      "full mouth rehab cost Bengaluru",
      "full mouth dental treatment Bengaluru",
      "prosthodontist full mouth Bengaluru",
      "tooth wear treatment Bengaluru",
      "bruxism treatment Bengaluru",
      "bite reconstruction Bengaluru",
      "full mouth rehab Mahalakshmi Layout",
      "full mouth rehabilitation Yeshwantpur",
      "full mouth rehab Nandini Layout",
    ],
  },
  {
    slug: "dental-implants",
    title: "Dental Implants in Bengaluru",
    shortTitle: "Implants",
    summary:
      "Permanent titanium tooth replacements that look, feel, and function like natural teeth — preserving jawbone and long-term oral health. Performed by MDS Prosthodontist Dr. Akshatha V in Mahalakshmi Layout.",
    description:
      "A dental implant is a small titanium post that replaces the root of a missing tooth. Once placed in the jawbone and allowed to fuse (osseointegrate), it supports a custom-made crown that looks and functions like a natural tooth.\n\nAt Akshatha Dental Clinic, Mahalakshmi Layout, Bengaluru, Dr. Akshatha V — an MDS Prosthodontist and Implantologist — plans and places implants for a wide range of cases: single missing teeth, multiple missing teeth, implant-supported bridges, and full-arch restorations (All-on-4 / All-on-6).\n\nUnlike a dental bridge, an implant does not require cutting adjacent healthy teeth. Unlike a denture, it is fixed, stable, and stimulates the jawbone — preventing the bone loss that follows tooth extraction. With proper care and regular dental check-ups, implants can last 20+ years.",
    benefits: [
      "Permanent solution lasting 20+ years with proper care",
      "Preserves jawbone — prevents bone loss after tooth extraction",
      "No damage to adjacent healthy teeth (unlike bridges)",
      "Looks, feels, and functions like a natural tooth",
      "Stable bite — no movement or slipping",
      "Maintains facial structure and prevents the sunken look of tooth loss",
      "Easier to clean than a bridge — brush and floss normally",
      "Single-tooth, multiple teeth, or full-arch (All-on-4) options available",
    ],
    steps: [
      { title: "Consultation & CBCT scan", body: "A 3D CBCT scan assesses bone volume, density, and sinus position. Bone health, medical history, and bite are evaluated to confirm suitability and plan implant position precisely." },
      { title: "Treatment planning", body: "Dr. Akshatha designs the implant position, crown shape, and shade digitally — ensuring the final tooth blends with your existing teeth and matches your bite." },
      { title: "Implant placement", body: "The titanium implant is placed in the jaw under local anaesthesia. A temporary crown may be fitted on the same day for front-tooth cases in eligible patients." },
      { title: "Healing phase (osseointegration)", body: "The implant fuses with the jawbone over 3–6 months. This biological bonding process is what makes implants stable and long-lasting." },
      { title: "Abutment & final crown", body: "Once osseointegration is confirmed, an abutment is placed and your custom crown (zirconia or ceramic) is fitted — precision-matched to your natural teeth." },
    ],
    faqs: [
      {
        q: "What is a dental implant and how does it work?",
        a: "A dental implant is a small titanium post surgically placed into the jawbone to replace a missing tooth root. Over 3–6 months, the bone grows around and fuses with the implant (osseointegration), creating a stable foundation. A custom ceramic crown is then attached to the implant, providing a tooth that looks, feels, and functions like a natural one.",
      },
      {
        q: "How much do dental implants cost in Bengaluru?",
        a: "Dental implant cost in Bengaluru at Akshatha Dental Clinic starts from approximately ₹25,000 for a single-tooth implant (implant post + crown). The final cost depends on the number of implants, crown material (zirconia or ceramic), whether bone grafting is needed, and implant system used. A detailed cost breakdown is provided at your consultation after a clinical examination and scan.",
      },
      {
        q: "Am I a candidate for dental implants?",
        a: "Most adults with one or more missing teeth and reasonably healthy gums are candidates for dental implants. Adequate jawbone volume is required — if bone has been lost, a bone graft may be possible to restore volume before implant placement. Medical conditions such as uncontrolled diabetes or active gum disease need to be managed first. A CBCT scan and consultation will confirm your suitability.",
      },
      {
        q: "How long does the dental implant process take?",
        a: "From first consultation to final crown, the typical timeline is 4–8 months — including the osseointegration (healing) phase of 3–6 months. For simple single-tooth cases, the active treatment (placement + crown) is completed in 2–3 appointments. More complex cases involving bone grafting or multiple implants take longer. Same-day temporary teeth are available for front-tooth cases in eligible patients.",
      },
      {
        q: "Is dental implant surgery painful?",
        a: "The implant procedure is performed under local anaesthesia — you should not feel pain during surgery. Mild soreness, swelling, and discomfort for 3–5 days after placement is normal and managed with prescribed pain relief. Most patients describe the experience as more comfortable than a tooth extraction. Severe pain beyond the first week is uncommon and should be reported to your dentist.",
      },
      {
        q: "How long do dental implants last?",
        a: "Dental implant posts (titanium) can last 20–30 years or more with good oral hygiene and regular check-ups. The crown on top typically lasts 10–15 years before replacement may be needed due to normal wear. Smoking, uncontrolled diabetes, and poor oral hygiene are the main factors that shorten implant lifespan.",
      },
      {
        q: "Dental implant vs bridge — which is better for a missing tooth?",
        a: "An implant is generally the preferred option for a single missing tooth because it does not require cutting the adjacent teeth (as a bridge does), it preserves jawbone, and it lasts longer. A bridge is a valid alternative when there is insufficient bone for an implant or when the adjacent teeth already need crowns. Dr. Akshatha will explain both options at your consultation so you can make an informed decision.",
      },
      {
        q: "What is the difference between single-tooth implants and All-on-4?",
        a: "A single-tooth implant replaces one missing tooth with one titanium post and one crown. All-on-4 is a full-arch solution where 4 strategically angled implants support a fixed bridge of 10–12 teeth — replacing a full jaw of missing or failing teeth in one procedure. All-on-4 is recommended when most or all teeth in an arch are missing or beyond saving.",
      },
    ],
    startingFrom: "₹25,000",
    image: "/images/doctor-patient-consultation.jpg",
    keywords: [
      "dental implants Bengaluru",
      "dental implants cost Bengaluru",
      "dental implants Mahalakshmi Layout",
      "implant dentist Bengaluru",
      "single tooth implant Bengaluru",
      "titanium implant Bengaluru",
      "tooth replacement Bengaluru",
      "implantologist Bengaluru",
      "dental implant specialist Bengaluru",
      "zirconia implant crown Bengaluru",
      "osseointegration implant Bengaluru",
      "CBCT implant planning Bengaluru",
      "dental implants Yeshwantpur",
      "dental implants Peenya",
      "implant dentist near Kurubarahalli",
    ],
  },
  {
    slug: "crowns-bridges",
    title: "Dental Crowns & Bridges in Bengaluru",
    shortTitle: "Crowns & Bridges",
    summary:
      "Precision-crafted zirconia and ceramic crowns and bridges by a specialist prosthodontist — restoring damaged or missing teeth with a natural fit and appearance.",
    description:
      "A dental crown caps a damaged, cracked, or root-canal treated tooth to restore its shape, strength, and appearance. A dental bridge spans one or more missing teeth by anchoring to adjacent teeth or implants. At Akshatha Dental Clinic, Mahalakshmi Layout, Dr. Akshatha V designs every crown and bridge to match your natural shade and bite — using zirconia, e.max, and metal-ceramic materials.",
    benefits: [
      "Protects weakened or root-canal treated teeth from fracture",
      "Zirconia crowns: strong, metal-free, and naturally translucent",
      "Bridges restore missing teeth without surgery",
      "Exact shade-matching for a seamless, natural smile",
      "Bite-balanced design for long-term comfort",
      "Durable with proper care — 10–15 years or more",
    ],
    steps: [
      { title: "Examination & X-ray", body: "Assess the tooth or gap. Identify any decay, nerve involvement, or bone changes that affect treatment planning." },
      { title: "Tooth preparation", body: "The tooth is gently shaped to create space for the crown or bridge. A temporary restoration is fitted while the lab works." },
      { title: "Impression & shade matching", body: "Digital or conventional impressions are taken. Shade is matched precisely to your adjacent natural teeth." },
      { title: "Lab fabrication", body: "A specialist dental laboratory crafts your custom crown or bridge from zirconia, e.max ceramic, or metal-ceramic." },
      { title: "Fitting & cementation", body: "The final restoration is tried in for fit and aesthetics, then permanently cemented. Bite is refined for comfort." },
    ],
    faqs: [
      {
        q: "How much does a dental crown cost in Bengaluru?",
        a: "Dental crown cost in Bengaluru starts from ₹8,000 for metal-ceramic (PFM) and ₹12,000–₹18,000+ for full zirconia crowns at Akshatha Dental Clinic. The exact cost depends on the material and number of teeth involved.",
      },
      {
        q: "How long do dental crowns last?",
        a: "With good oral hygiene and regular check-ups, quality crowns typically last 10–15 years or longer. Zirconia crowns are especially durable. Grinding teeth (bruxism) can shorten crown life — a night guard helps.",
      },
      {
        q: "Crown vs bridge — which is right for me?",
        a: "A crown restores a damaged tooth that is still present. A bridge replaces a missing tooth by using adjacent teeth as anchors. If you have a missing tooth and healthy adjacent teeth, a bridge is an option; if you prefer not to modify adjacent teeth, a dental implant is often recommended instead.",
      },
      {
        q: "Crown vs veneer — what is the difference?",
        a: "Crowns cover the entire tooth surface and are used when a tooth is structurally damaged, cracked, or has had a root canal. Veneers are thin porcelain shells placed on the front surface only — they are a cosmetic option for discolouration or shape, not structural damage.",
      },
      {
        q: "Is a zirconia crown better than porcelain-fused-to-metal?",
        a: "Zirconia crowns are metal-free, stronger, and look more natural — the material is translucent like real enamel. PFM crowns are a cost-effective option but can show a dark metal line at the gum over time. For front teeth especially, zirconia is the preferred choice.",
      },
      {
        q: "How many visits does a crown take?",
        a: "Usually 2–3 visits over 1–2 weeks: preparation and temporary crown, then fitting and cementation of the final crown. Same-day CAD/CAM crowns exist but are not available at every clinic.",
      },
    ],
    startingFrom: "₹8,000",
    image: "/images/doctor-procedure-care-ppe.jpg",
    keywords: [
      "dental crowns Bengaluru",
      "dental bridge Bengaluru",
      "crowns and bridges Bengaluru",
      "zirconia crown Bengaluru",
      "zirconia crown Mahalakshmi Layout",
      "porcelain crown Bengaluru",
      "crown replacement Bengaluru",
      "dental crown cost Bengaluru",
      "dental bridge cost Bengaluru",
      "prosthodontist crowns Bengaluru",
      "ceramic crown Bengaluru",
      "tooth cap Bengaluru",
    ],
  },
  {
    slug: "dentures",
    title: "Dentures in Bengaluru — Complete & Partial",
    shortTitle: "Dentures",
    summary:
      "Custom-fitted complete and partial dentures for natural appearance, speech, and comfortable eating — including implant-supported options for superior stability.",
    description:
      "Dentures replace missing teeth with a removable prosthesis custom-made to fit your mouth. At Akshatha Dental Clinic, Mahalakshmi Layout, Dr. Akshatha V fabricates complete dentures (all teeth missing) and partial dentures (some teeth remaining), matched precisely to your facial proportions and bite. Implant-supported dentures are also available for patients who want a more stable, non-removable solution without the cost of individual implants per tooth.",
    benefits: [
      "Restores chewing ability and eating confidence",
      "Supports facial structure and prevents the sunken appearance of tooth loss",
      "Improves speech affected by missing teeth",
      "Complete, partial, and implant-supported options available",
      "Custom shade and shape matched to your natural appearance",
      "Adjustable: follow-up appointments for fit refinements included",
    ],
    steps: [
      { title: "Consultation & planning", body: "Assess remaining teeth, gum health, bite, and jaw relationship. Discuss denture type — complete, partial, or implant-supported." },
      { title: "Impressions", body: "Precise impressions and bite records are taken to create a foundation that fits your gum contours and jaw relationship accurately." },
      { title: "Try-in appointment", body: "A wax or trial denture is fitted so you can preview the look, test the bite, and request adjustments before the final is made." },
      { title: "Final delivery", body: "The finished denture is fitted, bite is checked, and care instructions provided. Follow-up appointments for adjustments are included." },
    ],
    faqs: [
      {
        q: "How much do dentures cost in Bengaluru?",
        a: "Denture costs in Bengaluru at Akshatha Dental Clinic start from approximately ₹15,000 for a partial denture and ₹25,000–₹45,000 for a complete denture (full upper or lower arch), depending on the material and number of teeth. Implant-supported dentures are quoted separately after a consultation. Final cost is confirmed at your appointment.",
      },
      {
        q: "What is the difference between complete and partial dentures?",
        a: "Complete dentures replace all teeth in an arch (upper or lower jaw). Partial dentures replace some missing teeth while anchoring to your remaining natural teeth with clasps. If you still have several healthy teeth, a partial denture is usually the option. If all or nearly all teeth are missing or need extraction, a complete denture is used.",
      },
      {
        q: "Are implant-supported dentures better than conventional dentures?",
        a: "Implant-supported dentures attach to 2–4 implants placed in the jaw, giving far better stability — no slipping, no adhesive, and better chewing force. Conventional dentures rest on the gum and can move, especially the lower jaw. Implant-supported options are recommended for patients who find conventional dentures loose or uncomfortable, and for those who want to prevent jawbone resorption.",
      },
      {
        q: "How long do dentures last?",
        a: "Well-made dentures typically last 5–8 years before they need replacing. The fit changes over time as the gum and bone remodel — regular check-ups every 1–2 years allow for adjustments and relines to maintain a good fit. Attempting to wear ill-fitting dentures for too long can damage the gums and remaining bone.",
      },
      {
        q: "How long does it take to get used to new dentures?",
        a: "Most patients adapt to new dentures within 4–8 weeks. Speech and eating feel different initially — this is normal. Minor sore spots are common at first and are adjusted at follow-up appointments. Partial dentures generally take less adjustment time than complete dentures.",
      },
      {
        q: "Can I sleep with dentures in?",
        a: "It is generally recommended to remove dentures overnight to allow the gum tissue to rest and to clean the denture thoroughly. Sleeping with dentures increases the risk of gum soreness, bacterial build-up, and in complete denture wearers, faster bone resorption underneath the denture base.",
      },
    ],
    startingFrom: "₹15,000",
    image: "/images/family-smile-consultation.jpg",
    keywords: [
      "dentures Bengaluru",
      "complete dentures Bengaluru",
      "partial dentures Bengaluru",
      "implant supported dentures Bengaluru",
      "denture specialist Bengaluru",
      "denture specialist Mahalakshmi Layout",
      "missing teeth treatment Bengaluru",
      "denture cost Bengaluru",
      "removable dentures Bengaluru",
      "full dentures Bengaluru",
      "new dentures Bengaluru",
    ],
  },
  {
    slug: "cosmetic-smile-makeover",
    title: "Cosmetic Smile Makeover in Bengaluru",
    shortTitle: "Smile Makeover",
    summary:
      "A personalised combination of veneers, crowns, whitening, and bonding — designed around your facial features, bite, and goals by MDS Prosthodontist Dr. Akshatha V in Mahalakshmi Layout, Bengaluru.",
    description:
      "A cosmetic smile makeover is not a single treatment — it is a personalised treatment plan that combines the right cosmetic and restorative procedures to transform the appearance of your smile.\n\nAt Akshatha Dental Clinic, Mahalakshmi Layout, Dr. Akshatha V — an MDS Prosthodontist — approaches smile design with both aesthetic and functional precision. Because she is a specialist in tooth restoration, every smile makeover is planned with bite health, tooth structure, and long-term durability in mind — not just surface appearance.\n\nDepending on your specific goals and dental health, a smile makeover may include porcelain veneers, zirconia crowns, dental bonding, professional teeth whitening, tooth reshaping (enameloplasty), gum contouring, implants for missing teeth, or a combination of these. The plan is designed around your facial proportions, skin tone, and what you want your smile to communicate.",
    benefits: [
      "Fully personalised plan — designed around your face, teeth, and goals",
      "Specialist prosthodontist-planned: aesthetics and bite function together",
      "Covers discolouration, chips, gaps, uneven teeth, and missing teeth",
      "Natural-looking results — matched to your facial features and proportions",
      "Phased treatment plan available to spread cost over time",
      "Durable materials: porcelain, zirconia, and ceramic for long-lasting results",
      "Boosts confidence and social comfort",
      "One specialist manages the entire plan — no fragmented care",
    ],
    steps: [
      { title: "Smile consultation & photography", body: "Dr. Akshatha analyses your smile in detail — photos, shade assessment, gum line, tooth proportions, and facial harmony. Your goals and concerns are discussed at length." },
      { title: "Treatment design", body: "A bespoke treatment plan is created specifying which teeth will be treated, what procedures are involved, the materials to be used, the sequence of treatment, and cost." },
      { title: "Any preparatory work", body: "If whitening, implants, or gum work is needed, these are completed before veneers or crowns — so the final restorations are matched to your best natural shade." },
      { title: "Veneer or crown preparation", body: "Teeth are gently prepared. Precise impressions or digital scans are taken and sent to the dental laboratory for fabrication. Temporaries are placed in the meantime." },
      { title: "Final placement & reveal", body: "The finished porcelain veneers or crowns are tried in, shade-verified, adjusted if needed, and permanently bonded. Bite is confirmed and aftercare instructions provided." },
    ],
    faqs: [
      {
        q: "What is included in a cosmetic smile makeover?",
        a: "A smile makeover plan is built specifically for each patient — it may include any combination of: porcelain veneers, zirconia or ceramic crowns, dental bonding (tooth-coloured composite resin), professional teeth whitening, tooth reshaping, gum contouring, and dental implants for missing teeth. The plan is determined after a clinical examination and discussion of your goals.",
      },
      {
        q: "How much does a smile makeover cost in Bengaluru?",
        a: "Smile makeover cost in Bengaluru at Akshatha Dental Clinic depends entirely on the number of teeth involved and the treatments required. Indicative starting costs: dental bonding from ₹2,000 per tooth; porcelain veneers from ₹15,000 per tooth; zirconia crowns from ₹12,000 per tooth; teeth whitening from ₹8,000. A full treatment plan with itemised costs is provided after your consultation.",
      },
      {
        q: "How many visits does a smile makeover take?",
        a: "Simple cases (bonding or whitening only) can complete in 1–2 visits. Veneer or crown cases typically require 3–4 visits over 2–4 weeks: consultation, preparation and temporaries, and fitting and cementation. Complex cases involving implants or multiple stages take longer. Dr. Akshatha will outline the timeline at your consultation.",
      },
      {
        q: "What is the difference between veneers and crowns in a smile makeover?",
        a: "A veneer is a thin porcelain shell placed on the front surface of a tooth — it is a conservative option for teeth that are healthy but discoloured, chipped, or slightly misshapen. A crown covers the entire tooth and is used when the tooth has structural damage, has had a root canal, or needs significant reshaping. Prosthodontists are trained to recommend the least invasive option that achieves the aesthetic and functional goal.",
      },
      {
        q: "Can teeth whitening be part of a smile makeover?",
        a: "Yes. Professional teeth whitening is often the first step in a smile makeover when natural teeth are being kept — the whitening result sets the new shade, and any veneers, crowns, or bonding are then matched to it. Whitening is performed on natural enamel; it does not change the shade of existing crowns or veneers.",
      },
      {
        q: "How long do smile makeover results last?",
        a: "Porcelain veneers and zirconia crowns typically last 10–15 years or longer with good oral care. Dental bonding (composite resin) lasts 5–7 years before it may need polishing or replacement. Teeth whitening results last 1–3 years depending on diet and habits. Regular check-ups and avoiding habits like nail-biting or grinding help maximise longevity.",
      },
      {
        q: "I have gaps between my teeth — can a smile makeover close them?",
        a: "Yes. Gaps (diastema) between teeth can be closed with dental bonding (a quick, conservative option), porcelain veneers, or orthodontic treatment before cosmetic work. The right approach depends on the size of the gap and the overall treatment plan. Dr. Akshatha will advise on the most conservative option that achieves the desired result.",
      },
      {
        q: "Is a prosthodontist better than a cosmetic dentist for a smile makeover?",
        a: "In India, 'cosmetic dentist' is not a formal specialist qualification — it may refer to a general dentist who performs cosmetic procedures. A prosthodontist (MDS in Prosthodontics) is a recognised dental specialist with 3 additional years of post-graduate training focused on tooth restoration and replacement. For smile makeovers involving crowns, veneers, implants, or complex bite changes, a prosthodontist's specialist training ensures that aesthetic results are planned alongside function and long-term health.",
      },
    ],
    startingFrom: "₹15,000",
    image: "/images/hero-chisel-style.jpg",
    keywords: [
      "smile makeover Bengaluru",
      "cosmetic smile makeover Bengaluru",
      "cosmetic dentist Bengaluru",
      "dental veneers Bengaluru",
      "porcelain veneers Bengaluru",
      "smile design Bengaluru",
      "cosmetic dentistry Mahalakshmi Layout",
      "teeth whitening Bengaluru",
      "smile makeover cost Bengaluru",
      "veneer specialist Bengaluru",
      "gap closure teeth Bengaluru",
      "smile transformation Bengaluru",
    ],
  },
];

export function getService(slug: string) {
  return services.find((s) => s.slug === slug);
}

export const testimonials = [
  {
    name: "Nanditha K J Lohit",
    text: "Kind-hearted care, thoughtful treatment, and honest, reasonable pricing.",
    rating: 5,
  },
  {
    name: "Dr Vinay Kumaraswamy",
    text: "Pain-free extraction and cleaning — and I usually fear the dentist!",
    rating: 5,
  },
  {
    name: "Simran Anand",
    text: "Friendly, and took real time to explain every option with care.",
    rating: 5,
  },
];

export const faqs = [
  {
    q: "Who is a prosthodontist?",
    a: "A prosthodontist is a dental specialist focused on restoring and replacing teeth — including implants, crowns, bridges, dentures, and full-mouth rehabilitation.",
  },
  {
    q: "Do you accept insurance?",
    a: "Bring your insurance details to your consultation and we’ll help you understand your coverage options.",
  },
  {
    q: "How do I book an appointment?",
    a: "Use the Book Appointment form on this site, call us, or message on WhatsApp. Limited slots are available daily from 11 AM to 9:30 PM.",
  },
  {
    q: "Where is the clinic located?",
    a: "K M Arcade, Mahalakshmi Layout, Bengaluru — opposite the swimming pool & bus stop, next to the Buddha statue.",
  },
];

// ── Blog content strategy (Phase 9 SEO) ──────────────────────────────────────
// Create /blog pages with these articles to build topical authority.
// Each maps to a service page for internal linking.
export const blogContentPlan = [
  {
    slug: "dental-implants-bengaluru-complete-guide",
    title: "Dental Implants in Bengaluru: Complete Patient Guide",
    targetKeyword: "dental implants Bengaluru",
    intent: "informational",
    relatedService: "dental-implants",
    funnelStage: "consideration",
  },
  {
    slug: "dental-implants-vs-dentures",
    title: "Dental Implants vs Dentures: Which is Better for Missing Teeth?",
    targetKeyword: "dental implants vs dentures",
    intent: "commercial",
    relatedService: "dental-implants",
    funnelStage: "decision",
  },
  {
    slug: "full-mouth-rehabilitation-who-needs-it",
    title: "Full Mouth Rehabilitation: Who Needs It and What Does It Involve?",
    targetKeyword: "full mouth rehabilitation Bengaluru",
    intent: "informational",
    relatedService: "full-mouth-rehabilitation",
    funnelStage: "awareness",
  },
  {
    slug: "dental-implant-cost-bengaluru",
    title: "Dental Implant Cost in Bengaluru: What Determines the Price?",
    targetKeyword: "dental implant cost Bengaluru",
    intent: "commercial",
    relatedService: "dental-implants",
    funnelStage: "decision",
  },
  {
    slug: "prosthodontist-vs-general-dentist",
    title: "Prosthodontist vs General Dentist: When Should You See a Specialist?",
    targetKeyword: "prosthodontist Bengaluru",
    intent: "informational",
    relatedService: null,
    funnelStage: "awareness",
  },
  {
    slug: "complete-dentures-vs-implant-supported-dentures",
    title: "Complete Dentures vs Implant-Supported Dentures: A Practical Guide",
    targetKeyword: "implant supported dentures Bengaluru",
    intent: "commercial",
    relatedService: "dentures",
    funnelStage: "consideration",
  },
  {
    slug: "smile-makeover-what-to-expect",
    title: "Smile Makeover in Bengaluru: What to Expect at Your Consultation",
    targetKeyword: "smile makeover Bengaluru",
    intent: "informational",
    relatedService: "cosmetic-smile-makeover",
    funnelStage: "consideration",
  },
] as const;
