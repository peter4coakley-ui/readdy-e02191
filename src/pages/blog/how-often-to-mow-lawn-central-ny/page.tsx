import { useEffect } from "react";
import { Link } from "react-router-dom";
import Navbar from "@/components/feature/Navbar";
import Footer from "@/components/feature/Footer";
import JsonLd from "@/components/base/JsonLd";
import { blogPosts } from "@/pages/blog/data";

const post =
  blogPosts.find((p) => p.slug === "how-often-to-mow-lawn-central-ny") ??
  blogPosts[0];

const articleBody =
  "In Central New York, cool-season lawns grow fastest in spring and again in early fall, and that is when they generally need mowing about once a week. Growth slows through the heat of summer and again in late fall, so a bi-weekly or as-needed schedule often makes more sense then. The reliable way to decide is to follow the one-third rule: never remove more than about a third of the grass blade in a single cut, which means mowing whenever the lawn has grown about a third past your target height. Cool-season grasses like Kentucky bluegrass and fescue do best kept around three to three and a half inches during the growing season. Weekly service keeps growth steady and the lawn dense, while bi-weekly service works for slower periods and tighter budgets but risks cutting too much at once during a flush of growth. Signs of trouble include a pale or yellowing lawn, scalped patches, clumping clippings, and shallow roots. Grass Crown Landscaping LLC in Cicero, NY offers weekly and bi-weekly mowing with trimming, edging, and blowing included on every visit, plus free estimates.";

const blogPostSchema = {
  "@context": "https://schema.org",
  "@type": "BlogPosting",
  "headline": "How Often Should You Mow Your Lawn in Central NY?",
  "description":
    "How often Central NY lawns need mowing, the right cutting height for cool-season grass, and when weekly vs bi-weekly schedules make sense.",
  "datePublished": "2026-10-21",
  "dateModified": "2026-10-21",
  "author": {
    "@type": "Organization",
    "name": "Grass Crown Landscaping LLC",
  },
  "publisher": {
    "@type": "Organization",
    "name": "Grass Crown Landscaping LLC",
    "logo": {
      "@type": "ImageObject",
      "url": "https://storage.readdy-site.link/project_files/152b5778-0771-4840-a5b7-f59c07b1d273/9be7d9f8-ee58-4294-8cbd-5115a95fb9c2_compressed_logo_eb74d9f4-removebg-preview.webp",
    },
  },
  "mainEntityOfPage": {
    "@type": "WebPage",
    "@id":
      "https://grasscrownlandscaping.com/blog/how-often-to-mow-lawn-central-ny",
  },
  "image": post.thumbnail,
  "articleBody": articleBody,
  "inLanguage": "en-US",
};

export default function HowOftenToMowLawnCentralNy() {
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
                  How Often Should You Mow Your Lawn in Central NY?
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
                {/* Direct answer */}
                <p className="text-sm md:text-base text-foreground-300 leading-relaxed mb-6">
                  In Central New York, most lawns need mowing{" "}
                  <strong className="text-foreground-200">
                    about once a week in spring and again in early fall
                  </strong>
                  , then less often — every other week or as needed — through
                  the heat of summer and late fall. The real answer isn&apos;t a
                  calendar, though: it&apos;s your grass. Central NY lawns are
                  cool-season grasses that surge in spring and September, stall
                  in July, and keep pushing into October. So the frequency that
                  works in May is wrong in August. Here&apos;s how to read your
                  lawn and set a schedule that actually fits it.
                </p>

                {/* H2: Why frequency changes */}
                <h2 className="text-2xl md:text-3xl font-bold font-display text-foreground-100 mt-12 mb-4">
                  Why Mowing Frequency Changes Through the Central NY Season
                </h2>
                <div className="ornament-divider max-w-[180px] mb-6">
                  <span>◆</span>
                </div>
                <p className="text-sm md:text-base text-foreground-400 leading-relaxed mb-4">
                  The grasses that thrive around Cicero and Syracuse —
                  Kentucky bluegrass, tall fescue, perennial ryegrass — are
                  cool-season types. They do their heaviest growing when air
                  and soil temperatures are mild, which means two distinct
                  flushes each year: once in late April through early June, and
                  again from late August into October.
                </p>
                <p className="text-sm md:text-base text-foreground-400 leading-relaxed mb-4">
                  Those two windows are when a lawn can put on noticeable height
                  in a week. Mid-summer is the opposite. Once the heat settles
                  in and rainfall gets spotty, cool-season grass slows down and
                  often goes partly dormant to protect itself. Mowing the same
                  aggressive schedule through that stretch does more harm than
                  good — you&apos;re removing what little the plant is still
                  producing.
                </p>
                <p className="text-sm md:text-base text-foreground-400 leading-relaxed mb-6">
                  Late fall is the same story in reverse. Growth tapers off
                  through October, and eventually you&apos;re just trimming a
                  lawn that has essentially stopped. That&apos;s the point where
                  a final cut matters more than another visit — our{" "}
                  <Link
                    to="/services/seasonal-cleanups"
                    className="text-primary-500 hover:text-primary-400 transition-colors duration-200"
                  >
                    seasonal cleanup service
                  </Link>{" "}
                  handles the leaf removal and bed clearing that take over once
                  mowing season winds down.
                </p>

                {/* H2: One third rule */}
                <h2 className="text-2xl md:text-3xl font-bold font-display text-foreground-100 mt-12 mb-4">
                  The One-Third Rule Is Your Actual Schedule
                </h2>
                <div className="ornament-divider max-w-[180px] mb-6">
                  <span>◆</span>
                </div>
                <p className="text-sm md:text-base text-foreground-400 leading-relaxed mb-4">
                  If you only remember one thing from this page, make it this:{" "}
                  <strong className="text-foreground-200">
                    never remove more than about one-third of the grass blade in
                    a single cut.
                  </strong>{" "}
                  It&apos;s the standard rule in lawn care, and it&apos;s the
                  reason a fixed weekly schedule can be wrong in both
                  directions. When grass is growing fast, one-third might mean
                  mowing every five or six days. When it slows down, one-third
                  might mean waiting nine or ten.
                </p>
                <p className="text-sm md:text-base text-foreground-400 leading-relaxed mb-6">
                  In practice: if you keep your lawn at three inches and it has
                  reached about four and a half inches, it&apos;s time. That
                  single measurement replaces guesswork. It also explains why
                  skipping a week during a spring growth flush backfires —
                  you&apos;re forced to take off half the blade to get back to
                  your target height, and the grass pays for it.
                </p>

                {/* H2: Cutting height */}
                <h2 className="text-2xl md:text-3xl font-bold font-display text-foreground-100 mt-12 mb-4">
                  The Right Cutting Height for Cool-Season Grass
                </h2>
                <div className="ornament-divider max-w-[180px] mb-6">
                  <span>◆</span>
                </div>
                <p className="text-sm md:text-base text-foreground-400 leading-relaxed mb-4">
                  For Central NY lawns, keep the mower deck around{" "}
                  <strong className="text-foreground-200">
                    three to three and a half inches
                  </strong>{" "}
                  through the growing season. That&apos;s higher than a lot of
                  homeowners expect, and it&apos;s intentional.
                </p>
                <p className="text-sm md:text-base text-foreground-400 leading-relaxed mb-4">
                  Taller grass shades the soil surface, which keeps moisture in
                  and keeps weed seeds from finding the light they need to
                  germinate. The root system follows the blade height — mow
                  consistently high and roots grow deeper, which is exactly what
                  you want heading into a dry July or a frozen January. Mow
                  short and the whole plant shrinks downward, weakening its
                  ability to handle heat, drought, and foot traffic.
                </p>
                <p className="text-sm md:text-base text-foreground-400 leading-relaxed mb-6">
                  The one time to come down a notch is your final cut of the
                  season, when a slightly shorter trim helps prevent matting
                  under snow. Everything before that should stay high.
                </p>

                {/* H2: Weekly vs bi-weekly */}
                <h2 className="text-2xl md:text-3xl font-bold font-display text-foreground-100 mt-12 mb-4">
                  Weekly vs. Bi-Weekly: Which Schedule Fits Your Lawn
                </h2>
                <div className="ornament-divider max-w-[180px] mb-6">
                  <span>◆</span>
                </div>
                <p className="text-sm md:text-base text-foreground-400 leading-relaxed mb-4">
                  We offer both weekly and bi-weekly mowing, and the honest
                  answer is that they suit different situations rather than one
                  being universally better.
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
                  <div className="p-5 bg-background-100/50 border border-background-300/30">
                    <h3 className="text-base font-semibold font-display text-primary-500 mb-2">
                      Weekly makes sense when
                    </h3>
                    <ul className="flex flex-col gap-2 text-sm text-foreground-400 leading-relaxed">
                      <li className="flex gap-2">
                        <i className="ri-check-line text-primary-500 mt-0.5" />
                        <span>It&apos;s spring or early fall and growth is fast</span>
                      </li>
                      <li className="flex gap-2">
                        <i className="ri-check-line text-primary-500 mt-0.5" />
                        <span>You want a consistently crisp, striped finish</span>
                      </li>
                      <li className="flex gap-2">
                        <i className="ri-check-line text-primary-500 mt-0.5" />
                        <span>The lawn is thick and actively thickening</span>
                      </li>
                      <li className="flex gap-2">
                        <i className="ri-check-line text-primary-500 mt-0.5" />
                        <span>You&apos;re hosting, selling, or just care how it looks</span>
                      </li>
                    </ul>
                  </div>
                  <div className="p-5 bg-background-100/50 border border-background-300/30">
                    <h3 className="text-base font-semibold font-display text-primary-500 mb-2">
                      Bi-weekly makes sense when
                    </h3>
                    <ul className="flex flex-col gap-2 text-sm text-foreground-400 leading-relaxed">
                      <li className="flex gap-2">
                        <i className="ri-check-line text-primary-500 mt-0.5" />
                        <span>It&apos;s mid-summer and growth has slowed</span>
                      </li>
                      <li className="flex gap-2">
                        <i className="ri-check-line text-primary-500 mt-0.5" />
                        <span>The property is small or mostly shaded</span>
                      </li>
                      <li className="flex gap-2">
                        <i className="ri-check-line text-primary-500 mt-0.5" />
                        <span>You&apos;re juggling a tighter seasonal budget</span>
                      </li>
                      <li className="flex gap-2">
                        <i className="ri-check-line text-primary-500 mt-0.5" />
                        <span>Late fall, when the lawn is winding down</span>
                      </li>
                    </ul>
                  </div>
                </div>
                <p className="text-sm md:text-base text-foreground-400 leading-relaxed mb-6">
                  The trade-off worth knowing before you choose: bi-weekly
                  service saves money, but if a growth flush lands between
                  visits you can end up cutting well past the one-third rule.
                  That stresses the grass and leaves clippings clumped on the
                  surface. Many customers run weekly through the spring and fall
                  flushes and switch to bi-weekly for the slower middle of the
                  season — that&apos;s the pattern that gets you both a healthy
                  lawn and a sensible bill.
                </p>

                {/* H2: Signs */}
                <h2 className="text-2xl md:text-3xl font-bold font-display text-foreground-100 mt-12 mb-4">
                  Signs You&apos;re Cutting Too Short or Too Often
                </h2>
                <div className="ornament-divider max-w-[180px] mb-6">
                  <span>◆</span>
                </div>
                <p className="text-sm md:text-base text-foreground-400 leading-relaxed mb-4">
                  Your lawn tells you when the schedule is off. Worth checking
                  for:
                </p>
                <ul className="flex flex-col gap-3 mb-6 text-sm md:text-base text-foreground-400 leading-relaxed">
                  <li className="flex gap-3">
                    <i className="ri-error-warning-line text-primary-500 mt-0.5" />
                    <span>
                      <strong className="text-foreground-200">
                        A pale or yellowing tint after mowing.
                      </strong>{" "}
                      That&apos;s usually the lower, lighter part of the blade
                      showing — a sign you cut too deep.
                    </span>
                  </li>
                  <li className="flex gap-3">
                    <i className="ri-error-warning-line text-primary-500 mt-0.5" />
                    <span>
                      <strong className="text-foreground-200">
                        Scalped or brown patches.
                      </strong>{" "}
                      Uneven ground plus a low deck is the usual cause, and
                      those spots fill with weeds before they fill with grass.
                    </span>
                  </li>
                  <li className="flex gap-3">
                    <i className="ri-error-warning-line text-primary-500 mt-0.5" />
                    <span>
                      <strong className="text-foreground-200">
                        Clumps of clippings.
                      </strong>{" "}
                      When you&apos;re taking off too much at once, clippings
                      don&apos;t disperse — they mat down and smother the turf
                      underneath.
                    </span>
                  </li>
                  <li className="flex gap-3">
                    <i className="ri-error-warning-line text-primary-500 mt-0.5" />
                    <span>
                      <strong className="text-foreground-200">
                        Thinning and shallow roots.
                      </strong>{" "}
                      Grass kept too short puts its energy into regrowing blades
                      instead of roots, and thins out over a season.
                    </span>
                  </li>
                </ul>
                <p className="text-sm md:text-base text-foreground-400 leading-relaxed mb-6">
                  The reverse problem is just as common: grass left too long
                  between visits, then cut hard to catch up. The fix is
                  frequency, not a lower deck — during a growth flush the answer
                  is mowing sooner, not mowing shorter.
                </p>

                {/* H2: What's included */}
                <h2 className="text-2xl md:text-3xl font-bold font-display text-foreground-100 mt-12 mb-4">
                  What a Visit Actually Includes
                </h2>
                <div className="ornament-divider max-w-[180px] mb-6">
                  <span>◆</span>
                </div>
                <p className="text-sm md:text-base text-foreground-400 leading-relaxed mb-6">
                  A mowing pass on its own only handles part of the job. Our
                  service is precision cuts that leave your lawn with those
                  signature professional stripes, plus{" "}
                  <strong className="text-foreground-200">
                    string trimming and blade edging
                  </strong>{" "}
                  along walks, beds, and fences, and{" "}
                  <strong className="text-foreground-200">
                    blowing
                  </strong>{" "}
                  of driveways, walkways, and patios — included on every visit,
                  not charged as an extra. Weekly and bi-weekly schedules are
                  both available, and every job is covered by our 100%
                  satisfaction guarantee.
                </p>
                <p className="text-sm md:text-base text-foreground-400 leading-relaxed mb-6">
                  If you&apos;re not sure whether weekly or bi-weekly is right
                  for your property, that&apos;s worth a conversation rather
                  than a guess. Yard size, sun exposure, how thick the turf
                  currently is, and how you use the space all shift the answer.
                </p>

                {/* CTA */}
                <div className="p-6 md:p-8 bg-primary-500/5 border border-primary-500/15 mt-8">
                  <h3 className="text-lg md:text-xl font-semibold font-display text-foreground-100 mb-3">
                    Ready to set a mowing schedule?
                  </h3>
                  <p className="text-sm text-foreground-400 leading-relaxed mb-5">
                    Book weekly or bi-weekly mowing with trimming, edging, and
                    blowing included — or request a free estimate first and
                    we&apos;ll recommend the schedule that fits your lawn.
                    Call{" "}
                    <a
                      href="tel:+13156638921"
                      className="text-primary-500 hover:text-primary-400 transition-colors duration-200"
                    >
                      (315) 663-8921
                    </a>
                    .
                  </p>
                  <div className="flex flex-col sm:flex-row gap-3">
                    <Link to="/booking" className="btn-gold">
                      Book Now
                    </Link>
                    <Link to="/estimate" className="btn-gold-outline">
                      Request Free Estimate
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