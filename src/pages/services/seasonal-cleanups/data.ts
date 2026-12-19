export const includedItems = [
  {
    icon: "ri-leaf-line",
    title: "Leaf Removal",
    description:
      "Complete leaf collection from your lawn, beds, and hardscape using blowers and rakes — no leaf pile left behind for the snow to bury.",
  },
  {
    icon: "ri-plant-line",
    title: "Bed Clearing",
    description:
      "We clear out dead growth, spent annuals, weeds, and winter debris from every planting bed, leaving clean edges ready for fresh mulch.",
  },
  {
    icon: "ri-truck-line",
    title: "Debris Hauling",
    description:
      "Branches, twigs, and all collected yard waste are loaded up and hauled away. We leave nothing on the curb for you to deal with.",
  },
  {
    icon: "ri-roadster-line",
    title: "Edging & Walkway Blow-Out",
    description:
      "Crisp bed edges and driveways, walkways, and patios blown completely clean of clippings, gravel, and stray leaves.",
  },
  {
    icon: "ri-eye-line",
    title: "Final Inspection",
    description:
      "Before we leave, we walk the property top to bottom to confirm every corner is tidy and nothing was missed.",
  },
];

export const springChecklist = [
  "Clear winter debris, dead leaves, and broken branches",
  "Remove dead growth from perennials and ornamental grasses",
  "Dethatch and rake matted turf for stronger spring growth",
  "Cut back liriope and spent foliage at the bed line",
  "Refresh mulch and redefine clean bed edges",
  "Blow out driveways, walkways, and patios",
  "Haul away all collected yard waste",
];

export const fallChecklist = [
  "Perform thorough leaf removal before the first freeze",
  "Clear leaves from beds, lawn, and around foundations",
  "Remove spent annuals and cut back perennials",
  "Trim overgrowth to reduce winter wind damage",
  "Clean gutters and drainage areas of leaf buildup",
  "Do a final mow and tidy the lawn before snow",
  "Haul away all debris for a clean winter shutdown",
];

export const whyItMatters = [
  {
    icon: "ri-heart-pulse-line",
    title: "Healthier Lawn & Plants",
    description:
      "Matted leaves and debris smother turf and trap moisture, inviting snow mold and disease. Clearing it lets your lawn and beds breathe through the changing seasons.",
  },
  {
    icon: "ri-bug-line",
    title: "Fewer Pests & Disease",
    description:
      "Leaf piles and dense overgrowth are prime winter shelter for rodents, insects, and fungal problems. A clean property breaks that cycle before it starts.",
  },
  {
    icon: "ri-sun-line",
    title: "Stronger Spring Start",
    description:
      "A thorough fall cleanup and a fresh spring reset means your lawn greens up faster and your beds are ready to plant — no catch-up work in June.",
  },
  {
    icon: "ri-home-heart-line",
    title: "Curb Appeal Year-Round",
    description:
      "A tidy, well-kept property carries its crown through every season and keeps your home looking its best, even through Central New York winters.",
  },
];

export const scheduleGuide = [
  {
    season: "Spring Cleanup",
    window: "Late March – early May",
    detail:
      "Book once the ground firms up and the last snow melts. Clearing winter debris early sets your turf and beds up for the growing season before mulch and planting.",
  },
  {
    season: "Early Summer Touch-Up",
    window: "June – July",
    detail:
      "A light mid-season cleanup handles stray leaf litter, spent blooms, and bed weeds so the property stays sharp through the hottest stretch of the year.",
  },
  {
    season: "Fall Cleanup",
    window: "Mid-October – late November",
    detail:
      "The most important window in Central New York. Remove leaves before they mat down and freeze, so your lawn heads into winter clean and ready for spring.",
  },
  {
    season: "Late Fall Shutdown",
    window: "Late November – early December",
    detail:
      "A final leaf pass and debris haul-out once the trees are bare ensures nothing is left sitting under the snow all winter.",
  },
];

export const serviceAreas = [
  "Cicero",
  "North Syracuse",
  "Clay",
  "Liverpool",
  "Bridgeport",
  "Brewerton",
  "Mattydale",
  "Salina",
];

export const faqs = [
  {
    question: "When should I schedule a fall cleanup in Central New York?",
    answer:
      "Mid-October through late November is the prime window around Cicero and Syracuse. Leaves need to be removed before they mat down and freeze, so we recommend booking early — the schedule fills quickly once the leaves start dropping. A final touch-up pass in late November or early December catches anything the trees drop last.",
  },
  {
    question: "What's the difference between a spring and fall cleanup?",
    answer:
      "Spring cleanups clear winter's damage — dead leaves, broken branches, and matted growth — and reset your beds for the growing season. Fall cleanups focus on thorough leaf removal, cutting back spent growth, and getting your lawn and beds ready to survive winter. Both include debris hauling and a full property blow-out.",
  },
  {
    question: "Do you haul away all the yard waste?",
    answer:
      "Yes. Every branch, bag of leaves, and bit of debris we collect is loaded and hauled away for you. You'll never come home to a pile on the curb or a trailer sitting in the driveway — we leave the property completely clean and ready to enjoy.",
  },
  {
    question: "How much does a seasonal cleanup cost?",
    answer:
      "Cleanup pricing depends on property size, tree coverage, and how much debris has built up. Most residential cleanups in the Cicero area are quoted as a flat, one-time price after a free assessment — no hourly surprises. Request a free estimate and we'll give you a clear number.",
  },
  {
    question: "Can I combine a cleanup with mulch or mowing?",
    answer:
      "Absolutely, and many customers do. Bundling a spring cleanup with fresh mulch installation, or a fall cleanup with a final mow, is the easiest way to get the whole property dialed in at once — and it often saves on the overall cost. Just mention it when you request your estimate.",
  },
];

export const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  "serviceType": "Seasonal Yard Cleanup",
  "name": "Seasonal Cleanups",
  "description":
    "Spring and fall yard cleanups in Cicero, NY and Central New York — leaf removal, bed clearing, debris hauling, edging, and walkway blow-out.",
  "provider": {
    "@type": "LocalBusiness",
    "@id": "https://grasscrownlandscaping.com/#business",
    "name": "Grass Crown Landscaping LLC",
    "telephone": "+13156638921",
  },
  "areaServed": serviceAreas.map((city) => ({
    "@type": "City",
    "name": city,
  })),
};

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