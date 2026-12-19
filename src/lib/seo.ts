import { blogPosts } from "@/pages/blog/data";

const ENV_SITE_URL =
  typeof import.meta !== "undefined" && import.meta.env
    ? (import.meta.env.VITE_SITE_URL as string | undefined)
    : undefined;

export const SITE_URL = (
  ENV_SITE_URL ||
  (typeof window !== "undefined" ? window.location.origin : "")
).replace(/\/+$/, "");

export const DEFAULT_OG_IMAGE =
  "https://static.readdy.ai/image/633ccc535a6901131efc564705fde891/23b837af2483c747739e6b5db083b7fe.jpeg";

export interface RouteSeo {
  title: string;
  description: string;
  keywords: string;
  indexable: boolean;
  ogType: "website" | "article";
  ogImage: string;
  ogImageAlt: string;
}

const defaultSeo: RouteSeo = {
  title: "Grass Crown Landscaping LLC — Where Lawns Earn Their Crown",
  description:
    "Premium landscaping services in Cicero, NY. Mowing, trimming, mulch, cleanups and more. Where Lawns Earn Their Crown.",
  keywords: "landscaping, lawn care, Cicero NY, lawn mowing, mulch installation",
  indexable: true,
  ogType: "website",
  ogImage: DEFAULT_OG_IMAGE,
  ogImageAlt: "Grass Crown Landscaping LLC — Where Lawns Earn Their Crown",
};

export const routeSeo: Record<string, RouteSeo> = {
  "/": defaultSeo,
  "/estimate": {
    title: "Request a Free Estimate | Grass Crown Landscaping LLC",
    description:
      "Request a free, no-obligation landscaping estimate from Grass Crown Landscaping LLC in Cicero, NY. Mowing, mulch, cleanups and more.",
    keywords:
      "free landscaping estimate Cicero NY, lawn care quote, Grass Crown Landscaping",
    indexable: true,
    ogType: "website",
    ogImage: DEFAULT_OG_IMAGE,
    ogImageAlt: "Grass Crown Landscaping LLC — free landscaping estimates in Cicero, NY",
  },
  "/faq": {
    title: "Lawn Care & Landscaping FAQ | Grass Crown Landscaping LLC",
    description:
      "Answers to the most common lawn care and landscaping questions from homeowners in Cicero, NY and the Syracuse area. Mowing, mulch, cleanups, pricing, and more.",
    keywords:
      "lawn care FAQ Cicero NY, landscaping questions, Syracuse lawn care",
    indexable: true,
    ogType: "website",
    ogImage: DEFAULT_OG_IMAGE,
    ogImageAlt: "Lawn care and landscaping frequently asked questions",
  },
  "/services/lawn-mowing": {
    title: "Lawn Mowing in Cicero, NY | Grass Crown Landscaping",
    description:
      "Weekly and bi-weekly lawn mowing in Cicero, NY and Central New York. Precision cuts, clean edging, and a spotless cleanup on every visit. Free estimates.",
    keywords:
      "lawn mowing Cicero NY, weekly lawn mowing, bi-weekly mowing Central New York",
    indexable: true,
    ogType: "website",
    ogImage: DEFAULT_OG_IMAGE,
    ogImageAlt: "Lawn mowing service in Cicero, NY by Grass Crown Landscaping",
  },
  "/services/seasonal-cleanups": {
    title: "Spring & Fall Yard Cleanup in Cicero, NY | Grass Crown",
    description:
      "Professional spring and fall yard cleanups in Cicero, NY and Central New York. Leaf removal, bed clearing, debris hauling, and a free estimate.",
    keywords:
      "spring cleanup Cicero NY, fall cleanup Central New York, leaf removal, bed clearing",
    indexable: true,
    ogType: "website",
    ogImage: DEFAULT_OG_IMAGE,
    ogImageAlt: "Spring and fall yard cleanup service in Cicero, NY",
  },
  "/services/mulch-installation": {
    title: "Mulch Installation in Cicero, NY | Grass Crown Landscaping",
    description:
      "Professional mulch installation in Cicero, NY and surrounding Central New York communities. Bed clearing, clean edging, premium dark mulch, and free estimates.",
    keywords:
      "mulch installation Cicero NY, mulch beds Central New York, tree mulch rings, premium dark mulch",
    indexable: true,
    ogType: "website",
    ogImage: DEFAULT_OG_IMAGE,
    ogImageAlt: "Mulch installation service in Cicero, NY by Grass Crown Landscaping",
  },
  "/landscaping-liverpool-ny": {
    title: "Landscaping & Lawn Care in Liverpool, NY | Grass Crown",
    description:
      "Landscaping and lawn care in Liverpool, NY — mowing, mulch, and seasonal cleanups from a licensed and insured local crew. Free estimates at (315) 663-8921.",
    keywords:
      "landscaping Liverpool NY, lawn mowing Liverpool NY, mulch installation Liverpool, seasonal cleanups Liverpool NY",
    indexable: true,
    ogType: "website",
    ogImage: DEFAULT_OG_IMAGE,
    ogImageAlt:
      "Landscaping and lawn care in Liverpool, NY by Grass Crown Landscaping",
  },
  "/booking": {
    title: "Book Lawn & Landscaping Service | Grass Crown Landscaping LLC",
    description:
      "Book your landscaping service online with Grass Crown Landscaping LLC in Cicero, NY. Choose your service, pick a date, and confirm your appointment.",
    keywords:
      "book lawn care Cicero NY, landscaping booking, schedule lawn mowing",
    indexable: true,
    ogType: "website",
    ogImage: DEFAULT_OG_IMAGE,
    ogImageAlt: "Book lawn and landscaping service in Cicero, NY",
  },
  "/booking/confirmation": {
    title: "Booking Confirmed | Grass Crown Landscaping LLC",
    description:
      "Your landscaping service booking with Grass Crown Landscaping LLC in Cicero, NY has been confirmed.",
    keywords: "booking confirmation, Grass Crown Landscaping LLC",
    indexable: false,
    ogType: "website",
    ogImage: DEFAULT_OG_IMAGE,
    ogImageAlt: "Booking confirmed with Grass Crown Landscaping LLC",
  },
  "/blog": {
    title:
      "Lawn Care & Landscaping Tips | Grass Crown Landscaping LLC — Cicero, NY",
    description:
      "Lawn care guidance, pricing breakdowns, and landscaping advice for homeowners in Cicero and Central New York from Grass Crown Landscaping LLC.",
    keywords:
      "lawn care tips Central NY, landscaping blog, Cicero NY lawn care",
    indexable: true,
    ogType: "website",
    ogImage: DEFAULT_OG_IMAGE,
    ogImageAlt: "Grass Crown Landscaping blog — lawn care and landscaping advice",
  },
};

blogPosts.forEach((post) => {
  routeSeo[`/blog/${post.slug}`] = {
    title: post.seoTitle,
    description: post.metaDescription,
    keywords: `${post.category}, lawn care Cicero NY, Central New York landscaping`,
    indexable: true,
    ogType: "article",
    ogImage: post.thumbnail,
    ogImageAlt: post.thumbnailAlt,
  };
});

export function resolveSeo(pathname: string): RouteSeo & { canonicalPath: string } {
  const normalized =
    pathname.length > 1 ? pathname.replace(/\/+$/, "") : pathname;
  const match = routeSeo[normalized];

  if (match) {
    return { ...match, canonicalPath: normalized };
  }

  return {
    title: "Page Not Found | Grass Crown Landscaping LLC",
    description:
      "The page you were looking for is no longer available. Explore lawn mowing, seasonal cleanups and landscaping services in Cicero, NY.",
    keywords: "Grass Crown Landscaping LLC, Cicero NY landscaping",
    indexable: false,
    ogType: "website",
    ogImage: DEFAULT_OG_IMAGE,
    ogImageAlt: "Grass Crown Landscaping LLC",
    canonicalPath: normalized,
  };
}