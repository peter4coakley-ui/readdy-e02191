import { useEffect } from "react";
import { Link } from "react-router-dom";
import Navbar from "@/components/feature/Navbar";
import Footer from "@/components/feature/Footer";
import JsonLd from "@/components/base/JsonLd";
import { blogPosts } from "@/pages/blog/data";

const post =
  blogPosts.find((p) => p.slug === "when-to-start-mowing-spring-central-ny") ??
  blogPosts[0];

const articleBody =
  "Wait until the grass is actually growing, not until the first warm afternoon. In Central New York that usually means mowing begins once the soil has warmed, the lawn has started putting out new green growth, and no hard frost is in the forecast. A cold snap after an early cut sets the lawn back, so the first warm day of the year is the wrong signal. The right order is cleanup first, then a high first cut, with a sharp blade. Signs the lawn is ready: active growth rather than a few greening patches, no frost in the forecast, ground firm enough that the mower will not rut it, and grass long enough that it actually needs cutting. Mowing too early hurts the lawn in several ways. Tender new growth gets damaged by a cold snap, wet spring soil compacts under the mower and leaves ruts that last the season, and a dull blade on soft wet grass tears rather than cuts, leaving ragged tips that brown and invite disease. Before the first mow, clear leaves and debris, tidy bed lines, and check for winter damage such as heaved turf, crushed shrubs and matted patches — which is the same work a spring cleanup covers, and Grass Crown Landscaping LLC offers spring cleanups that include leaf removal, bed clearing and debris hauling. Set the mower high for the first cut and never scalp; general best practice is to remove no more than roughly a third of the blade height in a single pass. Keep the blade sharp and the deck clean so the cut stays clean. Once the season starts, weekly service suits the spring growth flush and bi-weekly is usually plenty during slower stretches; Grass Crown offers both. Do not skip edging and cleanup — string trimming and blade edging define the line between bed and turf, and blowing down driveways, walkways and patios is part of every visit. For a large yard or a busy schedule, a crew keeps the cut consistent and the stripes clean. Estimates are free and the team serves Cicero and surrounding Central New York communities.";

const blogPostSchema = {
  "@context": "https://schema.org",
  "@type": "BlogPosting",
  headline: "When to Start Mowing Your Lawn in Spring in Central NY",
  description:
    "When to start mowing in Central NY, how short to cut the first time, and how spring cleanup and edging fit in — from Grass Crown Landscaping.",
  datePublished: "2026-12-03",
  dateModified: "2026-12-03",
  author: {
    "@type": "Organization",
    name: "Grass Crown Landscaping LLC",
  },
  publisher: {
    "@type": "Organization",
    name: "Grass Crown Landscaping LLC",
    logo: {
      "@type": "ImageObject",
      url: "https://storage.readdy-site.link/project_files/152b5778-0771-4840-a5b7-f59c07b1d273/9be7d9f8-ee58-4294-8cbd-5115a95fb9c2_compressed_logo_eb74d9f4-removebg-preview.webp",
    },
  },
  mainEntityOfPage: {
    "@type": "WebPage",
    "@id":
      "https://grasscrownlandscaping.com/blog/when-to-start-mowing-spring-central-ny",
  },
  image: post.thumbnail,
  articleBody: articleBody,
  inLanguage: "en-US",
};

export default function WhenToStartMowingSpringCentralNy() {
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
                  When to Start Mowing Your Lawn in Spring in Central NY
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
                  Wait until{" "}
                  <strong className="text-foreground-200">
                    the grass is actually growing and the soil has warmed
                  </strong>{" "}
                  — not until the first warm afternoon. Around Cicero a cold
                  snap routinely follows an early thaw, and a cut made before
                  the lawn is pushing new growth sets it back instead of helping.
                  The right order is cleanup first, then a high first cut, with a
                  sharp blade. Grass Crown Landscaping LLC handles{" "}
                  <Link
                    to="/services/lawn-mowing"
                    className="text-primary-500 hover:text-primary-400 transition-colors duration-200"
                  >
                    precision lawn mowing
                  </Link>{" "}
                  on weekly or bi-weekly schedules, and free estimates start with
                  a look at the property.
                </p>

                {/* Signs ready */}
                <h2 className="text-2xl md:text-3xl font-bold font-display text-foreground-100 mt-12 mb-4">
                  Signs Your Central NY Lawn Is Actually Ready
                </h2>
                <div className="ornament-divider max-w-[180px] mb-6">
                  <span>◆</span>
                </div>
                <p className="text-sm md:text-base text-foreground-400 leading-relaxed mb-4">
                  The calendar is a weak guide up here. Spring arrives a little
                  differently every year, and the lawn itself tells you more than
                  any date does. Four things worth watching:
                </p>
                <ul className="flex flex-col gap-3 mb-6 text-sm md:text-base text-foreground-400 leading-relaxed">
                  <li className="flex gap-3">
                    <i className="ri-arrow-right-s-line text-primary-500 mt-0.5" />
                    <span>
                      <strong className="text-foreground-200">
                        Active growth, not just greening
                      </strong>{" "}
                      — you want to see the lawn lengthening, not only a few
                      patches waking up while the rest still sits flat
                    </span>
                  </li>
                  <li className="flex gap-3">
                    <i className="ri-arrow-right-s-line text-primary-500 mt-0.5" />
                    <span>
                      <strong className="text-foreground-200">
                        No frost in the forecast
                      </strong>{" "}
                      — a hard overnight freeze right after a cut does real
                      damage to tender new blades
                    </span>
                  </li>
                  <li className="flex gap-3">
                    <i className="ri-arrow-right-s-line text-primary-500 mt-0.5" />
                    <span>
                      <strong className="text-foreground-200">
                        Ground firm enough to hold the mower
                      </strong>{" "}
                      — if a footstep sinks, a wheel will do worse
                    </span>
                  </li>
                  <li className="flex gap-3">
                    <i className="ri-arrow-right-s-line text-primary-500 mt-0.5" />
                    <span>
                      <strong className="text-foreground-200">
                        Grass long enough to need it
                      </strong>{" "}
                      — no point working through wet soil just to take off a
                      half inch
                    </span>
                  </li>
                </ul>

                {/* Why too early hurts */}
                <h2 className="text-2xl md:text-3xl font-bold font-display text-foreground-100 mt-12 mb-4">
                  Why Mowing Too Early Can Hurt the Lawn
                </h2>
                <div className="ornament-divider max-w-[180px] mb-6">
                  <span>◆</span>
                </div>
                <p className="text-sm md:text-base text-foreground-400 leading-relaxed mb-4">
                  The trouble with a first mow that comes too soon usually
                  isn&apos;t dramatic — it&apos;s a slow cost you notice in June.
                </p>
                <p className="text-sm md:text-base text-foreground-400 leading-relaxed mb-4">
                  <strong className="text-foreground-200">Cold snaps.</strong>{" "}
                  New growth put out during a false spring is the most
                  vulnerable thing on the property. A freeze after cutting
                  catches exactly the blades you just trimmed.
                </p>
                <p className="text-sm md:text-base text-foreground-400 leading-relaxed mb-4">
                  <strong className="text-foreground-200">Wet soil.</strong>{" "}
                  Spring ground holds water for weeks. A mower across it
                  compacts the surface and leaves ruts that persist through the
                  season, and compaction is a bigger problem for turf than most
                  people realize.
                </p>
                <p className="text-sm md:text-base text-foreground-400 leading-relaxed mb-6">
                  <strong className="text-foreground-200">
                    Tearing instead of cutting.
                  </strong>{" "}
                  Soft, wet, tall grass plus a blade that sat all winter means
                  ragged tips rather than a clean cut. Those tips brown off, and
                  the same ragged edge is where disease moves in. If the blade
                  hasn&apos;t been sharpened since last fall, that alone is worth
                  sorting before the first pass.
                </p>

                {/* Before first mow */}
                <h2 className="text-2xl md:text-3xl font-bold font-display text-foreground-100 mt-12 mb-4">
                  What to Do Before the First Mow
                </h2>
                <div className="ornament-divider max-w-[180px] mb-6">
                  <span>◆</span>
                </div>
                <p className="text-sm md:text-base text-foreground-400 leading-relaxed mb-4">
                  Cleanup comes first. Running a mower over leaves and debris
                  shreds everything into the turf instead of removing it, and it
                  hides whatever winter damage is underneath.
                </p>
                <ul className="flex flex-col gap-3 mb-6 text-sm md:text-base text-foreground-400 leading-relaxed">
                  <li className="flex gap-3">
                    <i className="ri-arrow-right-s-line text-primary-500 mt-0.5" />
                    <span>
                      <strong className="text-foreground-200">
                        Clear leaves and debris
                      </strong>{" "}
                      off the lawn and out of the beds so grass can dry and
                      breathe
                    </span>
                  </li>
                  <li className="flex gap-3">
                    <i className="ri-arrow-right-s-line text-primary-500 mt-0.5" />
                    <span>
                      <strong className="text-foreground-200">
                        Tidy the beds
                      </strong>{" "}
                      and re-establish the edge line, which the frost has usually
                      blurred
                    </span>
                  </li>
                  <li className="flex gap-3">
                    <i className="ri-arrow-right-s-line text-primary-500 mt-0.5" />
                    <span>
                      <strong className="text-foreground-200">
                        Check for winter damage
                      </strong>{" "}
                      — heaved patches, crushed shrub branches, matted grass, salt
                      and grit along the walkway
                    </span>
                  </li>
                </ul>
                <p className="text-sm md:text-base text-foreground-400 leading-relaxed mb-6">
                  That&apos;s the same work a spring cleanup covers. Grass Crown
                  runs spring cleanups that include leaf removal, bed clearing,
                  and debris hauling, and doing it before the mower comes out
                  means the first cut is actually a cut rather than a mulch job.
                  The{" "}
                  <Link
                    to="/blog/spring-cleanup-central-ny"
                    className="text-primary-500 hover:text-primary-400 transition-colors duration-200"
                  >
                    spring cleanup checklist
                  </Link>{" "}
                  walks through the order.
                </p>

                {/* How short first time */}
                <h2 className="text-2xl md:text-3xl font-bold font-display text-foreground-100 mt-12 mb-4">
                  How Short to Cut the First Time
                </h2>
                <div className="ornament-divider max-w-[180px] mb-6">
                  <span>◆</span>
                </div>
                <p className="text-sm md:text-base text-foreground-400 leading-relaxed mb-4">
                  Set the mower high. The instinct after a long winter is to cut
                  it back hard and get the yard looking tidy in one pass, and
                  that&apos;s the single most common mistake of the season.
                </p>
                <p className="text-sm md:text-base text-foreground-400 leading-relaxed mb-4">
                  Grass that sat under snow comes out weak. Scalping it removes
                  the food-making leaf surface right when the plant is trying to
                  recover, and it exposes crowns and soil to the sun. General best
                  practice is to take off no more than roughly a third of the
                  blade height in a single pass — if the grass came out of winter
                  unusually long, that means a first cut at a higher setting and a
                  second pass a few days later rather than one aggressive cut.
                </p>
                <p className="text-sm md:text-base text-foreground-400 leading-relaxed mb-6">
                  Taller blades also shade the soil surface, which slows weed
                  germination and helps the lawn hold moisture as summer arrives.
                  Cutting high is not laziness; it&apos;s the easier path to a
                  healthier lawn. If you want cutting height and frequency covered
                  in more detail, the guide to{" "}
                  <Link
                    to="/blog/how-often-to-mow-lawn-central-ny"
                    className="text-primary-500 hover:text-primary-400 transition-colors duration-200"
                  >
                    how often to mow in Central NY
                  </Link>{" "}
                  goes further into it.
                </p>

                {/* Blade sharp */}
                <h2 className="text-2xl md:text-3xl font-bold font-display text-foreground-100 mt-12 mb-4">
                  Keep the Blade Sharp and the Deck Clean
                </h2>
                <div className="ornament-divider max-w-[180px] mb-6">
                  <span>◆</span>
                </div>
                <p className="text-sm md:text-base text-foreground-400 leading-relaxed mb-4">
                  A dull blade tears. You can usually spot it before you see the
                  blade itself: the lawn looks slightly frayed or straw-colored a
                  day or two after mowing, instead of clean and green. Sharpening
                  at the start of the season — and again partway through if you
                  mow often — is cheap compared to the damage a dull cut does.
                </p>
                <p className="text-sm md:text-base text-foreground-400 leading-relaxed mb-6">
                  The deck matters too. Grass caked under a deck from last season
                  blocks airflow, so clippings clump instead of dispersing, and it
                  spreads whatever was in the clippings across the lawn. Scrape it
                  out before the first mow and it won&apos;t follow you all season.
                </p>

                {/* Weekly vs bi-weekly */}
                <h2 className="text-2xl md:text-3xl font-bold font-display text-foreground-100 mt-12 mb-4">
                  Weekly vs. Bi-Weekly Once the Season Starts
                </h2>
                <div className="ornament-divider max-w-[180px] mb-6">
                  <span>◆</span>
                </div>
                <p className="text-sm md:text-base text-foreground-400 leading-relaxed mb-4">
                  Spring is the growth flush, and it&apos;s where the one-third
                  rule does the deciding for you. Grass that grows fast enough to
                  need cutting every five or six days is telling you something.
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
                  <div className="p-5 bg-background-100 border border-background-300/20">
                    <h3 className="text-base font-semibold font-display text-primary-500 mb-3">
                      Weekly
                    </h3>
                    <ul className="flex flex-col gap-2 text-sm text-foreground-400 leading-relaxed">
                      <li className="flex gap-2">
                        <i className="ri-check-line text-primary-500" />
                        Keeps up with the spring flush
                      </li>
                      <li className="flex gap-2">
                        <i className="ri-check-line text-primary-500" />
                        Never forces a heavy corrective cut
                      </li>
                      <li className="flex gap-2">
                        <i className="ri-check-line text-primary-500" />
                        Stripes stay crisp and even
                      </li>
                      <li className="flex gap-2">
                        <i className="ri-check-line text-primary-500" />
                        Best for a lawn you want looking sharp
                      </li>
                    </ul>
                  </div>
                  <div className="p-5 bg-background-100 border border-background-300/20">
                    <h3 className="text-base font-semibold font-display text-primary-500 mb-3">
                      Bi-Weekly
                    </h3>
                    <ul className="flex flex-col gap-2 text-sm text-foreground-400 leading-relaxed">
                      <li className="flex gap-2">
                        <i className="ri-check-line text-primary-500" />
                        Fits slower growth before and after the flush
                      </li>
                      <li className="flex gap-2">
                        <i className="ri-check-line text-primary-500" />
                        Less disruption on a simple, low-traffic yard
                      </li>
                      <li className="flex gap-2">
                        <i className="ri-check-line text-primary-500" />
                        Workable where the lawn is cut tall
                      </li>
                      <li className="flex gap-2">
                        <i className="ri-check-line text-primary-500" />
                        Harder to hold in a fast-growth stretch
                      </li>
                    </ul>
                  </div>
                </div>
                <p className="text-sm md:text-base text-foreground-400 leading-relaxed mb-6">
                  Grass Crown offers both schedules and will recommend one based
                  on how fast the lawn is actually growing rather than a fixed
                  promise. The honest trade-off: bi-weekly in the middle of the
                  flush usually means a heavier cut than the one-third rule
                  prefers, which is fine occasionally and not something to run
                  all season.
                </p>

                {/* Don't skip edging */}
                <h2 className="text-2xl md:text-3xl font-bold font-display text-foreground-100 mt-12 mb-4">
                  Don&apos;t Skip Edging and Cleanup
                </h2>
                <div className="ornament-divider max-w-[180px] mb-6">
                  <span>◆</span>
                </div>
                <p className="text-sm md:text-base text-foreground-400 leading-relaxed mb-4">
                  A mowed lawn with ragged edges doesn&apos;t look finished, no
                  matter how clean the cut is. Spring is when the line between bed
                  and turf has lost its definition — frost movement, winter debris,
                  grass creeping into beds.
                </p>
                <p className="text-sm md:text-base text-foreground-400 leading-relaxed mb-6">
                  String trimming handles what the mower can&apos;t reach along
                  foundations, fences, and bed curves; blade edging re-cuts the
                  actual edge so the bed reads as a bed again. Then the hard
                  surfaces: blowing down driveways, walkways, and patios so
                  clippings don&apos;t get tracked inside or washed into the storm
                  drain. Grass Crown does the blowing and cleanup after every
                  service visit, not just the first one of the year.
                </p>

                {/* When to bring in a crew */}
                <h2 className="text-2xl md:text-3xl font-bold font-display text-foreground-100 mt-12 mb-4">
                  When to Bring In a Crew Instead
                </h2>
                <div className="ornament-divider max-w-[180px] mb-6">
                  <span>◆</span>
                </div>
                <p className="text-sm md:text-base text-foreground-400 leading-relaxed mb-4">
                  Plenty of people mow their own lawn and do it well. But there
                  are a few situations where doing it yourself costs more than it
                  saves — mostly in time, and mostly in spring.
                </p>
                <ul className="flex flex-col gap-3 mb-6 text-sm md:text-base text-foreground-400 leading-relaxed">
                  <li className="flex gap-3">
                    <i className="ri-arrow-right-s-line text-primary-500 mt-0.5" />
                    <span>
                      <strong className="text-foreground-200">
                        A busy schedule
                      </strong>{" "}
                      — the spring flush doesn&apos;t wait for a free Saturday, and
                      a week late in May means a heavy cut
                    </span>
                  </li>
                  <li className="flex gap-3">
                    <i className="ri-arrow-right-s-line text-primary-500 mt-0.5" />
                    <span>
                      <strong className="text-foreground-200">
                        A large or complicated yard
                      </strong>{" "}
                      — slopes, multiple beds, gates, and tight corners turn a
                      forty-minute job into an afternoon
                    </span>
                  </li>
                  <li className="flex gap-3">
                    <i className="ri-arrow-right-s-line text-primary-500 mt-0.5" />
                    <span>
                      <strong className="text-foreground-200">
                        Wanting consistent stripes and a consistent cut
                      </strong>{" "}
                      — a professional striped finish depends on regular passes at
                      a consistent height, which is hard to hold on your own
                    </span>
                  </li>
                  <li className="flex gap-3">
                    <i className="ri-arrow-right-s-line text-primary-500 mt-0.5" />
                    <span>
                      <strong className="text-foreground-200">
                        Not wanting to deal with the equipment
                      </strong>{" "}
                      — sharpening, fuel, deck scraping, and the rest
                    </span>
                  </li>
                </ul>
                <p className="text-sm md:text-base text-foreground-400 leading-relaxed mb-6">
                  Grass Crown shows up when it says it will, keeps a consistent
                  schedule, and backs the work with a 100% satisfaction guarantee.
                  For homeowners who want the mowing dialed in and the beds handled
                  on the same visit, that&apos;s usually the whole point.
                </p>

                {/* FAQ */}
                <h2 className="text-2xl md:text-3xl font-bold font-display text-foreground-100 mt-12 mb-4">
                  Common Questions
                </h2>
                <div className="ornament-divider max-w-[180px] mb-6">
                  <span>◆</span>
                </div>
                <div className="flex flex-col gap-5">
                  <div>
                    <h3 className="text-lg font-semibold font-display text-foreground-100 mb-2">
                      What month should I start mowing in Central NY?
                    </h3>
                    <p className="text-sm md:text-base text-foreground-400 leading-relaxed">
                      There&apos;s no fixed month that works every year. The honest
                      guide is the lawn: start once the grass is actively growing,
                      the ground has firmed up enough to hold a mower, and no hard
                      frost is in the forecast. In a mild year that can come
                      earlier; after a cold, wet spring it can run noticeably
                      later. Watching the grass beats picking a date.
                    </p>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold font-display text-foreground-100 mb-2">
                      Should I mow if rain is coming?
                    </h3>
                    <p className="text-sm md:text-base text-foreground-400 leading-relaxed">
                      Better to wait. Mowing wet grass tears rather than cuts,
                      clumps badly, and compacts soil that&apos;s already holding
                      water — and spring soil is usually holding plenty. A day or
                      two of waiting costs almost nothing; a rutted lawn lasts all
                      season.
                    </p>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold font-display text-foreground-100 mb-2">
                      How short should the first cut be?
                    </h3>
                    <p className="text-sm md:text-base text-foreground-400 leading-relaxed">
                      Higher than you probably expect. Set the mower high and take
                      off roughly a third of the blade height at most. If the lawn
                      came out of winter long, do a higher pass first and come back
                      a few days later rather than taking it all in one cut.
                      Scalping a weak, just-woken lawn is the mistake to avoid.
                    </p>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold font-display text-foreground-100 mb-2">
                      Is weekly or bi-weekly better in spring?
                    </h3>
                    <p className="text-sm md:text-base text-foreground-400 leading-relaxed">
                      Weekly usually fits the spring flush best, because that&apos;s
                      when growth outpaces a two-week gap and bi-weekly turns into
                      a heavy corrective cut. Bi-weekly makes sense before growth
                      really takes off and again later in the season. Grass Crown
                      offers both and recommends one based on how fast the lawn is
                      growing.
                    </p>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold font-display text-foreground-100 mb-2">
                      Do I need a cleanup before the first mow?
                    </h3>
                    <p className="text-sm md:text-base text-foreground-400 leading-relaxed">
                      Yes, if there&apos;s leaf cover or winter debris. Mowing over
                      it shreds the material into the turf instead of removing it,
                      and it hides damage you&apos;d want to see. Clearing first
                      also lets the soil dry out, which is what makes the first cut
                      possible without rutting.
                    </p>
                  </div>
                </div>

                {/* CTA */}
                <div className="p-6 md:p-8 bg-primary-500/5 border border-primary-500/15 mt-10">
                  <h3 className="text-lg md:text-xl font-semibold font-display text-foreground-100 mb-3">
                    Ready to get the season started?
                  </h3>
                  <p className="text-sm text-foreground-400 leading-relaxed mb-5">
                    Grass Crown offers free estimates for mowing and spring
                    cleanup across Cicero and Central New York. Call{" "}
                    <a
                      href="tel:+13156638921"
                      className="text-primary-500 hover:text-primary-400 transition-colors duration-200"
                    >
                      (315) 663-8921
                    </a>{" "}
                    or send a request and we&apos;ll take a look at the property.
                  </p>
                  <div className="flex flex-col sm:flex-row gap-3">
                    <Link to="/estimate" className="btn-gold">
                      Request Free Estimate
                    </Link>
                    <Link to="/booking" className="btn-gold-outline">
                      Book a Service
                    </Link>
                  </div>
                </div>

                {/* Related */}
                <div className="mt-10 pt-8 border-t border-background-300/20">
                  <p className="text-sm text-foreground-500 mb-3">
                    More from Grass Crown
                  </p>
                  <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm">
                    <Link
                      to="/services/lawn-mowing"
                      className="text-primary-500 hover:text-primary-400 transition-colors duration-200"
                    >
                      Lawn mowing services
                    </Link>
                    <Link
                      to="/blog/how-often-to-mow-lawn-central-ny"
                      className="text-primary-500 hover:text-primary-400 transition-colors duration-200"
                    >
                      How often to mow in Central NY
                    </Link>
                    <Link
                      to="/blog/when-to-stop-mowing-lawn-for-winter-central-ny"
                      className="text-primary-500 hover:text-primary-400 transition-colors duration-200"
                    >
                      When to stop mowing for winter
                    </Link>
                    <Link
                      to="/blog"
                      className="text-primary-500 hover:text-primary-400 transition-colors duration-200"
                    >
                      All lawn and landscaping guides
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