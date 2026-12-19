import { useEffect } from "react";
import { Link } from "react-router-dom";
import Navbar from "@/components/feature/Navbar";
import Footer from "@/components/feature/Footer";
import JsonLd from "@/components/base/JsonLd";
import { blogPosts } from "@/pages/blog/data";

const post = blogPosts[0];

const articleBody =
  "Landscaping is one of the best investments you can make in your property, but nailing down what it should cost can feel like guesswork. Prices vary depending on the size of your yard, the scope of work, and the materials involved. This guide breaks down realistic landscaping costs for 2026 so you can plan with confidence and avoid surprise bills. What Affects Landscaping Prices? No two properties are the same. Yard size, project scope, materials, labor, and location all move the needle. Yard size is the single largest driver; most lawn care companies price per visit based on lot size. Project scope determines whether you are paying for a simple mow or a full redesign. Materials matter, with pine mulch costing far less than premium hardwood or river rock, and natural stone pavers costing more than poured concrete. Skilled labor runs on experience and season, with peak spring and fall demand carrying a premium. Location also matters, with urban and coastal markets paying more than rural areas. Typical Landscaping Costs by Service. Lawn care: routine mowing runs $35 to $75 per visit, with full-service maintenance packages between $120 and $300 per month. Planting and sod: new sod averages $1 to $2 per square foot installed, planting beds $300 to $1,500, and mulch $40 to $80 per cubic yard. Hardscaping: paver patios $15 to $30 per square foot, retaining walls $25 to $50, and walkways $10 to $25. Irrigation: a sprinkler system averages $2,500 to $5,000. Outdoor lighting: $150 to $350 per fixture, with complete systems between $2,000 and $4,500. Small vs Large Landscaping Projects: Budget Expectations. Small, focused projects can often be completed for under $1,000. Mid-range projects typically fall between $3,000 and $10,000. Large full-property transformations routinely exceed $15,000 and can climb past $30,000. How to Get an Accurate Landscaping Estimate. Start with a property walkthrough, share as much detail as possible, ask for a written itemized quote, and compare two or three providers. FAQ: How much does basic lawn mowing cost? Most residential lawns cost between $35 and $75 per visit. Is landscaping worth the investment? Yes, well-maintained landscaping boosts property value and curb appeal. How do I know if I am getting a fair price? Get itemized quotes and compare scope. When is the best time to book landscaping? Spring and fall fill up fast; booking in late summer or early winter often secures better availability.";

const blogPostSchema = {
  "@context": "https://schema.org",
  "@type": "BlogPosting",
  "headline": "How Much Does Landscaping Cost in 2026? A Full Pricing Guide",
  "description":
    "Wondering what landscaping costs in 2026? We break down prices for lawn care, hardscaping, planting, and maintenance so you can budget with confidence.",
  "datePublished": "2026-08-14",
  "dateModified": "2026-08-14",
  "author": {
    "@type": "Organization",
    "name": "Grass Crown Landscaping"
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
    "@id": "https://grasscrownlandscaping.com/blog/landscaping-cost-guide-2026"
  },
  "image": post.thumbnail,
  "articleBody": articleBody,
  "inLanguage": "en-US"
};

const faqs = [
  {
    question: "How much does basic lawn mowing cost?",
    answer:
      "Most residential lawns cost between $35 and $75 per visit, with weekly or bi-weekly contracts lowering the per-visit rate.",
  },
  {
    question: "Is landscaping worth the investment?",
    answer:
      "Yes — well-maintained landscaping can boost property value and curb appeal, and routine care prevents costly overgrowth and drainage issues later.",
  },
  {
    question: "How do I know if I'm getting a fair price?",
    answer:
      "Get itemized quotes from two or three providers and compare scope, not just the total. A detailed, written estimate is a sign of a professional.",
  },
  {
    question: "When is the best time to book landscaping?",
    answer:
      "Spring and fall fill up fast. Booking in late summer or early winter often secures better availability and, sometimes, better rates.",
  },
];

export default function LandscapingCostGuide() {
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
                  How Much Does Landscaping Cost in 2026? A Full Pricing Guide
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
                    Grass Crown Landscaping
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
                  Landscaping is one of the best investments you can make in
                  your property, but nailing down what it should cost can feel
                  like guesswork. Prices vary wildly depending on the size of
                  your yard, the scope of work, and the materials involved.
                  Whether you&apos;re budgeting for routine{" "}
                  <Link to="/#services" className="text-primary-500 hover:text-primary-400 transition-colors duration-200">
                    lawn care
                  </Link>{" "}
                  or a full backyard overhaul, this guide breaks down realistic
                  landscaping costs for 2026 so you can plan with confidence and
                  avoid surprise bills.
                </p>

                {/* H2: What Affects Landscaping Prices? */}
                <h2 className="text-2xl md:text-3xl font-bold font-display text-foreground-100 mt-12 mb-4">
                  What Affects Landscaping Prices?
                </h2>
                <div className="ornament-divider max-w-[180px] mb-6">
                  <span>◆</span>
                </div>
                <p className="text-sm md:text-base text-foreground-400 leading-relaxed mb-6">
                  No two properties are the same, and neither are their
                  landscaping quotes. Here are the five biggest factors that
                  move the needle on price.
                </p>

                <h3 className="text-lg md:text-xl font-semibold font-display text-gold-gradient mt-8 mb-3">
                  Yard Size
                </h3>
                <p className="text-sm md:text-base text-foreground-400 leading-relaxed mb-6">
                  The single largest driver of cost is square footage. A
                  quarter-acre lawn requires far less time, fuel, and material
                  than a two-acre estate. Most lawn care companies price per
                  visit based on lot size, while installation projects scale
                  directly with the area being worked.
                </p>

                <h3 className="text-lg md:text-xl font-semibold font-display text-gold-gradient mt-8 mb-3">
                  Project Scope
                </h3>
                <p className="text-sm md:text-base text-foreground-400 leading-relaxed mb-6">
                  Are you asking for a simple mow or a complete redesign with new
                  beds, walkways, and lighting? The more trades and phases
                  involved, the higher the total. Smaller, focused jobs stay
                  lean, while multi-part renovations compound quickly.
                </p>

                <h3 className="text-lg md:text-xl font-semibold font-display text-gold-gradient mt-8 mb-3">
                  Materials
                </h3>
                <p className="text-sm md:text-base text-foreground-400 leading-relaxed mb-6">
                  Material choice moves the needle dramatically. Standard pine
                  mulch is far cheaper than premium hardwood or river rock.
                  Bluestone and natural pavers cost more than poured concrete.
                  If you&apos;re flexible on materials, you can trim a quote
                  substantially without sacrificing the look.
                </p>

                <h3 className="text-lg md:text-xl font-semibold font-display text-gold-gradient mt-8 mb-3">
                  Labor
                </h3>
                <p className="text-sm md:text-base text-foreground-400 leading-relaxed mb-6">
                  Skilled landscaping labor runs on experience and season. Peak
                  spring and fall demand often carries a premium, while winter
                  or late-summer scheduling can unlock better rates. A
                  consistent, professional crew costs more than a one-off crew
                  but delivers measurably better results.
                </p>

                <h3 className="text-lg md:text-xl font-semibold font-display text-gold-gradient mt-8 mb-3">
                  Location
                </h3>
                <p className="text-sm md:text-base text-foreground-400 leading-relaxed mb-6">
                  Where you live matters as much as what you want. Urban and
                  coastal markets pay more than rural areas, and local
                  competition, fuel costs, and disposal fees all factor in. In
                  Central New York, prices tend to land comfortably below major
                  metros.
                </p>

                {/* H2: Typical Landscaping Costs by Service */}
                <h2 className="text-2xl md:text-3xl font-bold font-display text-foreground-100 mt-12 mb-4">
                  Typical Landscaping Costs by Service
                </h2>
                <div className="ornament-divider max-w-[180px] mb-6">
                  <span>◆</span>
                </div>
                <p className="text-sm md:text-base text-foreground-400 leading-relaxed mb-6">
                  Here&apos;s what homeowners can generally expect to pay for
                  the most common services in 2026.
                </p>

                <h3 className="text-lg md:text-xl font-semibold font-display text-gold-gradient mt-8 mb-3">
                  Lawn Care
                </h3>
                <p className="text-sm md:text-base text-foreground-400 leading-relaxed mb-6">
                  Routine mowing typically runs $35 to $75 per visit for an
                  average residential lot, often dropping on a weekly or
                  bi-weekly contract. Trimming, edging, and cleanup usually add
                  $15 to $40 per visit. Most full-service maintenance packages
                  land between $120 and $300 per month.
                </p>

                <h3 className="text-lg md:text-xl font-semibold font-display text-gold-gradient mt-8 mb-3">
                  Planting and Sod
                </h3>
                <p className="text-sm md:text-base text-foreground-400 leading-relaxed mb-6">
                  New sod installation averages $1 to $2 per square foot
                  installed, while planting beds with shrubs and perennials
                  typically cost $300 to $1,500 depending on plant count and
                  species. A fresh mulch installation usually adds $40 to $80
                  per cubic yard, delivered and spread.
                </p>

                <h3 className="text-lg md:text-xl font-semibold font-display text-gold-gradient mt-8 mb-3">
                  Hardscaping
                </h3>
                <p className="text-sm md:text-base text-foreground-400 leading-relaxed mb-6">
                  Hardscaping is the priciest category. Paver patios run $15 to
                  $30 per square foot, retaining walls $25 to $50 per square
                  foot, and walkways $10 to $25. These are structural
                  investments that add lasting value, but they represent the
                  bulk of a larger project&apos;s budget.
                </p>

                <h3 className="text-lg md:text-xl font-semibold font-display text-gold-gradient mt-8 mb-3">
                  Irrigation
                </h3>
                <p className="text-sm md:text-base text-foreground-400 leading-relaxed mb-6">
                  A professionally installed sprinkler system averages $2,500 to
                  $5,000 for a standard residential yard, with each zone adding
                  roughly $500 to $1,000. Drip systems for beds are more
                  affordable, usually $500 to $1,500, and dramatically reduce
                  water waste.
                </p>

                <h3 className="text-lg md:text-xl font-semibold font-display text-gold-gradient mt-8 mb-3">
                  Outdoor Lighting
                </h3>
                <p className="text-sm md:text-base text-foreground-400 leading-relaxed mb-6">
                  Low-voltage landscape lighting typically runs $150 to $350 per
                  fixture installed, with most complete systems landing between
                  $2,000 and $4,500. Well-placed lighting boosts curb appeal and
                  safety, making it one of the highest-return upgrades per
                  dollar spent.
                </p>

                {/* H2: Small vs Large */}
                <h2 className="text-2xl md:text-3xl font-bold font-display text-foreground-100 mt-12 mb-4">
                  Small vs Large Landscaping Projects: Budget Expectations
                </h2>
                <div className="ornament-divider max-w-[180px] mb-6">
                  <span>◆</span>
                </div>
                <p className="text-sm md:text-base text-foreground-400 leading-relaxed mb-4">
                  Small, focused projects — a single mulch refresh, a few new
                  shrubs, or one season of mowing — can often be completed for
                  under $1,000. These are great places to start when you want a
                  noticeable improvement without a major commitment.
                </p>
                <p className="text-sm md:text-base text-foreground-400 leading-relaxed mb-4">
                  Mid-range projects, like refreshing every bed, adding a
                  walkway, or installing a basic lighting package, typically
                  fall between $3,000 and $10,000.
                </p>
                <p className="text-sm md:text-base text-foreground-400 leading-relaxed mb-6">
                  Large, full-property transformations — new sod, extensive
                  hardscaping, irrigation, and mature plantings — routinely
                  exceed $15,000 and can climb well past $30,000 for larger
                  lots. The key is phasing: tackling your property in stages
                  spreads the cost and lets you prioritize what matters most.
                </p>

                {/* H2: How to Get an Accurate Estimate */}
                <h2 className="text-2xl md:text-3xl font-bold font-display text-foreground-100 mt-12 mb-4">
                  How to Get an Accurate Landscaping Estimate
                </h2>
                <div className="ornament-divider max-w-[180px] mb-6">
                  <span>◆</span>
                </div>
                <p className="text-sm md:text-base text-foreground-400 leading-relaxed mb-4">
                  An estimate you can actually trust starts with a property
                  walkthrough, not a ballpark over the phone. Share as much
                  detail as possible about your yard&apos;s size, slopes,
                  existing plantings, and any access challenges like fences or
                  gates.
                </p>
                <p className="text-sm md:text-base text-foreground-400 leading-relaxed mb-4">
                  Ask for a written, itemized quote that separates labor,
                  materials, and any disposal or delivery fees. And don&apos;t
                  be shy about comparing two or three providers — just make sure
                  you&apos;re comparing apples to apples.
                </p>
                <p className="text-sm md:text-base text-foreground-400 leading-relaxed mb-6">
                  At Grass Crown Landscaping, we provide free, no-obligation
                  estimates tailored to your specific property. Ready to see
                  what your landscape could look like?{" "}
                  <Link to="/estimate" className="text-primary-500 hover:text-primary-400 transition-colors duration-200">
                    Request a free estimate
                  </Link>{" "}
                  or{" "}
                  <Link to="/#gallery" className="text-primary-500 hover:text-primary-400 transition-colors duration-200">
                    browse our recent work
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
                    Ready to give your property its crown?
                  </h3>
                  <p className="text-sm text-foreground-400 leading-relaxed mb-5">
                    Get a free, no-obligation estimate tailored to your yard and
                    budget.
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