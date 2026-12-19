export const offerItems = [
  {
    icon: "ri-scissors-cut-line",
    title: "Lawn Mowing",
    description:
      "Precision striped cuts on a weekly or bi-weekly schedule, leaving a clean, deliberate finish across the whole lawn.",
  },
  {
    icon: "ri-edit-2-line",
    title: "Trimming & Edging",
    description:
      "String trimming and blade edging along beds, walkways, and foundations so the borders stay crisp and defined.",
  },
  {
    icon: "ri-windy-line",
    title: "Blowing & Cleanup",
    description:
      "Driveways, walkways, and patios are blown clean of clippings and debris — included with every single visit.",
  },
  {
    icon: "ri-plant-line",
    title: "Mulch Installation",
    description:
      "Beds are cleared and edged before premium dark mulch goes down, giving the property a finished, polished look.",
  },
  {
    icon: "ri-leaf-line",
    title: "Seasonal Cleanups",
    description:
      "Spring and fall cleanup packages that clear debris and beds so the landscape heads into each season tidy.",
  },
  {
    icon: "ri-home-gear-line",
    title: "Custom Services",
    description:
      "Bed design and landscape refresh work, planned with a free consultation to suit the specific property.",
  },
];

export const schedulePanels = [
  {
    label: "Weekly",
    icon: "ri-calendar-check-line",
    items: [
      "Best fit through the peak growing season, roughly late spring through early fall",
      "Keeps the lawn at a consistent height so no cut takes too much off at once",
      "The usual choice for a Liverpool property you want looking sharp every week",
      "Available as an ongoing weekly contract, which usually lowers the per-visit rate",
    ],
  },
  {
    label: "Bi-Weekly",
    icon: "ri-calendar-2-line",
    items: [
      "Usually plenty during the slower growth of early spring and late fall",
      "A good match for lawns that grow at a more relaxed pace",
      "Works well for homeowners who prefer a lighter service schedule",
      "Easy to move up to weekly when the lawn starts pushing again",
    ],
  },
];

export const seasonalSteps = [
  {
    season: "Spring",
    window: "Cleanups & fresh mulch",
    detail:
      "A spring cleanup clears winter debris and tidies the beds, and fresh premium dark mulch finishes them for the growing season ahead.",
  },
  {
    season: "Summer",
    window: "Mowing season",
    detail:
      "Peak growth means weekly or bi-weekly mowing, with trimming, edging, and a full blow-down of hard surfaces on every visit.",
  },
  {
    season: "Fall",
    window: "Leaf removal & bed prep",
    detail:
      "A fall cleanup handles leaf removal and bed clearing, hauling away the debris and preparing the beds for winter.",
  },
  {
    season: "Year-Round",
    window: "One crew, one plan",
    detail:
      "Mowing, mulch, and both seasonal cleanups can be combined, so the whole property stays on the same schedule.",
  },
];

export const pricingPoints = [
  {
    icon: "ri-money-dollar-circle-line",
    title: "Per-Visit Pricing",
    description:
      "Lawn mowing typically runs $35 to $75 per visit for an average residential lot in the Cicero area, depending on lot size, terrain, and obstacles such as fences or beds.",
  },
  {
    icon: "ri-calendar-check-line",
    title: "Contract Savings",
    description:
      "Weekly or bi-weekly contracts usually lower the per-visit rate compared with one-time cuts, since the schedule is set and the route is planned ahead.",
  },
  {
    icon: "ri-file-list-3-line",
    title: "Free Estimates",
    description:
      "Every quote is free and no-obligation, so a Liverpool homeowner can see the exact price for their property before booking anything.",
  },
];

export const serviceAreas = [
  "Liverpool",
  "Cicero",
  "North Syracuse",
  "Clay",
  "Bridgeport",
  "Brewerton",
  "Mattydale",
  "Salina",
];

export const faqs = [
  {
    question: "Do you serve all of Liverpool, NY?",
    answer:
      "Yes. Liverpool is part of our service area, along with Cicero, North Syracuse, Clay, Bridgeport, Brewerton, Mattydale, and Salina. Grass Crown Landscaping LLC is based in Cicero, NY 13039 and covers these Central New York communities. Reach out with your address and we will confirm coverage and set up a free estimate.",
  },
  {
    question: "How much does lawn mowing cost in Liverpool?",
    answer:
      "Lawn mowing typically runs $35 to $75 per visit for an average residential lot in the Cicero area, depending on lot size, terrain, and obstacles such as fences or beds. Weekly or bi-weekly contracts usually lower the per-visit rate compared with one-time cuts. Estimates are free, so the exact price is confirmed for your specific property.",
  },
  {
    question: "What is included in a standard visit?",
    answer:
      "Every visit includes a precision striped cut, trimming and edging along beds, walkways, and foundations, and a full blow-down of driveways, walkways, and patios. Blowing and cleanup are included with every service visit — not an extra.",
  },
  {
    question: "How do I get a quote?",
    answer:
      "Request a free, no-obligation estimate online through the estimate page, or book a service online. You can also call the team directly at (315) 663-8921 during business hours, Monday through Saturday, 7:00 AM to 7:00 PM.",
  },
];

export const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": faqs.map((faq) => ({
    "@type": "Question",
    "name": faq.question,
    "acceptedAnswer": {
      "@type": "Answer",
      "text": faq.answer,
    },
  })),
};

export const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  "serviceType": "Landscaping & Lawn Care",
  "name": "Landscaping & Lawn Care in Liverpool, NY",
  "description":
    "Lawn mowing, trimming and edging, mulch installation, and seasonal cleanups for homeowners in Liverpool, NY and surrounding Central New York communities.",
  "provider": {
    "@type": "LocalBusiness",
    "@id": "https://grasscrownlandscaping.com/#business",
    "name": "Grass Crown Landscaping LLC",
    "telephone": "+1-315-663-8921",
    "address": {
      "@type": "PostalAddress",
      "addressLocality": "Cicero",
      "addressRegion": "NY",
      "postalCode": "13039",
      "addressCountry": "US",
    },
  },
  "areaServed": serviceAreas.map((city) => ({
    "@type": "City",
    "name": city,
  })),
  "url": "https://grasscrownlandscaping.com/landscaping-liverpool-ny",
};