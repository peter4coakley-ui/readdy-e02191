import { useEffect } from "react";
import { Link } from "react-router-dom";
import Navbar from "@/components/feature/Navbar";
import Footer from "@/components/feature/Footer";
import JsonLd from "@/components/base/JsonLd";
import { blogPosts } from "@/pages/blog/data";

const post =
  blogPosts.find((p) => p.slug === "lawn-mowing-cost-cicero-ny") ?? blogPosts[0];

const articleBody =
  "Lawn mowing cost in Cicero, NY depends on how often you schedule, the size and terrain of your yard, and which extras you add on. Typical Lawn Mowing Costs in Cicero, NY: weekly mowing runs $35 to $50 per visit, bi-weekly runs $45 to $60 per visit, and one-time cuts start around $60 and can exceed $100 for larger or overgrown lots. Most companies in Central New York offer a slight per-visit discount when you sign a seasonal contract. What Affects the Price: Yard size and terrain is the biggest driver, with a flat quarter-acre lot costing far less than a hilly or obstacle-heavy property. Service extras like edging, trimming, and blowing typically add $15 to $40 per visit. Season length matters because mowing runs roughly late April through early November in Onondaga County, and the number of cuts in that window shapes a full-season price. Weekly vs Bi-Weekly Scheduling: weekly keeps a lawn looking crisp and avoids overgrowth penalties, while bi-weekly costs less per month but risks taller grass, clumping, and stress during peak growth. How to Choose a Lawn Care Company in Cicero: look for licensed and insured local providers, ask for a written quote, confirm what is included in each visit, and check reviews from neighbors. FAQ covers how often to mow, per-cut versus seasonal contracts, one-time event mowing, and what a standard visit includes.";

const blogPostSchema = {
  "@context": "https://schema.org",
  "@type": "BlogPosting",
  "headline": "Lawn Mowing Cost in Cicero, NY | 2026 Pricing Guide",
  "description":
    "What does professional lawn mowing cost in Cicero, NY in 2026? Grass Crown breaks down weekly, bi-weekly, and seasonal pricing.",
  "datePublished": "2026-08-21",
  "dateModified": "2026-08-21",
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
    "@id": "https://grasscrownlandscaping.com/blog/lawn-mowing-cost-cicero-ny"
  },
  "image": post.thumbnail,
  "articleBody": articleBody,
  "inLanguage": "en-US"
};

const faqs = [
  {
    question: "How often should I mow my lawn in Cicero?",
    answer:
      "During the peak growing season (May through September), weekly mowing keeps your lawn healthy and prevents overgrowth. Every 7–10 days is ideal for cool-season grasses common in Central New York.",
  },
  {
    question: "Is it cheaper to pay per cut or sign a seasonal contract?",
    answer:
      "A seasonal contract almost always wins. Most companies apply a small per-visit discount to weekly or bi-weekly contracts, and you lock in consistent service without worrying about schedule gaps.",
  },
  {
    question: "Do you offer one-time mowing before an event?",
    answer:
      "Yes. One-time mowing and cleanup visits are available for parties, open houses, and holidays. Expect to pay a bit more per visit than a recurring customer since there's no ongoing commitment.",
  },
  {
    question: "What is included in a standard mowing visit?",
    answer:
      "A standard visit includes mowing, trimming around edges and obstacles, and blowing off walkways and driveways. Edging and detailed cleanup are often available as add-ons.",
  },
];

export default function LawnMowingCostCiceroNy() {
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
                  Lawn Mowing Cost in Cicero, NY | 2026 Pricing Guide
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
                  If you&apos;re a homeowner in Cicero, NY, one of the first
                  questions you&apos;ll ask is simple: how much does lawn mowing
                  actually cost? The honest answer is that it depends — on how
                  often you want service, the size of your yard, and what&apos;s
                  included in each visit. This guide breaks down realistic lawn
                  mowing costs for Cicero and Central New York in 2026 so you
                  can budget with confidence. For a broader look at every
                  landscaping service, see our full{" "}
                  <Link
                    to="/blog/landscaping-cost-guide-2026"
                    className="text-primary-500 hover:text-primary-400 transition-colors duration-200"
                  >
                    landscaping cost guide
                  </Link>
                  .
                </p>

                {/* H2: Typical Costs */}
                <h2 className="text-2xl md:text-3xl font-bold font-display text-foreground-100 mt-12 mb-4">
                  Typical Lawn Mowing Costs in Cicero, NY
                </h2>
                <div className="ornament-divider max-w-[180px] mb-6">
                  <span>◆</span>
                </div>
                <p className="text-sm md:text-base text-foreground-400 leading-relaxed mb-6">
                  Pricing across Onondaga County stays fairly consistent, though
                  it shifts based on how frequently you schedule. Here&apos;s a
                  realistic range for a standard residential lot in 2026:
                </p>

                <div className="flex flex-col gap-3 mb-6">
                  <div className="p-5 bg-background-100/50 border border-background-300/30 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                    <div>
                      <h3 className="text-base font-semibold font-display text-foreground-100">
                        Weekly Mowing
                      </h3>
                      <p className="text-sm text-foreground-400">
                        The most consistent option, ideal for a crisp lawn all season
                      </p>
                    </div>
                    <span className="text-lg font-bold text-gold-gradient whitespace-nowrap">
                      $35 – $50 / visit
                    </span>
                  </div>
                  <div className="p-5 bg-background-100/50 border border-background-300/30 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                    <div>
                      <h3 className="text-base font-semibold font-display text-foreground-100">
                        Bi-Weekly Mowing
                      </h3>
                      <p className="text-sm text-foreground-400">
                        Every other week — less frequent, slightly higher per cut
                      </p>
                    </div>
                    <span className="text-lg font-bold text-gold-gradient whitespace-nowrap">
                      $45 – $60 / visit
                    </span>
                  </div>
                  <div className="p-5 bg-background-100/50 border border-background-300/30 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                    <div>
                      <h3 className="text-base font-semibold font-display text-foreground-100">
                        One-Time Cut
                      </h3>
                      <p className="text-sm text-foreground-400">
                        For a single visit, event prep, or an overgrown cleanup
                      </p>
                    </div>
                    <span className="text-lg font-bold text-gold-gradient whitespace-nowrap">
                      $60 – $100+ / visit
                    </span>
                  </div>
                </div>

                <p className="text-sm md:text-base text-foreground-400 leading-relaxed mb-6">
                  These figures reflect a typical quarter- to half-acre
                  residential lawn. Larger lots, steep slopes, or properties
                  with extensive landscaping will land higher, while flat,
                  open yards may come in at the lower end.
                </p>

                {/* H2: What Affects the Price */}
                <h2 className="text-2xl md:text-3xl font-bold font-display text-foreground-100 mt-12 mb-4">
                  What Affects the Price
                </h2>
                <div className="ornament-divider max-w-[180px] mb-6">
                  <span>◆</span>
                </div>

                <h3 className="text-lg md:text-xl font-semibold font-display text-gold-gradient mt-8 mb-3">
                  Yard Size &amp; Terrain
                </h3>
                <p className="text-sm md:text-base text-foreground-400 leading-relaxed mb-6">
                  Size is the single biggest driver of mowing cost. A flat,
                  open quarter-acre lot mows quickly, while a hilly two-acre
                  property takes far more time, fuel, and care. Obstacles like
                  trees, beds, fences, and retaining walls also add to the
                  per-visit time because the mower has to work around them
                  rather than cruise in straight lines.
                </p>

                <h3 className="text-lg md:text-xl font-semibold font-display text-gold-gradient mt-8 mb-3">
                  Service Extras
                </h3>
                <p className="text-sm md:text-base text-foreground-400 leading-relaxed mb-6">
                  A basic mow covers cutting the grass. Most homeowners also
                  want{" "}
                  <strong className="text-foreground-200">
                    edging, trimming, and blowing
                  </strong>{" "}
                  to finish the look — clean lines along walkways, trimmed grass
                  around obstacles, and clippings cleared from hard surfaces.
                  These extras typically add $15 to $40 per visit depending on
                  the property.
                </p>

                <h3 className="text-lg md:text-xl font-semibold font-display text-gold-gradient mt-8 mb-3">
                  Season Length
                </h3>
                <p className="text-sm md:text-base text-foreground-400 leading-relaxed mb-6">
                  In Onondaga County, the mowing season runs roughly late April
                  through early November. That&apos;s about 26 to 28 weeks of
                  cutting, but growth isn&apos;t even — cool-season grasses grow
                  fastest in May, June, and September, and slow way down in the
                  heat of midsummer. A full-season contract factors in that
                  natural rhythm, so you&apos;re not overpaying for slow-growth
                  weeks.
                </p>

                {/* H2: Weekly vs Bi-Weekly */}
                <h2 className="text-2xl md:text-3xl font-bold font-display text-foreground-100 mt-12 mb-4">
                  Weekly vs Bi-Weekly Scheduling: Which Saves More
                </h2>
                <div className="ornament-divider max-w-[180px] mb-6">
                  <span>◆</span>
                </div>
                <p className="text-sm md:text-base text-foreground-400 leading-relaxed mb-4">
                  On paper, bi-weekly mowing costs less each month — you&apos;re
                  paying for roughly half as many visits. But the real math
                  isn&apos;t that simple.
                </p>
                <p className="text-sm md:text-base text-foreground-400 leading-relaxed mb-4">
                  Weekly mowing keeps your grass at a healthy, consistent
                  height, avoids scalping, and means clippings stay fine enough
                  to mulch back into the lawn. It also locks in a lower
                  per-visit rate through most seasonal contracts.
                </p>
                <p className="text-sm md:text-base text-foreground-400 leading-relaxed mb-6">
                  Bi-weekly mowing risks letting grass grow too tall between
                  visits, especially during spring and fall growth surges. Tall
                  grass clumps, stresses the turf, and can take longer to cut —
                  which is why the per-visit price is higher. For most
                  homeowners who care about a neat yard, weekly is the better
                  long-term value. If you&apos;re on a tight budget, bi-weekly
                  still beats letting it go completely.
                </p>

                {/* H2: How to Choose */}
                <h2 className="text-2xl md:text-3xl font-bold font-display text-foreground-100 mt-12 mb-4">
                  How to Choose a Lawn Care Company in Cicero
                </h2>
                <div className="ornament-divider max-w-[180px] mb-6">
                  <span>◆</span>
                </div>
                <p className="text-sm md:text-base text-foreground-400 leading-relaxed mb-4">
                  Not all lawn care companies are the same. Here&apos;s what to
                  look for when choosing a provider in the Cicero area:
                </p>
                <ul className="flex flex-col gap-2 mb-6 text-sm md:text-base text-foreground-400 leading-relaxed list-disc list-inside">
                  <li>
                    <strong className="text-foreground-200">
                      Licensed and insured
                    </strong>{" "}
                    — protect yourself against property damage or liability.
                  </li>
                  <li>
                    <strong className="text-foreground-200">
                      Local reputation
                    </strong>{" "}
                    — check reviews from nearby neighbors in Cicero, North
                    Syracuse, and Clay.
                  </li>
                  <li>
                    <strong className="text-foreground-200">
                      A written quote
                    </strong>{" "}
                    — a professional provides a clear, itemized estimate up
                    front.
                  </li>
                  <li>
                    <strong className="text-foreground-200">
                      Clear inclusions
                    </strong>{" "}
                    — know exactly whether edging, trimming, and cleanup are
                    bundled or extra.
                  </li>
                </ul>
                <p className="text-sm md:text-base text-foreground-400 leading-relaxed mb-6">
                  At Grass Crown Landscaping, we&apos;re proud to serve the
                  Cicero community with dependable, detail-driven lawn care.
                  Take a look at our{" "}
                  <Link
                    to="/#services"
                    className="text-primary-500 hover:text-primary-400 transition-colors duration-200"
                  >
                    full list of services
                  </Link>{" "}
                  or{" "}
                  <Link
                    to="/#gallery"
                    className="text-primary-500 hover:text-primary-400 transition-colors duration-200"
                  >
                    browse our recent work
                  </Link>{" "}
                  to see the quality we bring to every property.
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
                    Ready to hand off the mowing?
                  </h3>
                  <p className="text-sm text-foreground-400 leading-relaxed mb-5">
                    Get a free, no-obligation estimate tailored to your Cicero
                    property and schedule.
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