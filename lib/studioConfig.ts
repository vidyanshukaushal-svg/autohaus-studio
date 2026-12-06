/**
 * Centralized AUTOHAUS STUDIO configuration.
 *
 * REUSABLE TEMPLATE ARCHITECTURE:
 * Edit this file and replace assets in `public/images/` to adapt this website
 * for any automotive detailing or customization studio without rewriting components.
 *
 * PLACEHOLDER NOTICE:
 * All contact details, pricing figures, opening hours, and portfolio items below
 * are illustrative demo placeholders. Replace them with verified business details
 * before going live.
 */

export interface NavLinkItem {
  label: string;
  href: string;
}

export interface ServiceConfigItem {
  id: string;
  number: string;
  title: string;
  description: string;
  inclusions: readonly string[];
  priceLabel: string;
  duration: string;
  image: string;
  imageAlt: string;
  bookingOption: string;
}

export interface PricingTierItem {
  id: string;
  name: string;
  priceLabel: string;
  duration: string;
  summary: string;
  inclusions: readonly string[];
  bookingOption: string;
  isCustomQuote?: boolean;
}

export type WorkCategory =
  | "Detailing"
  | "Paint Correction"
  | "PPF"
  | "Ceramic Coating"
  | "Modifications";

export interface WorkProjectItem {
  id: string;
  title: string;
  vehicle: string;
  category: WorkCategory;
  description: string;
  image: string;
  imageAlt: string;
  featured?: boolean;
}

export interface OpeningHourItem {
  day: string;
  hours: string;
}

export interface PillarItem {
  number: string;
  title: string;
  description: string;
}

export const STUDIO_CONFIG = {
  brandName: "AUTOHAUS STUDIO",
  copyrightYear: 2026,
  seo: {
    siteUrlFallback: "https://autohaus-studio.example",
    title: "AUTOHAUS STUDIO — Automotive Detailing & Modification",
    description:
      "Bespoke automotive detailing, paint correction, ceramic protection, and precision customization.",
    ogImage: "/images/hero-car.jpg",
    ogImageAlt: "AUTOHAUS STUDIO minimalist automotive detailing studio",
  },
  navLinks: [
    { label: "Home", href: "#home" },
    { label: "Services", href: "#services" },
    { label: "Pricing", href: "#pricing" },
    { label: "Our Work", href: "#our-work" },
    { label: "About", href: "#about" },
    { label: "Location", href: "#location" },
  ] satisfies readonly NavLinkItem[],
  hero: {
    eyebrow: "Automotive Detailing & Bespoke Modification",
    headline: "Perfection, Beyond the Surface.",
    subheadline:
      "Precision paint correction, architectural-grade ceramic protection, and tailored performance modifications crafted for those who notice every detail.",
    primaryCta: { label: "Explore Services", href: "#services" },
    secondaryCta: { label: "Book Your Experience", href: "#book" },
    image: "/images/hero-car.jpg",
    imageAlt: "Metallic sports coupe in the minimalist AUTOHAUS STUDIO bay",
  },
  services: [
    {
      id: "ppf",
      number: "01",
      title: "Paint Protection Film (PPF)",
      description:
        "Optically clear, self-healing urethane film custom-plotted and seamlessly wrapped around every panel edge to guard against stone chips and road debris.",
      inclusions: [
        "Decontamination wash & clay bar prep",
        "Custom-plotted self-healing film coverage",
        "Wrapped panel edges & seamless tucking",
      ],
      priceLabel: "From $1,499",
      duration: "2 – 4 Days",
      image: "/images/service-ppf.jpg",
      imageAlt:
        "Close-up of a metallic sports car front fender protected with seamless paint protection film",
      bookingOption: "Paint Protection Film (PPF)",
    },
    {
      id: "ceramic-coating",
      number: "02",
      title: "Ceramic Coating",
      description:
        "Multi-layer nano-ceramic protection that bonds at the molecular level, delivering deep liquid gloss, UV resistance, and effortless hydrophobic water shedding.",
      inclusions: [
        "Single-stage gloss enhancement polish",
        "Multi-layer 9H nano-ceramic application",
        "Wheel faces & exterior glass hydrophobic seal",
      ],
      priceLabel: "From $799",
      duration: "1 – 2 Days",
      image: "/images/service-ceramic.jpg",
      imageAlt:
        "Uniform water beading on a mirror-gloss dark metallic hood after ceramic coating",
      bookingOption: "Ceramic Coating",
    },
    {
      id: "premium-detailing",
      number: "03",
      title: "Premium Detailing",
      description:
        "Deep exterior decontamination paired with museum-grade interior restoration to return every leather, Alcantara, and metal surface to factory-new clarity.",
      inclusions: [
        "pH-neutral snow foam & iron decontamination",
        "Deep steam & Alcantara-safe cabin care",
        "Leather conditioning & satin trim dressing",
      ],
      priceLabel: "From $299",
      duration: "4 – 8 Hours",
      image: "/images/service-detailing.jpg",
      imageAlt:
        "Immaculate luxury sports car interior featuring hand-stitched leather and brushed aluminum trim",
      bookingOption: "Premium Detailing",
    },
    {
      id: "bespoke-modifications",
      number: "04",
      title: "Bespoke Modifications",
      description:
        "OEM-plus aerodynamic carbon fiber, forged lightweight wheels, suspension calibration, and acoustic exhaust upgrades tailored to your exact driving character.",
      inclusions: [
        "1-on-1 build specification consultation",
        "Forged wheel, suspension & aero fitment",
        "Post-installation torque & alignment check",
      ],
      priceLabel: "Custom Quote",
      duration: "By Consultation",
      image: "/images/service-modifications.jpg",
      imageAlt:
        "Forged satin-black alloy wheel, carbon-ceramic brake, and exposed woven carbon-fiber aerodynamic side skirt in studio lighting",
      bookingOption: "Bespoke Modifications",
    },
  ] satisfies readonly ServiceConfigItem[],
  pricing: {
    eyebrow: "Transparent Packages",
    heading: "Starting Investments.",
    subheadline:
      "Clear starting rates for every discipline. Final pricing is confirmed following an in-bay vehicle inspection.",
    disclaimer:
      "Illustrative demo pricing in USD. All prices are starting estimates and remain subject to physical paint inspection, vehicle size, and customization scope.",
    tiers: [
      {
        id: "tier-detailing",
        name: "Premium Detailing",
        priceLabel: "$299",
        duration: "4 – 8 Hours",
        summary: "Full exterior decontamination and factory-fresh interior restoration.",
        inclusions: [
          "Two-bucket pH-neutral wash & iron removal",
          "Deep interior vacuum, steam & leather care",
          "6-month hydrophobic SiO2 paint sealant",
        ],
        bookingOption: "Premium Detailing",
      },
      {
        id: "tier-correction",
        name: "Paint Correction",
        priceLabel: "$399",
        duration: "1 – 2 Days",
        summary: "Multi-stage machine polishing to eliminate swirl marks and haze.",
        inclusions: [
          "Ultrasonic paint depth & lighting inspection",
          "Multi-stage compounding & jeweling polish",
          "IPA panel wipe & protective gloss sealant",
        ],
        bookingOption: "Paint Correction",
      },
      {
        id: "tier-ceramic",
        name: "Ceramic Coating",
        priceLabel: "$799",
        duration: "1 – 2 Days",
        summary: "High-solids molecular protection for deep gloss and easy washing.",
        inclusions: [
          "Gloss enhancement polish prior to coating",
          "Multi-year 9H ceramic body & trim protection",
          "Infrared curing inside climate-controlled bay",
        ],
        bookingOption: "Ceramic Coating",
      },
      {
        id: "tier-ppf",
        name: "Paint Protection Film",
        priceLabel: "$1,499",
        duration: "2 – 4 Days",
        summary: "Self-healing urethane armor against rock chips and road rash.",
        inclusions: [
          "High-impact front or full-body film options",
          "Precision-plotted patterns with wrapped edges",
          "Hydrophobic top-coat with 10-year film warranty",
        ],
        bookingOption: "Paint Protection Film (PPF)",
      },
      {
        id: "tier-modifications",
        name: "Bespoke Modifications",
        priceLabel: "Custom Quote",
        duration: "By Consultation",
        summary: "Tailored aero, forged wheels, suspension, and exhaust packages.",
        inclusions: [
          "OEM-plus hardware sourcing & fitment",
          "Carbon aero, forged wheels & ride calibration",
          "Dedicated specialist project management",
        ],
        bookingOption: "Bespoke Modifications",
        isCustomQuote: true,
      },
    ] satisfies readonly PricingTierItem[],
    customQuoteBanner: {
      eyebrow: "Tailored Scope",
      title: "Need a multi-service build or track-ready specification?",
      description:
        "Combine paint correction, full-body stealth PPF, ceramic wheel coating, and bespoke hardware into a single cohesive studio schedule.",
      ctaLabel: "Request Custom Quote",
      bookingOption: "Custom Quote",
    },
  },
  ourWork: {
    eyebrow: "Our Work",
    heading: "Crafted to Be Seen.",
    subheadline: "A closer look at the details that make the difference.",
    conceptNotice:
      "Illustrative studio concept portfolio — showcasing representative vehicle finishes and studio standards.",
    categories: [
      "All",
      "Detailing",
      "Paint Correction",
      "PPF",
      "Ceramic Coating",
      "Modifications",
    ] as const,
    projects: [
      {
        id: "gt3-rs-stealth-ppf",
        title: "Full-Body Satin Stealth Transformation",
        vehicle: "Porsche 911 GT3 RS",
        category: "PPF",
        description:
          "Concept build featuring seamless edge-wrapped satin paint protection film preserving every aero louver and carbon vent.",
        image: "/images/work-gt3rs.jpg",
        imageAlt:
          "Chalk-gray Porsche 911 GT3 RS concept finished in satin stealth paint protection film inside the studio",
        featured: true,
      },
      {
        id: "vantage-ceramic-shield",
        title: "Triple-Layer Molecular Ceramic Shield",
        vehicle: "Aston Martin Vantage",
        category: "Ceramic Coating",
        description:
          "Concept showcase of multi-stage gloss refinement sealed beneath three layers of 9H nano-ceramic protection.",
        image: "/images/work-vantage.jpg",
        imageAlt:
          "Dark emerald metallic Aston Martin Vantage concept with mirror-gloss ceramic coating in architectural lighting",
      },
      {
        id: "296-gtb-concours-detail",
        title: "Concours Interior & Surface Care",
        vehicle: "Ferrari 296 GTB",
        category: "Detailing",
        description:
          "Concept detail pairing pH-neutral leather conditioning, Alcantara restoration, and precision exterior finishing.",
        image: "/images/work-296gtb.jpg",
        imageAlt:
          "Rosso Ferrari 296 GTB concept under diffused studio lights after concours-level detailing",
      },
      {
        id: "m4-csl-forged-aero",
        title: "Forged Wheel & Carbon Aero Calibration",
        vehicle: "BMW M4 CSL",
        category: "Modifications",
        description:
          "Concept specification with lightweight forged monoblock wheels, coilover alignment, and dry carbon aerodynamics.",
        image: "/images/work-m4csl.jpg",
        imageAlt:
          "Matte dark gray BMW M4 CSL concept fitted with forged bronze wheels and carbon-fiber aerodynamic trim",
        featured: true,
      },
      {
        id: "amg-gt-paint-correction",
        title: "Two-Stage Optical Paint Leveling",
        vehicle: "Studio Coupe Concept",
        category: "Paint Correction",
        description:
          "Concept correction removing micro-marring and factory orange peel to achieve mirror-grade obsidian depth.",
        image: "/images/hero-car.jpg",
        imageAlt:
          "Dark metallic sports coupe concept under inspection lighting showing swirl-free paint correction",
      },
      {
        id: "taycan-ceramic-glass",
        title: "Hydrophobic Ceramic & Gloss Package",
        vehicle: "Metallic GT Concept",
        category: "Ceramic Coating",
        description:
          "Concept protection applying hydrophobic nano-ceramic armor across sculpted hood and body panels.",
        image: "/images/service-ceramic.jpg",
        imageAlt:
          "Dark metallic hood concept coated in high-gloss hydrophobic ceramic protection",
      },
      {
        id: "huracan-track-ppf",
        title: "Track-Spec Front & Fender PPF Armor",
        vehicle: "Silver Track Concept",
        category: "PPF",
        description:
          "Concept high-impact urethane film installation engineered for high-speed canyon and circuit protection.",
        image: "/images/service-ppf.jpg",
        imageAlt:
          "Silver-grey sports car front fender concept protected with seamless paint protection film",
        featured: true,
      },
      {
        id: "rs-etron-cabin-detail",
        title: "Bespoke Cabin & Alcantara Restoration",
        vehicle: "Grand Tourer Concept",
        category: "Detailing",
        description:
          "Concept interior preservation focusing on brushed aluminum paddles, stitched leather, and Alcantara surfaces.",
        image: "/images/service-detailing.jpg",
        imageAlt:
          "Minimalist sports car interior concept with hand-stitched leather and brushed aluminum trim",
      },
    ] satisfies readonly WorkProjectItem[],
  },
  about: {
    eyebrow: "About Us",
    heading: "More Than Detailing. It's a Standard.",
    paragraphs: [
      "AUTOHAUS STUDIO was founded on a simple conviction: extraordinary vehicles deserve the same discipline in preservation and personalization that went into engineering them.",
      "Inside our climate-controlled architectural bays, every surface is measured, inspected under calibrated color-match lighting, and treated with surgical patience. From wrapped-edge Paint Protection Film to multi-stage paint correction and OEM-plus hardware, we never rush the process—because perfection is built in the millimeters most people never look at.",
    ],
    metrics: [
      { value: "100%", label: "Climate-controlled bay preparation" },
      { value: "1-on-1", label: "Dedicated specialist per vehicle" },
    ],
    image: "/images/about-studio.jpg",
    imageAlt:
      "Clean architectural detailing bay inside AUTOHAUS STUDIO with diffused overhead lighting",
  },
  whyChooseUs: {
    eyebrow: "Why Choose Us",
    heading: "Built on Discipline.",
    pillars: [
      {
        number: "01",
        title: "Precision Craftsmanship",
        description:
          "Every panel edge, badge recess, and carbon weave is measured and finished by hand for an undetectable, factory-native result.",
      },
      {
        number: "02",
        title: "Premium-Grade Products",
        description:
          "We work exclusively with optically clear self-healing films, laboratory-tested nano-ceramics, and OEM-grade performance hardware.",
      },
      {
        number: "03",
        title: "Attention to Every Detail",
        description:
          "From calibrated lighting inspections to pH-balanced interior care, nothing leaves our studio until every angle passes close-range scrutiny.",
      },
      {
        number: "04",
        title: "Customer-First Experience",
        description:
          "Transparent consultations, clear timelines, and direct WhatsApp concierge updates keep you informed from drop-off to handover.",
      },
    ] satisfies readonly PillarItem[],
  },
  location: {
    eyebrow: "Visit the Studio",
    heading: "Designed for Precision.",
    subheadline:
      "Private, appointment-only architectural bays engineered for dust-free curing and unhurried inspections.",
    fictionalNotice:
      "Fictional demo studio location for template preview. Replace with your verified studio address before publishing.",
    studioTitle: "AUTOHAUS STUDIO — Flagship Bay (Demo)",
    districtLabel: "Design & Motorsport District (Fictional Location)",
    mapGridLabel: "Architectural Studio Map Illustration",
    bayAccessNote: "Enclosed level-entry bay access for low-clearance vehicles.",
  },
  contact: {
    addressLine: "740 Atelier Way, Suite B (Fictional Demo Address)",
    cityRegion: "Design District, CA 00000",
    phoneDisplay: "+1 (555) 019-2834",
    phoneHref: "tel:+15550192834",
    /**
     * PLACEHOLDER: Replace with the real business WhatsApp number
     * in international format without "+" or spaces (e.g., "14155550123").
     */
    whatsappNumber: "15550192834",
    email: "concierge@autohaus-studio.example",
    hoursSummary: "Mon – Sat · 09:00 – 18:00",
    openingHours: [
      { day: "Monday – Friday", hours: "09:00 – 18:00" },
      { day: "Saturday", hours: "10:00 – 16:00" },
      { day: "Sunday", hours: "By Private Appointment" },
    ] satisfies readonly OpeningHourItem[],
    instagramUrl: "https://instagram.com/",
  },
  booking: {
    eyebrow: "Book Your Experience",
    heading: "Your Vehicle Deserves Better.",
    subheadline:
      "Tell us about your vehicle. We'll take care of the details.",
    serviceOptions: [
      "Premium Detailing",
      "Paint Correction",
      "Ceramic Coating",
      "Paint Protection Film (PPF)",
      "Bespoke Modifications",
      "Custom Quote",
    ] as const,
    timeSlots: [
      "09:00 AM",
      "11:00 AM",
      "02:00 PM",
      "04:00 PM",
    ] as const,
  },
  footer: {
    description:
      "A minimalist automotive detailing, protection, and bespoke modification studio dedicated to enduring craftsmanship.",
  },
} as const;

export function buildStudioWhatsAppUrl(message: string): string {
  return `https://wa.me/${STUDIO_CONFIG.contact.whatsappNumber}?text=${encodeURIComponent(message)}`;
}
