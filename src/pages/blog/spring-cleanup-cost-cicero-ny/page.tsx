import { useEffect } from "react";
import { Link } from "react-router-dom";
import Navbar from "@/components/feature/Navbar";
import Footer from "@/components/feature/Footer";
import JsonLd from "@/components/base/JsonLd";
import { blogPosts } from "@/pages/blog/data";

const post =
  blogPosts.find((p) => p.slug === "spring-cleanup-cost-cicero-ny") ??
  blogPosts[0];

const articleBody =
  "Spring cleanup cost in Cicero, NY depends on yard size, the condition left behind by winter, and which services you bundle together. What Affects Spring Cleanup Cost: the single biggest factor is yard size and how much debris accumulated over winter, with overgrown beds and heavy leaf layers driving the price up. The condition of existing beds, the type of mulch you choose, and how much edging needs to be redefined all add to the total. Average Prices in Cicero, NY: lawn dethatching typically runs $150 to $400 depending on lawn size, leaf removal ranges $100 to $300 for a standard lot, mulch installation runs $75 to $150 per cubic yard including labor, and bed edging costs $1 to $3 per linear foot. One-time versus seasonal package pricing: a one-time cleanup is a flat, all-inclusive visit, while a seasonal package bundles cleanup with ongoing maintenance and usually comes with a discount. Timing tips for Upstate New York lawns: early to mid spring, once the ground firms up and temperatures stabilize, is ideal, and waiting too long lets weeds get established and matted leaves smother new grass. FAQ covers when to schedule, whether dethatching is necessary, how much mulch is needed, and whether cleanup can be combined with other services.";

const blogPostSchema = {
  "@context": "https://schema.org",
  "@type": "BlogPosting",
  "headline": "Spring Cleanup Cost in Cicero, NY | 2026 Pricing Guide",
  "description":
    "How much does spring cleanup cost in Cicero, NY? We break down 2026 pricing for lawn dethatching, leaf removal, mulching, and bed edging from Grass Crown Landscaping LLC.",
  "datePublished": "2026-08-28",
  "dateModified": "2026-08-28",
  "author": {
    "@type": "Organization",
    "name": "Grass Crown Landscaping LLC"
  },
  "publisher": {
    "@type": "Organization",
    "name": "Grass Crown Landscaping LLC",
    "logo": {
      "@type": "ImageObject",
      "url": "https://storage.readdy-site.link/project_files/152b5778-0771-4840-a5b7-f59c07b1d273/9be7d9f8-ee58-4294-8cbd-5115a95fb9c2_compressed_logo_eb74d9f4-removebg-preview.webp"
    }
  },
  "mainEntityOfPage": {
    "@type": "WebPage",
    "@id": "https://grasscrownlandscaping.com/blog/spring-cleanup-cost-cicero-ny"
  },
  "image": post.thumbnail,
  "articleBody": articleBody,
  "inLanguage": "en-US"
};

const faqs = [
  {
    question: "When should I schedule my spring cleanup in Cicero?",
    answer:
      "Aim for early to mid spring — once the ground has firmed up and temperatures stay above freezing. This lets crews work without tearing up soft turf and gives your lawn a clean start before peak growth.",
  },
  {
    question: "Is dethatching really necessary every year?",
    answer:
      "Not every lawn needs annual dethatching. If you notice a thick mat of dead grass and debris blocking water and nutrients, it's worth it. Lighter thatch can often be handled with aeration instead.",
  },
  {
    question: "How much mulch do I need for my beds?",
    answer:
      "A good rule of thumb is 2–3 inches of fresh mulch across each bed. Most standard residential beds use 3–6 cubic yards total, but it varies with the size and number of your planting areas.",
  },
  {
    question: "Can spring cleanup be bundled with other services?",
    answer:
      "Yes. Most companies offer a seasonal package that combines spring cleanup with mowing, edging, and ongoing bed maintenance — usually at a better per-visit rate than booking each service separately.",
  },
];

export default function SpringCleanupCostCiceroNy() {
  useEffect(() => {
    const originalTitle = document.title;
    const meta = document.querySelector('meta[name="description"]');
    const originalDescription = meta ? meta.getAttribute("content") : "";

    document.title = post.seoTitle;
    if (meta) {
      meta.setAttribute("content", post.metaDescription);
    }

    return () => {
      document.title = originalTitle;
      if (meta) {
        meta.setAttribute("content", originalDescription ?? "");
      }
    };
  }, []);

  return (
    <div className="min-h-screen bg-background-50">
      <JsonLd data={blogPostSchema} />
      <Navbar />
      <main>
        <article>
          {/* Header */}
          <section className="pt-28 md:pt-36 pb-8 md:pb-10">
            <div className="container">
              <Link
                to="/blog"
                className="inline-flex items-center gap-2 text-sm text-foreground-400 hover:text-primary-500 transition-colors duration-200 cursor-pointer"
              >
                <i className="ri-arrow-left-line" />
                Back to Blog
              </Link>

              <div className="mt-6 max-w-3xl">
                <div className="flex items-center gap-3 mb-4">
                  <span className="text-[11px] font-cinzel tracking-wider uppercase text-primary-500 bg-primary-500/10 border border-primary-500/20 px-2 py-1">
                    {post.category}
                  </span>
                </div>
                <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold font-display leading-tight text-foreground-100 mb-6">
                  Spring Cleanup Cost in Cicero, NY
                </h1>
                <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-foreground-500">
                  <span className="flex items-center gap-2">
                    <i className="ri-calendar-line text-primary-500" />
                    {post.dateDisplay}
                  </span>
                  <span className="text-foreground-500/40">•</span>
                  <span className="flex items-center gap-2">
                    <i className="ri-time-line text-primary-500" />
                    {post.readTime}
                  </span>
                  <span className="text-foreground-500/40">•</span>
                  <span className="flex items-center gap-2">
                    <i className="ri-user-line text-primary-500" />
                    Grass Crown Landscaping LLC
                  </span>
                </div>
              </div>
            </div>
          </section>

          {/* Hero image */}
          <section className="pb-10 md:pb-14">
            <div className="container">
              <div className="photo-frame relative overflow-hidden">
                <img
                  src={post.thumbnail}
                  alt={post.thumbnailAlt}
                  title={`${post.title} — Grass Crown Landscaping`}
                  className="w-full h-56 md:h-80 lg:h-[420px] object-cover object-top"
                />
              </div>
            </div>
          </section>

          {/* Article body */}
          <section className="pb-16 md:pb-24">
            <div className="container">
              <div className="max-w-3xl">
                <p className="text-sm md:text-base text-foreground-300 leading-relaxed mb-6">
                  After a long Central New York winter, your lawn is usually a
                  mess — matted leaves, broken branches, compacted turf, and
                  beds that have seen better days. Spring cleanup is how you
                  reset it all, and if you&apos;re a homeowner in Cicero,
                  you&apos;re probably wondering what it&apos;s going to cost.
                  This guide breaks down realistic spring cleanup pricing for
                  2026 so you can plan ahead. For a look at the bigger picture
                  across every service, see our{" "}
                  <Link
                    to="/blog/landscaping-cost-guide-2026"
                    className="text-primary-500 hover:text-primary-400 transition-colors duration-200"
                  >
                    landscaping cost guide
                  </Link>
                  .
                </p>

                {/* H2: What Affects the Price */}
                <h2 className="text-2xl md:text-3xl font-bold font-display text-foreground-100 mt-12 mb-4">
                  What Affects Spring Cleanup Cost
                </h2>
                <div className="ornament-divider max-w-[180px] mb-6">
                  <span>◆</span>
                </div>
                <p className="text-sm md:text-base text-foreground-400 leading-relaxed mb-4">
                  Spring cleanup pricing isn&apos;t one-size-fits-all. A few key
                  factors push the number up or down:
                </p>
                <ul className="flex flex-col gap-2 mb-6 text-sm md:text-base text-foreground-400 leading-relaxed list-disc list-inside">
                  <li>
                    <strong className="text-foreground-200">
                      Yard size and debris load
                    </strong>{" "}
                    — a bigger yard with a heavy leaf layer takes longer than a
                    small, tidy lot.
                  </li>
                  <li>
                    <strong className="text-foreground-200">
                      Condition of existing beds
                    </strong>{" "}
                    — overgrown beds with weeds and old mulch need more prep
                    work.
                  </li>
                  <li>
                    <strong className="text-foreground-200">
                      Type of mulch
                    </strong>{" "}
                    — premium dyed mulch costs more per yard than standard
                    hardwood.
                  </li>
                  <li>
                    <strong className="text-foreground-200">
                      Edging and detail work
                    </strong>{" "}
                    — redefining crisp bed lines takes additional labor.
                  </li>
                </ul>
                <p className="text-sm md:text-base text-foreground-400 leading-relaxed mb-6">
                  The more winter left behind, the more work a crew has to do —
                  which is why an honest quote always starts with a look at
                  your specific property.
                </p>

                {/* H2: Average Prices */}
                <h2 className="text-2xl md:text-3xl font-bold font-display text-foreground-100 mt-12 mb-4">
                  Average Spring Cleanup Prices in Cicero, NY
                </h2>
                <div className="ornament-divider max-w-[180px] mb-6">
                  <span>◆</span>
                </div>
                <p className="text-sm md:text-base text-foreground-400 leading-relaxed mb-6">
                  Here are realistic 2026 ranges for the core spring cleanup
                  services across Onondaga County:
                </p>

                <div className="flex flex-col gap-3 mb-6">
                  <div className="p-5 bg-background-100/50 border border-background-300/30 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                    <div>
                      <h3 className="text-base font-semibold font-display text-foreground-100">
                        Lawn Dethatching
                      </h3>
                      <p className="text-sm text-foreground-400">
                        Removes built-up thatch so water and nutrients reach the roots
                      </p>
                    </div>
                    <span className="text-lg font-bold text-gold-gradient whitespace-nowrap">
                      $150 – $400
                    </span>
                  </div>
                  <div className="p-5 bg-background-100/50 border border-background-300/30 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                    <div>
                      <h3 className="text-base font-semibold font-display text-foreground-100">
                        Leaf Removal
                      </h3>
                      <p className="text-sm text-foreground-400">
                        Clears leaves and debris from the lawn and beds
                      </p>
                    </div>
                    <span className="text-lg font-bold text-gold-gradient whitespace-nowrap">
                      $100 – $300
                    </span>
                  </div>
                  <div className="p-5 bg-background-100/50 border border-background-300/30 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                    <div>
                      <h3 className="text-base font-semibold font-display text-foreground-100">
                        Mulch Installation
                      </h3>
                      <p className="text-sm text-foreground-400">
                        Fresh mulch spread across planting beds (per cubic yard, with labor)
                      </p>
                    </div>
                    <span className="text-lg font-bold text-gold-gradient whitespace-nowrap">
                      $75 – $150 / yard
                    </span>
                  </div>
                  <div className="p-5 bg-background-100/50 border border-background-300/30 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                    <div>
                      <h3 className="text-base font-semibold font-display text-foreground-100">
                        Bed Edging
                      </h3>
                      <p className="text-sm text-foreground-400">
                        Crisp, redefined borders along beds and walkways
                      </p>
                    </div>
                    <span className="text-lg font-bold text-gold-gradient whitespace-nowrap">
                      $1 – $3 / linear ft
                    </span>
                  </div>
                </div>

                <p className="text-sm md:text-base text-foreground-400 leading-relaxed mb-6">
                  Most homeowners bundle two or more of these together, which
                  is both more efficient for the crew and more cost-effective
                  for you than booking each piece separately.
                </p>

                {/* H2: One-time vs Seasonal */}
                <h2 className="text-2xl md:text-3xl font-bold font-display text-foreground-100 mt-12 mb-4">
                  One-Time vs Seasonal Package Pricing
                </h2>
                <div className="ornament-divider max-w-[180px] mb-6">
                  <span>◆</span>
                </div>
                <p className="text-sm md:text-base text-foreground-400 leading-relaxed mb-4">
                  A{" "}
                  <strong className="text-foreground-200">
                    one-time spring cleanup
                  </strong>{" "}
                  is exactly that — a single, all-inclusive visit to reset your
                  property. You pay a flat rate, the crew does the work, and
                  that&apos;s the end of it. It&apos;s a great fit if you
                  handle the rest of the season yourself.
                </p>
                <p className="text-sm md:text-base text-foreground-400 leading-relaxed mb-4">
                  A{" "}
                  <strong className="text-foreground-200">
                    seasonal package
                  </strong>{" "}
                  bundles spring cleanup with ongoing maintenance — mowing,
                  bed upkeep, and periodic touch-ups through fall. Because
                  you&apos;re committing to a full season, most companies apply
                  a discount to the per-visit rate, which usually makes it the
                  better long-term value if you want a consistently clean yard
                  all year.
                </p>
                <p className="text-sm md:text-base text-foreground-400 leading-relaxed mb-6">
                  Which is right for you comes down to how hands-on you want to
                  be. One-time gives you a fresh start; a package hands the
                  whole season off to a professional.
                </p>

                {/* H2: Timing Tips */}
                <h2 className="text-2xl md:text-3xl font-bold font-display text-foreground-100 mt-12 mb-4">
                  Timing Tips for Upstate New York Lawns
                </h2>
                <div className="ornament-divider max-w-[180px] mb-6">
                  <span>◆</span>
                </div>
                <p className="text-sm md:text-base text-foreground-400 leading-relaxed mb-4">
                  In Cicero and the surrounding Central New York area, timing is
                  everything when it comes to spring cleanup. The sweet spot is
                  usually{" "}
                  <strong className="text-foreground-200">
                    early to mid spring
                  </strong>{" "}
                  — after the ground has firmed up from the thaw but before the
                  grass kicks into its first big growth surge.
                </p>
                <p className="text-sm md:text-base text-foreground-400 leading-relaxed mb-4">
                  Working on soggy, soft turf can tear up the lawn and leave
                  ruts, so it&apos;s worth waiting for the soil to dry out a
                  bit. On the flip side, waiting too long lets weeds get
                  established and lets matted leaves smother new grass before
                  it can get sunlight.
                </p>
                <p className="text-sm md:text-base text-foreground-400 leading-relaxed mb-6">
                  Scheduling early also means you&apos;re on the calendar
                  before the spring rush — a big deal in a short-season climate
                  where every landscaping company in Onondaga County fills up
                  fast once the weather turns.
                </p>

                {/* H2: FAQ */}
                <h2 className="text-2xl md:text-3xl font-bold font-display text-foreground-100 mt-12 mb-4">
                  FAQ
                </h2>
                <div className="ornament-divider max-w-[180px] mb-8">
                  <span>◆</span>
                </div>
                <div className="flex flex-col gap-4 mb-8">
                  {faqs.map((faq) => (
                    <div
                      key={faq.question}
                      className="p-5 md:p-6 bg-background-100/50 border border-background-300/30"
                    >
                      <h3 className="text-base md:text-lg font-semibold font-display text-primary-500 mb-2">
                        {faq.question}
                      </h3>
                      <p className="text-sm text-foreground-400 leading-relaxed">
                        {faq.answer}
                      </p>
                    </div>
                  ))}
                </div>

                {/* CTA */}
                <div className="p-6 md:p-8 bg-primary-500/5 border border-primary-500/15 mt-8">
                  <h3 className="text-lg md:text-xl font-semibold font-display text-foreground-100 mb-3">
                    Ready for a fresh start this spring?
                  </h3>
                  <p className="text-sm text-foreground-400 leading-relaxed mb-5">
                    Get a free, no-obligation estimate tailored to your Cicero
                    property and schedule.{" "}
                    <Link
                      to="/#services"
                      className="text-primary-500 hover:text-primary-400 transition-colors duration-200"
                    >
                      See our full list of services
                    </Link>{" "}
                    to learn what we can handle.
                  </p>
                  <div className="flex flex-col sm:flex-row gap-3">
                    <Link to="/estimate" className="btn-gold">
                      Request Free Estimate
                    </Link>
                    <Link to="/booking" className="btn-gold-outline">
                      Book Now
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </article>
      </main>
      <Footer />
    </div>
  );
}