import { useEffect } from "react";
import { Link } from "react-router-dom";
import Navbar from "@/components/feature/Navbar";
import Footer from "@/components/feature/Footer";
import JsonLd from "@/components/base/JsonLd";
import { blogPosts } from "@/pages/blog/data";

const post =
  blogPosts.find((p) => p.slug === "how-much-mulch-do-i-need") ?? blogPosts[0];

const articleBody =
  "How much mulch do I need is one of the most common questions Central New York homeowners ask before refreshing their garden beds. Mulch matters because it locks moisture into the soil, smothers weeds, moderates soil temperature through the swings of an Upstate New York season, and gives a property instant curb appeal. To calculate how much mulch you need, measure the length and width of each bed in feet, multiply to get square feet, then divide by 324 times the depth in inches to get cubic yards. As a rule of thumb, one cubic yard covers about 100 square feet at three inches deep. The right depth is two to three inches on established beds and three to four inches on new beds, keeping mulch a couple of inches away from trunks and stems. Best mulch types for Central NY include shredded hardwood, cedar, and dyed mulch, each offering different longevity and appearance. Apply mulch in mid to late spring once the soil has warmed, and refresh it each spring or fall. Common mistakes include building a mulch volcano around trees, piling it too deep, and using fresh wood chips that tie up nitrogen. Grass Crown Landscaping offers professional mulch installation, delivering material and spreading it at the correct depth for a clean, weed-resistant finish.";

const blogPostSchema = {
  "@context": "https://schema.org",
  "@type": "BlogPosting",
  "headline":
    "How Much Mulch Do I Need? A Central NY Homeowner's Guide",
  "description":
    "Learn how to calculate how much mulch your flower beds need, the best time to mulch in Central NY, and the right depth for healthy plants.",
  "datePublished": "2026-10-06",
  "dateModified": "2026-10-06",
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
    "@id": "https://grasscrownlandscaping.com/blog/how-much-mulch-do-i-need"
  },
  "image": post.thumbnail,
  "articleBody": articleBody,
  "inLanguage": "en-US"
};

const faqs = [
  {
    question: "How much mulch do I need for 100 square feet?",
    answer:
      "For 100 square feet, you need about one cubic yard at a 3-inch depth. At 2 inches deep, the same 100 square feet takes roughly two-thirds of a cubic yard. A simple rule of thumb: one cubic yard covers about 100 square feet at three inches deep.",
  },
  {
    question: "How deep should mulch be?",
    answer:
      "Aim for 2–3 inches on established beds and 3–4 inches on new or bare beds. Any deeper than 4 inches can suffocate roots and hold too much moisture. Always keep mulch a couple of inches away from tree trunks and plant stems to prevent rot.",
  },
  {
    question: "When is the best time to mulch in Central NY?",
    answer:
      "Mid to late spring is ideal — once the soil has warmed but before summer weeds take hold. A fall refresh also works well after leaf cleanup, topping beds off before winter to protect roots through freeze-thaw cycles.",
  },
  {
    question: "Should I remove old mulch before adding new mulch?",
    answer:
      "Usually no. Lightly rake the old layer to loosen it, then top it up. If the old mulch has compacted into a mat more than 4 inches deep, remove some of it first so you don't smother plant roots.",
  },
];

export default function HowMuchMulchDoINeed() {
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
                  How Much Mulch Do I Need? A Central NY Homeowner&apos;s Guide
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
                  If you&apos;re getting ready to refresh the beds around your
                  Cicero, NY home, one question comes up every single time: how
                  much mulch do I actually need? Buy too little and you&apos;re
                  making a second trip to the garden center. Buy too much and
                  you&apos;ve got a pile sitting on your driveway for weeks. This
                  guide walks you through the math, the right depth, and the best
                  timing for Central New York so you can mulch with confidence.
                  For a full cost breakdown, see our{" "}
                  <Link
                    to="/blog/mulch-installation-cost-cicero-ny"
                    className="text-primary-500 hover:text-primary-400 transition-colors duration-200"
                  >
                    mulch installation cost guide
                  </Link>
                  .
                </p>

                {/* H2: Why mulch matters */}
                <h2 className="text-2xl md:text-3xl font-bold font-display text-foreground-100 mt-12 mb-4">
                  Why Mulch Matters
                </h2>
                <div className="ornament-divider max-w-[180px] mb-6">
                  <span>◆</span>
                </div>
                <p className="text-sm md:text-base text-foreground-400 leading-relaxed mb-4">
                  Mulch is one of the highest-value things you can do for your
                  landscape, and it does four jobs at once:
                </p>
                <ul className="flex flex-col gap-2 mb-6 text-sm md:text-base text-foreground-400 leading-relaxed list-disc list-inside">
                  <li>
                    <strong className="text-foreground-200">
                      Retains moisture
                    </strong>{" "}
                    — a 3-inch layer dramatically reduces evaporation, so beds
                    stay hydrated through hot, dry stretches.
                  </li>
                  <li>
                    <strong className="text-foreground-200">
                      Controls weeds
                    </strong>{" "}
                    — by blocking light, mulch starves weed seeds before they
                    can sprout.
                  </li>
                  <li>
                    <strong className="text-foreground-200">
                      Regulates soil temperature
                    </strong>{" "}
                    — it keeps roots cooler in summer and warmer through the
                    freeze-thaw cycles of an Upstate New York winter.
                  </li>
                  <li>
                    <strong className="text-foreground-200">
                      Boosts curb appeal
                    </strong>{" "}
                    — a crisp, freshly mulched bed is the fastest way to make a
                    whole property look cared for.
                  </li>
                </ul>

                {/* H2: How to calculate */}
                <h2 className="text-2xl md:text-3xl font-bold font-display text-foreground-100 mt-12 mb-4">
                  How to Calculate How Much Mulch You Need
                </h2>
                <div className="ornament-divider max-w-[180px] mb-6">
                  <span>◆</span>
                </div>
                <p className="text-sm md:text-base text-foreground-400 leading-relaxed mb-4">
                  Mulch is sold by the cubic yard, so the goal is to figure out
                  how many cubic yards your beds need. Here&apos;s the simple
                  two-step method:
                </p>
                <div className="p-5 md:p-6 bg-background-100/50 border border-background-300/30 mb-6">
                  <p className="text-sm md:text-base text-foreground-300 leading-relaxed mb-3">
                    <strong className="text-primary-500">Step 1 — Find your square footage.</strong>{" "}
                    For each bed, measure the length and width in feet, then
                    multiply them together. Add up every bed to get your total
                    square footage.
                  </p>
                  <p className="text-sm md:text-base text-foreground-300 leading-relaxed">
                    <strong className="text-primary-500">Step 2 — Convert to cubic yards.</strong>{" "}
                    Multiply total square feet by the depth in inches, then
                    divide by 324. For example: 400 sq ft × 3 inches ÷ 324 ≈ 3.7
                    cubic yards (round up to 4).
                  </p>
                </div>
                <p className="text-sm md:text-base text-foreground-400 leading-relaxed mb-6">
                  <strong className="text-foreground-200">
                    The rule of thumb:
                  </strong>{" "}
                  one cubic yard covers about 100 square feet at three inches
                  deep. So a 300-square-foot bed needs roughly 3 cubic yards. If
                  your beds are irregular or curved, don&apos;t stress about
                  being exact — always round up by about 10% to account for
                  settling and uneven ground.
                </p>

                {/* H2: The right depth */}
                <h2 className="text-2xl md:text-3xl font-bold font-display text-foreground-100 mt-12 mb-4">
                  The Right Mulch Depth
                </h2>
                <div className="ornament-divider max-w-[180px] mb-6">
                  <span>◆</span>
                </div>
                <div className="flex flex-col gap-3 mb-6">
                  <div className="p-5 bg-background-100/50 border border-background-300/30">
                    <h3 className="text-base font-semibold font-display text-gold-gradient mb-1">
                      Established Beds: 2–3 Inches
                    </h3>
                    <p className="text-sm text-foreground-400 leading-relaxed">
                      Beds that already have mulch just need a top-off of 2–3
                      inches to look fresh and keep doing their job.
                    </p>
                  </div>
                  <div className="p-5 bg-background-100/50 border border-background-300/30">
                    <h3 className="text-base font-semibold font-display text-gold-gradient mb-1">
                      New or Bare Beds: 3–4 Inches
                    </h3>
                    <p className="text-sm text-foreground-400 leading-relaxed">
                      Starting from bare soil, build up to 3–4 inches to suppress
                      weeds and lock in moisture from the start.
                    </p>
                  </div>
                </div>
                <p className="text-sm md:text-base text-foreground-400 leading-relaxed mb-6">
                  Whatever the depth, keep mulch a couple of inches away from
                  tree trunks and plant stems. Piling it against the bark traps
                  moisture and invites rot and pests — the classic mulching sin
                  known as the &ldquo;mulch volcano.&rdquo;
                </p>

                {/* H2: Best mulch types */}
                <h2 className="text-2xl md:text-3xl font-bold font-display text-foreground-100 mt-12 mb-4">
                  Best Mulch Types for Central New York
                </h2>
                <div className="ornament-divider max-w-[180px] mb-6">
                  <span>◆</span>
                </div>
                <p className="text-sm md:text-base text-foreground-400 leading-relaxed mb-4">
                  Central New York&apos;s wet springs and freeze-thaw winters
                  reward mulch that holds up well. These three are the most
                  popular choices:
                </p>
                <ul className="flex flex-col gap-2 mb-6 text-sm md:text-base text-foreground-400 leading-relaxed list-disc list-inside">
                  <li>
                    <strong className="text-foreground-200">
                      Shredded hardwood
                    </strong>{" "}
                    — knits together into a mat that resists washing away, great
                    for sloped beds. Lasts 1–2 seasons.
                  </li>
                  <li>
                    <strong className="text-foreground-200">Cedar</strong> — 
                    naturally repels insects, breaks down slowly, and looks
                    rich. Longer-lasting and slightly pricier.
                  </li>
                  <li>
                    <strong className="text-foreground-200">
                      Dyed mulch
                    </strong>{" "}
                    — held its color through a full season and holds up well to
                    rain, though it&apos;s a decorative rather than soil-building
                    choice.
                  </li>
                </ul>
                <p className="text-sm md:text-base text-foreground-400 leading-relaxed mb-6">
                  Avoid fresh wood chips straight from a tree service — as they
                  decompose they pull nitrogen from the soil, which can starve
                  nearby plants.
                </p>

                {/* H2: When to apply */}
                <h2 className="text-2xl md:text-3xl font-bold font-display text-foreground-100 mt-12 mb-4">
                  When to Apply and Refresh Mulch
                </h2>
                <div className="ornament-divider max-w-[180px] mb-6">
                  <span>◆</span>
                </div>
                <p className="text-sm md:text-base text-foreground-400 leading-relaxed mb-4">
                  In Central New York, mid to late spring is the sweet spot —
                  the soil has warmed up, plants are actively growing, and
                  you&apos;re ahead of the summer weed flush. Applying too early
                  traps cold, wet soil and slows growth.
                </p>
                <p className="text-sm md:text-base text-foreground-400 leading-relaxed mb-6">
                  A light fall refresh is also smart. After your leaves are
                  cleaned up, topping beds off before winter helps insulate
                  roots and keeps beds looking tidy through the snow. Plan on a
                  full refresh each spring and a top-off in fall. For the full
                  seasonal rundown, see our{" "}
                  <Link
                    to="/blog/fall-lawn-care-checklist-cny"
                    className="text-primary-500 hover:text-primary-400 transition-colors duration-200"
                  >
                    fall lawn care checklist
                  </Link>
                  .
                </p>

                {/* H2: Common mistakes */}
                <h2 className="text-2xl md:text-3xl font-bold font-display text-foreground-100 mt-12 mb-4">
                  Common Mulching Mistakes to Avoid
                </h2>
                <div className="ornament-divider max-w-[180px] mb-6">
                  <span>◆</span>
                </div>
                <ul className="flex flex-col gap-2 mb-6 text-sm md:text-base text-foreground-400 leading-relaxed list-disc list-inside">
                  <li>
                    <strong className="text-foreground-200">
                      The mulch volcano
                    </strong>{" "}
                    — mounding mulch against a trunk holds moisture and heat
                    against the bark, inviting rot and pests. Keep it flat and
                    pulled back 2–3 inches.
                  </li>
                  <li>
                    <strong className="text-foreground-200">Too much depth</strong>{" "}
                    — more than 4 inches suffocates roots, blocks water, and can
                    actually encourage weeds that root in the mulch itself.
                  </li>
                  <li>
                    <strong className="text-foreground-200">
                      Mulching too early
                    </strong>{" "}
                    — before the soil warms, it traps cold and damp and delays
                    plant growth.
                  </li>
                  <li>
                    <strong className="text-foreground-200">
                      Forgetting the edges
                    </strong>{" "}
                    — a crisp, defined edge keeps mulch from spilling onto the
                    lawn and makes the whole bed look sharper.
                  </li>
                </ul>

                {/* H2: Pro service */}
                <h2 className="text-2xl md:text-3xl font-bold font-display text-foreground-100 mt-12 mb-4">
                  When to Call a Professional
                </h2>
                <div className="ornament-divider max-w-[180px] mb-6">
                  <span>◆</span>
                </div>
                <p className="text-sm md:text-base text-foreground-400 leading-relaxed mb-6">
                  If you&apos;ve got a handful of small beds, mulching is
                  absolutely a DIY job. But once you&apos;re looking at multiple
                  cubic yards, a big pile on the driveway, and a full weekend of
                  wheelbarrowing, professional installation quickly starts to
                  make sense. At{" "}
                  <strong className="text-foreground-200">
                    Grass Crown Landscaping
                  </strong>
                  , we handle the whole thing — measuring your beds, sourcing
                  quality material, delivering it, and spreading it at the
                  correct depth with clean, sharp edges. No mess left behind, no
                  guesswork, and the right amount of mulch every time. Explore
                  our{" "}
                  <Link
                    to="/#services"
                    className="text-primary-500 hover:text-primary-400 transition-colors duration-200"
                  >
                    full range of services
                  </Link>{" "}
                  or{" "}
                  <Link
                    to="/#about"
                    className="text-primary-500 hover:text-primary-400 transition-colors duration-200"
                  >
                    learn more about our crew
                  </Link>
                  .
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
                    Want your beds mulched the right way?
                  </h3>
                  <p className="text-sm text-foreground-400 leading-relaxed mb-5">
                    Get a free, no-obligation estimate for professional mulch
                    installation on your Cicero property.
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