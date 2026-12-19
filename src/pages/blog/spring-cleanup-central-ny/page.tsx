import { useEffect } from "react";
import { Link } from "react-router-dom";
import Navbar from "@/components/feature/Navbar";
import Footer from "@/components/feature/Footer";
import JsonLd from "@/components/base/JsonLd";
import { blogPosts } from "@/pages/blog/data";

const post =
  blogPosts.find((p) => p.slug === "spring-cleanup-central-ny") ??
  blogPosts[0];

const articleBody =
  "After a Central New York winter, a proper spring cleanup means clearing leaves and debris, cleaning out garden beds, touching up the edges, and laying fresh mulch before the mowing season begins. Grass Crown Landscaping LLC, based in Cicero, New York, offers exactly this as a spring cleanup package for Cicero and the surrounding Central New York area. Winter leaves behind matted grass, matted leaf litter, and bare, compacted beds, so a thorough cleanup resets the property before the growing season starts. A complete spring cleanup includes leaf removal from the lawn and beds, bed clearing of old debris and dead growth, debris hauling so nothing is left behind, and crisp edging along walks and bed lines. Fresh premium dark mulch finishes the job, suppressing weeds and retaining moisture for the season ahead. The best time to schedule spring cleanup in Central NY is early spring, once the ground thaws and before grass growth takes off, so the property is clean and ready when the mowing season begins. While a homeowner can handle some of this themselves, hauling debris and working compacted beds is heavy, time-consuming work, and hiring a professional crew ensures it is done thoroughly and on schedule. Grass Crown Landscaping also offers lawn mowing on weekly and bi-weekly schedules, trimming and edging, and blowing and cleanup included with every service visit. The company is 100 percent satisfaction guaranteed, 5-star rated, with free consultation and free estimate available.";

const blogPostSchema = {
  "@context": "https://schema.org",
  "@type": "BlogPosting",
  "headline": "Spring Cleanup Checklist for Your Central NY Yard",
  "description":
    "Leaf removal, bed clearing, debris hauling, edging, and fresh mulch — what a Central NY spring cleanup includes and when to start.",
  "datePublished": "2026-10-14",
  "dateModified": "2026-10-14",
  "author": {
    "@type": "Organization",
    "name": "Grass Crown Landscaping",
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
    "@id": "https://grasscrownlandscaping.com/blog/spring-cleanup-central-ny",
  },
  "image": post.thumbnail,
  "articleBody": articleBody,
  "inLanguage": "en-US",
};

export default function SpringCleanupCentralNy() {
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
                  Spring Cleanup Checklist for Your Central NY Yard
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
                  After a Central New York winter, a proper spring cleanup
                  means clearing leaves and debris, cleaning out the garden
                  beds, touching up the edges, and laying fresh mulch before
                  the mowing season begins. That&apos;s exactly what a spring
                  cleanup package from{" "}
                  <strong className="text-foreground-200">
                    Grass Crown Landscaping
                  </strong>{" "}
                  covers for homeowners in Cicero and the surrounding Central
                  New York area. Here&apos;s what a thorough cleanup actually
                  includes, why it matters, and how to time it right.
                </p>

                {/* H2: Why spring cleanup matters */}
                <h2 className="text-2xl md:text-3xl font-bold font-display text-foreground-100 mt-12 mb-4">
                  Why Spring Cleanup Matters After a Central NY Winter
                </h2>
                <div className="ornament-divider max-w-[180px] mb-6">
                  <span>◆</span>
                </div>
                <p className="text-sm md:text-base text-foreground-400 leading-relaxed mb-4">
                  Winter is hard on a yard. Months of snow, freeze-and-thaw
                  cycles, and wind-blown debris leave behind a property that
                  needs resetting, not just tidying. By the time the snow
                  melts, most Central NY yards are dealing with three
                  stubborn problems:
                </p>
                <ul className="flex flex-col gap-3 mb-6 text-sm md:text-base text-foreground-400 leading-relaxed">
                  <li className="flex gap-3">
                    <i className="ri-leaf-line text-primary-500 mt-0.5" />
                    <span>
                      <strong className="text-foreground-200">
                        Leftover leaves and debris.
                      </strong>{" "}
                      Leaf litter that wasn&apos;t cleared before the snow now
                      sits matted and wet against the turf, smothering the
                      grass underneath and holding moisture that invites
                      disease.
                    </span>
                  </li>
                  <li className="flex gap-3">
                    <i className="ri-plant-line text-primary-500 mt-0.5" />
                    <span>
                      <strong className="text-foreground-200">
                        Matted, flattened grass.
                      </strong>{" "}
                      Grass crushed under snowpack for months comes out
                      matted, which blocks light and air and slows the spring
                      green-up.
                    </span>
                  </li>
                  <li className="flex gap-3">
                    <i className="ri-seedling-line text-primary-500 mt-0.5" />
                    <span>
                      <strong className="text-foreground-200">
                        Bare, exposed beds.
                      </strong>{" "}
                      Mulch breaks down through the winter, and beds end up
                      thin, weedy, and looking worn before the season even
                      starts.
                    </span>
                  </li>
                </ul>
                <p className="text-sm md:text-base text-foreground-400 leading-relaxed mb-6">
                  Left alone, these issues don&apos;t fix themselves — they
                  just set the tone for a patchy, rough-looking year. Clearing
                  them early gives the lawn and beds a clean slate to grow
                  into.
                </p>

                {/* H2: What's included */}
                <h2 className="text-2xl md:text-3xl font-bold font-display text-foreground-100 mt-12 mb-4">
                  What a Thorough Spring Cleanup Includes
                </h2>
                <div className="ornament-divider max-w-[180px] mb-6">
                  <span>◆</span>
                </div>
                <p className="text-sm md:text-base text-foreground-400 leading-relaxed mb-4">
                  A real spring cleanup is more than a quick rake. At Grass
                  Crown Landscaping, the seasonal cleanup service covers{" "}
                  <strong className="text-foreground-200">
                    leaf removal, bed clearing, and debris hauling
                  </strong>
                  , with spring and fall packages available. In practice, that
                  breaks down into four jobs:
                </p>
                <ul className="flex flex-col gap-3 mb-6 text-sm md:text-base text-foreground-400 leading-relaxed">
                  <li className="flex gap-3">
                    <i className="ri-check-line text-primary-500 mt-0.5" />
                    <span>
                      <strong className="text-foreground-200">
                        Leaf removal.
                      </strong>{" "}
                      Clearing leftover leaves from the lawn, beds, and
                      corners so grass can breathe and green up.
                    </span>
                  </li>
                  <li className="flex gap-3">
                    <i className="ri-check-line text-primary-500 mt-0.5" />
                    <span>
                      <strong className="text-foreground-200">
                        Bed clearing.
                      </strong>{" "}
                      Removing old debris, dead growth, and winter clutter
                      from garden beds so they&apos;re ready for new mulch and
                      plantings.
                    </span>
                  </li>
                  <li className="flex gap-3">
                    <i className="ri-check-line text-primary-500 mt-0.5" />
                    <span>
                      <strong className="text-foreground-200">
                        Edging.
                      </strong>{" "}
                      Touching up the edge lines between beds and lawn for
                      that crisp, defined look that separates a professional
                      job from a DIY one.
                    </span>
                  </li>
                  <li className="flex gap-3">
                    <i className="ri-check-line text-primary-500 mt-0.5" />
                    <span>
                      <strong className="text-foreground-200">
                        Debris hauling.
                      </strong>{" "}
                      Carting everything away, so you&apos;re not left with
                      piles of bags and brush to deal with yourself.
                    </span>
                  </li>
                </ul>
                <p className="text-sm md:text-base text-foreground-400 leading-relaxed mb-6">
                  You can read more about the full service on our dedicated{" "}
                  <Link
                    to="/services/seasonal-cleanups"
                    className="text-primary-500 hover:text-primary-400 transition-colors duration-200"
                  >
                    Seasonal Cleanups page
                  </Link>
                  , or see everything we offer under{" "}
                  <Link
                    to="/#services"
                    className="text-primary-500 hover:text-primary-400 transition-colors duration-200"
                  >
                    our services
                  </Link>
                  .
                </p>

                {/* H2: Role of fresh mulch */}
                <h2 className="text-2xl md:text-3xl font-bold font-display text-foreground-100 mt-12 mb-4">
                  The Role of Fresh Mulch in Spring
                </h2>
                <div className="ornament-divider max-w-[180px] mb-6">
                  <span>◆</span>
                </div>
                <p className="text-sm md:text-base text-foreground-400 leading-relaxed mb-4">
                  Once the beds are cleared and edged, fresh mulch is what
                  makes the whole property look finished. Grass Crown uses a{" "}
                  <strong className="text-foreground-200">
                    rich, premium dark mulch
                  </strong>{" "}
                  that does more than look good — it suppresses weeds by
                  blocking the light they need to sprout, and it retains
                  moisture in the soil so plants stay healthier through the
                  dry stretches of summer.
                </p>
                <p className="text-sm md:text-base text-foreground-400 leading-relaxed mb-6">
                  Because mulch also breaks down over time, spring is the
                  natural time to top it back up. If you&apos;re weighing how
                  much to order and whether to install it yourself, we cover
                  the math and the trade-offs in our guide to{" "}
                  <Link
                    to="/blog/how-much-mulch-do-i-need"
                    className="text-primary-500 hover:text-primary-400 transition-colors duration-200"
                  >
                    how much mulch you actually need
                  </Link>
                  .
                </p>

                {/* H2: When to schedule */}
                <h2 className="text-2xl md:text-3xl font-bold font-display text-foreground-100 mt-12 mb-4">
                  When to Schedule Your Spring Cleanup in Central NY
                </h2>
                <div className="ornament-divider max-w-[180px] mb-6">
                  <span>◆</span>
                </div>
                <p className="text-sm md:text-base text-foreground-400 leading-relaxed mb-4">
                  Timing in Central New York comes down to one thing: the
                  ground. You want the cleanup done after the soil has thawed
                  and drained, but{" "}
                  <strong className="text-foreground-200">
                    before the growing season kicks in
                  </strong>
                  . Clear the yard too early, while beds are still frozen or
                  soggy, and you risk compacting wet soil and damaging crowns
                  and roots. Wait too long, and you&apos;re fighting fast
                  spring growth that makes the job harder and the results less
                  crisp.
                </p>
                <p className="text-sm md:text-base text-foreground-400 leading-relaxed mb-6">
                  The practical window is early spring — once the snow is gone
                  and the ground has firmed up, but before lawns need their
                  first regular mow. That&apos;s also why it pays to book
                  early: once the season starts, spring cleanup slots fill up
                  fast across the Syracuse area.
                </p>

                {/* H2: DIY vs pro */}
                <h2 className="text-2xl md:text-3xl font-bold font-display text-foreground-100 mt-12 mb-4">
                  Doing It Yourself vs Hiring a Pro
                </h2>
                <div className="ornament-divider max-w-[180px] mb-6">
                  <span>◆</span>
                </div>
                <p className="text-sm md:text-base text-foreground-400 leading-relaxed mb-4">
                  Some parts of a spring cleanup are genuinely DIY-friendly.
                  Raking stray leaves off a small, open lawn, or pulling a few
                  weeds from a bed, is easy enough on a sunny weekend. But
                  there are real cases where a pro is the smarter call, not
                  just the convenient one:
                </p>
                <ul className="flex flex-col gap-3 mb-6 text-sm md:text-base text-foreground-400 leading-relaxed">
                  <li className="flex gap-3">
                    <i className="ri-arrow-right-s-line text-primary-500 mt-0.5" />
                    <span>
                      <strong className="text-foreground-200">
                        When debris volume is large.
                      </strong>{" "}
                      Big properties ringed by mature trees generate piles of
                      leaves and brush that are hard to bag and haul — and
                      most municipalities limit what curbside pickup will
                      take.
                    </span>
                  </li>
                  <li className="flex gap-3">
                    <i className="ri-arrow-right-s-line text-primary-500 mt-0.5" />
                    <span>
                      <strong className="text-foreground-200">
                        When beds are overgrown or compacted.
                      </strong>{" "}
                      Years of buildup call for real clearing and edging work,
                      not a light touch-up.
                    </span>
                  </li>
                  <li className="flex gap-3">
                    <i className="ri-arrow-right-s-line text-primary-500 mt-0.5" />
                    <span>
                      <strong className="text-foreground-200">
                        When you also want mulch delivered and installed.
                      </strong>{" "}
                      Getting material and spreading it evenly is the heaviest
                      part of the job.
                    </span>
                  </li>
                </ul>
                <p className="text-sm md:text-base text-foreground-400 leading-relaxed mb-6">
                  With Grass Crown, the spring cleanup pairs naturally with
                  the rest of our routine services. We offer{" "}
                  <Link
                    to="/#services"
                    className="text-primary-500 hover:text-primary-400 transition-colors duration-200"
                  >
                    lawn mowing
                  </Link>{" "}
                  on weekly and bi-weekly schedules, trimming and edging, and
                  blowing and cleanup included with every visit. So the same
                  crew that resets your property in spring can keep it looking
                  sharp all season. We&apos;re local Cicero NY experts, 100%
                  satisfaction guaranteed and 5-star rated, and we offer a
                  free consultation and free estimate to start.
                </p>

                {/* CTA */}
                <div className="p-6 md:p-8 bg-primary-500/5 border border-primary-500/15 mt-8">
                  <h3 className="text-lg md:text-xl font-semibold font-display text-foreground-100 mb-3">
                    Ready to reset your yard for spring?
                  </h3>
                  <p className="text-sm text-foreground-400 leading-relaxed mb-5">
                    Get a free, no-obligation estimate for your Cicero
                    property and let us handle the leaf removal, bed clearing,
                    edging, debris hauling, and fresh mulch — start to finish.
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