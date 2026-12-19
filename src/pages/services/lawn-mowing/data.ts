export const includedItems = [
  {
    icon: "ri-scissors-cut-line",
    title: "Precision Mowing",
    description:
      "Deliberate, striped passes that leave a professional finish, with a clean cut that does not scalp the turf.",
  },
  {
    icon: "ri-edit-2-line",
    title: "Trimming & Edging",
    description:
      "Crisp, defined borders along beds, walkways, and foundations, using string trimming and blade edging.",
  },
  {
    icon: "ri-windy-line",
    title: "Blowing & Cleanup",
    description:
      "Driveways, walkways, and patios cleared of clippings and debris. Blowing and cleanup are included with every service visit.",
  },
  {
    icon: "ri-eye-line",
    title: "Final Walkthrough",
    description:
      "Before we leave, the property is checked so every edge and corner is tidy and nothing was missed.",
  },
];

export const schedulePanels = [
  {
    label: "Weekly",
    icon: "ri-calendar-check-line",
    items: [
      "Best fit for the peak growing season, roughly late spring through early fall",
      "Keeps the lawn at a consistent height so no cut takes too much off at once",
      "Ideal for a property you want looking sharp every single week",
      "The usual choice through the fastest growth of the Central New York summer",
    ],
  },
  {
    label: "Bi-Weekly",
    icon: "ri-calendar-2-line",
    items: [
      "Usually plenty during slower growth in early spring and late fall",
      "A good match for lawns that grow at a more relaxed pace",
      "Works well for homeowners who prefer a lighter service schedule",
      "Easy to move up to weekly when the lawn starts pushing again",
    ],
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
    icon: "ri-add-circle-line",
    title: "Trimming & Cleanup",
    description:
      "Trimming, edging, and cleanup are often included or available as a small add-on. Blowing and cleanup are included with every service visit.",
  },
];

export const seasonRhythm = [
  {
    season: "Spring Start",
    window: "As growth takes off",
    detail:
      "The first cuts of the year come as soon as the lawn starts growing again. This is also when a seasonal cleanup can clear winter debris before mowing begins.",
  },
  {
    season: "Summer Peak",
    window: "Weekly service",
    detail:
      "Through the fastest growth of the season, a weekly schedule keeps the lawn at a consistent height and avoids the stress of cutting too much at once.",
  },
  {
    season: "Early Fall Shift",
    window: "Bi-weekly as growth slows",
    detail:
      "As growth eases, the schedule shifts to bi-weekly. Consistent scheduling keeps the lawn ready without cutting more than it needs.",
  },
  {
    season: "Season Close",
    window: "Bookended by a cleanup",
    detail:
      "A fall seasonal cleanup can bookend the mowing season, clearing leaves and debris so the property heads into winter tidy.",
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
    question: "How often should I have my lawn mowed?",
    answer:
      "Most lawns in Central New York look their best with weekly mowing during the peak growing season, roughly late spring through early fall; bi-weekly is usually plenty during slower growth in early spring and late fall. Grass Crown offers both schedules and will recommend the right cadence for the lawn.",
  },
  {
    question: "How much does lawn mowing cost?",
    answer:
      "Typically $35 to $75 per visit for an average residential lot in the Cicero area, depending on lot size, terrain, and obstacles such as fences or beds. Weekly and bi-weekly contracts usually lower the per-visit rate, and free, no-obligation estimates give an exact price.",
  },
  {
    question: "Is trimming and edging included with mowing?",
    answer:
      "Trimming, edging, and cleanup are often included or available as a small add-on. Blowing and cleanup are included with every service visit, and any add-on can be confirmed in the free estimate.",
  },
  {
    question: "Do you offer weekly and bi-weekly schedules?",
    answer:
      "Yes. Both are available, and the schedule can be matched to how fast the lawn is growing and to the homeowner's preference.",
  },
  {
    question: "Can I add mulch or a seasonal cleanup to my mowing plan?",
    answer:
      "Yes. Many customers combine regular mowing with mulch installation or a spring or fall cleanup to keep the whole property dialed in at once. Mention it when requesting an estimate.",
  },
];

export const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  "serviceType": "Lawn Mowing",
  "name": "Lawn Mowing",
  "description":
    "Weekly and bi-weekly residential lawn mowing in Cicero, NY and Central New York. Precision cuts, clean edging, and a spotless cleanup on every visit.",
  "provider": {
    "@type": "LocalBusiness",
    "@id": "https://grasscrownlandscaping.com/#business",
    "name": "Grass Crown Landscaping LLC",
    "telephone": "+1-315-663-8921",
  },
  "areaServed": serviceAreas.map((city) => ({
    "@type": "City",
    "name": city,
  })),
  "url": "https://grasscrownlandscaping.com/services/lawn-mowing",
};