import { useEffect } from "react";
import { Link } from "react-router-dom";
import Navbar from "@/components/feature/Navbar";
import Footer from "@/components/feature/Footer";
import JsonLd from "@/components/base/JsonLd";
import { blogPosts } from "@/pages/blog/data";

const post =
  blogPosts.find((p) => p.slug === "fall-cleanup-vs-spring-cleanup-central-ny") ??
  blogPosts[0];

const articleBody =
  "Fall cleanup and spring cleanup are not the same job done twice. A fall cleanup protects the property going into winter by removing leaves, clearing beds, cutting back spent perennials, and hauling the debris off the property, while a spring cleanup repairs what winter left behind by clearing winter debris, refreshing beds, and prepping soil and mulch for the growing season. Most Central New York properties benefit from both, because the work each one prevents lands on the other end of the season. Leaving a heavy leaf layer over winter can smother turf, trap moisture against grass crowns, stall air movement, and set up snow mold and patchy spring growth. Skipping a spring cleanup leaves matted debris, packed beds, and last year's spent foliage in place right when the lawn and beds need light and air the most. Grass Crown Landscaping LLC, based in Cicero, NY, offers spring and fall cleanup packages that include leaf removal, bed clearing, and debris hauling, alongside precision lawn mowing with weekly or bi-weekly schedules, trimming and edging, blowing and cleanup of driveways, walkways, and patios on every service visit, and mulch installation using a premium dark mulch. Cleanups pair naturally with mowing, mulching, and winter prep, and a custom scope covers properties with heavier loads or added work. Estimates are free, and the team serves Cicero and the surrounding Central New York communities.";

const blogPostSchema = {
  "@context": "https://schema.org",
  "@type": "BlogPosting",
  headline: "Fall Cleanup vs. Spring Cleanup in Central NY: Do You Need Both?",
  description:
    "Fall cleanups clear leaves before winter; spring cleanups repair what winter left. What each does, when one is enough, and why most Central NY yards need both.",
  datePublished: "2026-11-26",
  dateModified: "2026-11-26",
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
      "https://grasscrownlandscaping.com/blog/fall-cleanup-vs-spring-cleanup-central-ny",
  },
  image: post.thumbnail,
  articleBody: articleBody,
  inLanguage: "en-US",
};

export default function FallCleanupVsSpringCleanupCentralNy() {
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
                  Fall Cleanup vs. Spring Cleanup in Central NY: Do You Need Both?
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
                  They are two different jobs done at two different times of
                  year —{" "}
                  <strong className="text-foreground-200">
                    a fall cleanup protects the property going into winter, and a
                    spring cleanup repairs what winter left behind
                  </strong>
                  . Most properties around Cicero and Central New York benefit
                  from both, because the work one prevents shows up as the other
                  one&apos;s problem. Grass Crown runs both as cleanup packages
                  covering leaf removal, bed clearing, and debris hauling through
                  its{" "}
                  <Link
                    to="/services/seasonal-cleanups"
                    className="text-primary-500 hover:text-primary-400 transition-colors duration-200"
                  >
                    seasonal cleanups
                  </Link>
                  .
                </p>
                <p className="text-sm md:text-base text-foreground-400 leading-relaxed mb-6">
                  That said, &ldquo;you need both&rdquo; isn&apos;t an absolute.
                  Plenty of small, simple yards get by with one good cleanup a
                  year. Below is what each actually does, where the two overlap,
                  and how to tell honestly whether your property needs one or
                  both.
                </p>

                {/* Fall cleanup */}
                <h2 className="text-2xl md:text-3xl font-bold font-display text-foreground-100 mt-12 mb-4">
                  What a Fall Cleanup Actually Does
                </h2>
                <div className="ornament-divider max-w-[180px] mb-6">
                  <span>◆</span>
                </div>
                <p className="text-sm md:text-base text-foreground-400 leading-relaxed mb-4">
                  Fall cleanup is preventative work. Everything it does is aimed
                  at the six months the lawn and beds spend under snow and freeze,
                  which is when problems either get set up or get headed off.
                </p>

                <h3 className="text-lg md:text-xl font-semibold font-display text-foreground-100 mt-8 mb-3">
                  Leaf removal
                </h3>
                <p className="text-sm md:text-base text-foreground-400 leading-relaxed mb-4">
                  This is the core of it. A heavy leaf layer left over winter
                  blocks light, seals the soil surface so air stops moving, holds
                  moisture against grass crowns, and gives snow mold a head start.
                  Spring then reveals it as thin, straw-colored patches — usually
                  along the fence line, under the maples, in the corner where the
                  wind piles everything. If your lawn comes back uneven every
                  single year, the leaves are usually why. There&apos;s more
                  detail in the{" "}
                  <Link
                    to="/blog/leaf-removal-central-ny"
                    className="text-primary-500 hover:text-primary-400 transition-colors duration-200"
                  >
                    leaf removal guide
                  </Link>
                  .
                </p>

                <h3 className="text-lg md:text-xl font-semibold font-display text-foreground-100 mt-8 mb-3">
                  Clearing beds and cutting back spent perennials
                </h3>
                <p className="text-sm md:text-base text-foreground-400 leading-relaxed mb-4">
                  Beds collect their own leaf layer, plus collapsed annuals, spent
                  perennials, and whatever blew in from the neighbor&apos;s oak.
                  Left there, it packs down over perennials and crowns and stays
                  wet all winter. Fall is also when the spent top growth comes
                  off — though not everything should be cut to the ground, and
                  getting that distinction right matters. Grasses left standing,
                  seed heads left for the birds, spring bloomers left alone
                  until after they flower — that&apos;s a real judgment call per
                  plant, not a blanket mow-down.
                </p>

                <h3 className="text-lg md:text-xl font-semibold font-display text-foreground-100 mt-8 mb-3">
                  Debris hauling
                </h3>
                <p className="text-sm md:text-base text-foreground-400 leading-relaxed mb-4">
                  The step most DIY cleanups never finish. Bags stack up by the
                  garage, a pile sits behind the shed, and then it snows. Hauling
                  gets the material off the property entirely, which is what
                  actually keeps it from becoming a spring problem. Grass Crown&apos;s
                  fall packages include leaf removal, bed clearing, and debris
                  hauling together, so nothing is left half-finished.
                </p>

                {/* Spring cleanup */}
                <h2 className="text-2xl md:text-3xl font-bold font-display text-foreground-100 mt-12 mb-4">
                  What a Spring Cleanup Actually Does
                </h2>
                <div className="ornament-divider max-w-[180px] mb-6">
                  <span>◆</span>
                </div>
                <p className="text-sm md:text-base text-foreground-400 leading-relaxed mb-4">
                  Spring cleanup is repair and reset work. Winter leaves behind
                  matted grass, crushed shrub branches, sand and grit off the
                  roads, leaf debris that blew in after your fall cleanup, and
                  beds that have flattened into a packed, gray-looking surface.
                  The job is to clear that out and get soil and mulch ready right
                  as growth starts.
                </p>
                <ul className="flex flex-col gap-3 mb-6 text-sm md:text-base text-foreground-400 leading-relaxed">
                  <li className="flex gap-3">
                    <i className="ri-arrow-right-s-line text-primary-500 mt-0.5" />
                    <span>
                      <strong className="text-foreground-200">
                        Clearing winter debris
                      </strong>{" "}
                      from lawn, beds, and along the foundation — the material
                      that arrived after you finished in the fall
                    </span>
                  </li>
                  <li className="flex gap-3">
                    <i className="ri-arrow-right-s-line text-primary-500 mt-0.5" />
                    <span>
                      <strong className="text-foreground-200">
                        Refreshing beds
                      </strong>{" "}
                      — raking out the packed surface, cleaning up winter-killed
                      stems, and redefining the edge line so the bed reads as a
                      bed again
                    </span>
                  </li>
                  <li className="flex gap-3">
                    <i className="ri-arrow-right-s-line text-primary-500 mt-0.5" />
                    <span>
                      <strong className="text-foreground-200">
                        Prepping for the growing season
                      </strong>{" "}
                      — soil that can take air and water again, beds ready for
                      fresh mulch once the soil has warmed
                    </span>
                  </li>
                </ul>
                <p className="text-sm md:text-base text-foreground-400 leading-relaxed mb-6">
                  One thing worth knowing: a spring cleanup is not a substitute
                  for aeration or fertilizer, and it isn&apos;t the same as
                  mulching. It&apos;s the reset that has to happen before those
                  make sense. If you want the full seasonal task list in order,
                  the{" "}
                  <Link
                    to="/blog/spring-cleanup-central-ny"
                    className="text-primary-500 hover:text-primary-400 transition-colors duration-200"
                  >
                    spring cleanup checklist
                  </Link>{" "}
                  covers it step by step.
                </p>

                {/* Side by side */}
                <h2 className="text-2xl md:text-3xl font-bold font-display text-foreground-100 mt-12 mb-4">
                  Side by Side: What Each One Handles
                </h2>
                <div className="ornament-divider max-w-[180px] mb-6">
                  <span>◆</span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
                  <div className="p-5 bg-background-100 border border-background-300/20">
                    <h3 className="text-base font-semibold font-display text-primary-500 mb-3">
                      Fall Cleanup
                    </h3>
                    <ul className="flex flex-col gap-2 text-sm text-foreground-400 leading-relaxed">
                      <li className="flex gap-2">
                        <i className="ri-check-line text-primary-500" />
                        Removes heavy leaf cover
                      </li>
                      <li className="flex gap-2">
                        <i className="ri-check-line text-primary-500" />
                        Clears beds of leaf layer and spent annuals
                      </li>
                      <li className="flex gap-2">
                        <i className="ri-check-line text-primary-500" />
                        Cuts back only what should be cut
                      </li>
                      <li className="flex gap-2">
                        <i className="ri-check-line text-primary-500" />
                        Hauls everything off the property
                      </li>
                      <li className="flex gap-2">
                        <i className="ri-check-line text-primary-500" />
                        Prevents winter smothering and snow mold
                      </li>
                      <li className="flex gap-2">
                        <i className="ri-check-line text-primary-500" />
                        Sets up winter prep and a cleaner spring
                      </li>
                    </ul>
                  </div>
                  <div className="p-5 bg-background-100 border border-background-300/20">
                    <h3 className="text-base font-semibold font-display text-primary-500 mb-3">
                      Spring Cleanup
                    </h3>
                    <ul className="flex flex-col gap-2 text-sm text-foreground-400 leading-relaxed">
                      <li className="flex gap-2">
                        <i className="ri-check-line text-primary-500" />
                        Clears winter debris and grit
                      </li>
                      <li className="flex gap-2">
                        <i className="ri-check-line text-primary-500" />
                        Rakes out packed, flattened beds
                      </li>
                      <li className="flex gap-2">
                        <i className="ri-check-line text-primary-500" />
                        Removes winter-killed stems and broken branches
                      </li>
                      <li className="flex gap-2">
                        <i className="ri-check-line text-primary-500" />
                        Re-cuts bed edges
                      </li>
                      <li className="flex gap-2">
                        <i className="ri-check-line text-primary-500" />
                        Preps soil and beds for mulch
                      </li>
                      <li className="flex gap-2">
                        <i className="ri-check-line text-primary-500" />
                        Gives new growth room and light
                      </li>
                    </ul>
                  </div>
                </div>
                <p className="text-sm md:text-base text-foreground-400 leading-relaxed mb-6">
                  The overlap is real — both involve clearing debris and tidying
                  beds — which is why people assume they&apos;re interchangeable.
                  They aren&apos;t. Fall work is about what stays on the property
                  through winter. Spring work is about what winter left on it.
                </p>

                {/* Can you skip one */}
                <h2 className="text-2xl md:text-3xl font-bold font-display text-foreground-100 mt-12 mb-4">
                  Can You Skip One? When It&apos;s Actually Reasonable
                </h2>
                <div className="ornament-divider max-w-[180px] mb-6">
                  <span>◆</span>
                </div>
                <p className="text-sm md:text-base text-foreground-400 leading-relaxed mb-4">
                  Sometimes yes. Being straight about it is more useful than
                  selling both to everyone.
                </p>
                <p className="text-sm md:text-base text-foreground-400 leading-relaxed mb-4">
                  <strong className="text-foreground-200">
                    A spring cleanup alone can be enough
                  </strong>{" "}
                  on a small, open lot with one or two trees, where leaves blow
                  out rather than settle, and where the lawn is mowed regularly
                  so nothing gets buried. You&apos;ll spend more time on the
                  spring end because you&apos;re dealing with what sat all winter,
                  but the property will recover.
                </p>
                <p className="text-sm md:text-base text-foreground-400 leading-relaxed mb-4">
                  <strong className="text-foreground-200">
                    A fall cleanup alone can be enough
                  </strong>{" "}
                  if the yard is simple, beds are minimal, and you genuinely keep
                  up with light raking or mulch-mowing yourself in spring. Fall is
                  the higher-value visit of the two, because it prevents damage
                  rather than repairing it.
                </p>
                <p className="text-sm md:text-base text-foreground-400 leading-relaxed mb-6">
                  <strong className="text-foreground-200">
                    Skipping fall is the riskier choice.
                  </strong>{" "}
                  Anything that sits under wet leaves for four or five months
                  comes out worse — turf, perennials, low shrubs. A spring cleanup
                  can fix the appearance, but it can&apos;t undo a winter of
                  smothered crowns.
                </p>

                {/* Why only one costs you */}
                <h2 className="text-2xl md:text-3xl font-bold font-display text-foreground-100 mt-12 mb-4">
                  Why Doing Only One Costs You on the Other End
                </h2>
                <div className="ornament-divider max-w-[180px] mb-6">
                  <span>◆</span>
                </div>
                <p className="text-sm md:text-base text-foreground-400 leading-relaxed mb-4">
                  Skip fall and your spring cleanup gets bigger and slower. Wet,
                  matted leaves have to be lifted rather than swept, beds take
                  longer to rake out, and turf underneath is thin enough that you
                  may be talking about overseeding rather than just cleaning.
                </p>
                <p className="text-sm md:text-base text-foreground-400 leading-relaxed mb-6">
                  Skip spring and the fall work is partly wasted — beds that were
                  clean in November come out of winter packed and flat, edges have
                  lost their line, and you start the growing season behind. Either
                  way you&apos;re paying for the same ground twice, just at a worse
                  time. Doing both at the right moments is usually cheaper than
                  doing one badly and fixing it later.
                </p>

                {/* Timing */}
                <h2 className="text-2xl md:text-3xl font-bold font-display text-foreground-100 mt-12 mb-4">
                  How Central NY&apos;s Seasons Set the Calendar
                </h2>
                <div className="ornament-divider max-w-[180px] mb-6">
                  <span>◆</span>
                </div>
                <p className="text-sm md:text-base text-foreground-400 leading-relaxed mb-4">
                  Both cleanups are timing jobs, and the timing here comes from
                  leaf drop and ground freeze rather than a date on a calendar.
                </p>
                <p className="text-sm md:text-base text-foreground-400 leading-relaxed mb-4">
                  <strong className="text-foreground-200">Fall:</strong> the
                  window opens once the bulk of the leaves have come down and
                  closes when snow starts sticking. That&apos;s roughly late
                  October into November, but leaf drop moves street to street, and
                  a yard under mature oaks runs later than one with a single
                  maple. Clearing too early means a second pass in three weeks.
                  Waiting for the first snow forecast means working on wet, frozen,
                  half-buried leaves, which is harder on turf and equipment both.
                </p>
                <p className="text-sm md:text-base text-foreground-400 leading-relaxed mb-6">
                  <strong className="text-foreground-200">Spring:</strong> the
                  window opens once the ground has thawed enough to work on
                  without rutting it and the worst of the frost heaving has passed.
                  Going too early is a real mistake — raking a soft, half-thawed
                  lawn drags roots and compacts soil. The larger point is that
                  spring cleanups compress into a short, crowded stretch, and so
                  do fall cleanups. Booking ahead is the difference between getting
                  the right window and getting whatever is left.
                </p>

                {/* Pairs with */}
                <h2 className="text-2xl md:text-3xl font-bold font-display text-foreground-100 mt-12 mb-4">
                  How Cleanups Pair With Mowing, Mulching, and Winter Prep
                </h2>
                <div className="ornament-divider max-w-[180px] mb-6">
                  <span>◆</span>
                </div>
                <p className="text-sm md:text-base text-foreground-400 leading-relaxed mb-4">
                  A cleanup is rarely the whole story, and it&apos;s easier to
                  think of it as the reset that makes everything else work.
                </p>
                <ul className="flex flex-col gap-3 mb-6 text-sm md:text-base text-foreground-400 leading-relaxed">
                  <li className="flex gap-3">
                    <i className="ri-arrow-right-s-line text-primary-500 mt-0.5" />
                    <span>
                      <strong className="text-foreground-200">
                        With mowing
                      </strong>{" "}
                      — regular mowing keeps the lawn from burying itself, and
                      Grass Crown&apos;s weekly or bi-weekly precision cuts also
                      include blowing down driveways, walkways, and patios on
                      every visit, so hard surfaces never sit under clippings in
                      the first place
                    </span>
                  </li>
                  <li className="flex gap-3">
                    <i className="ri-arrow-right-s-line text-primary-500 mt-0.5" />
                    <span>
                      <strong className="text-foreground-200">
                        With mulching
                      </strong>{" "}
                      — spring cleanup comes first, then mulch goes down once the
                      soil has warmed. Mulching on top of an uncleared leaf mat
                      seals the mess in and holds moisture against the plants.
                    </span>
                  </li>
                  <li className="flex gap-3">
                    <i className="ri-arrow-right-s-line text-primary-500 mt-0.5" />
                    <span>
                      <strong className="text-foreground-200">
                        With winter prep
                      </strong>{" "}
                      — fall cleanup clears the ground so beds can be cut back and
                      mulched properly before the freeze, rather than around a
                      layer of leaves
                    </span>
                  </li>
                  <li className="flex gap-3">
                    <i className="ri-arrow-right-s-line text-primary-500 mt-0.5" />
                    <span>
                      <strong className="text-foreground-200">
                        With trimming and edging
                      </strong>{" "}
                      — string trimming and blade edging re-establish the line
                      between bed and turf, which is the difference between a
                      cleared yard and a finished one
                    </span>
                  </li>
                </ul>
                <p className="text-sm md:text-base text-foreground-400 leading-relaxed mb-6">
                  If you want the fall sequence in order — mowing height, leaves,
                  aeration, fertilizer — the{" "}
                  <Link
                    to="/blog/fall-lawn-care-checklist-cny"
                    className="text-primary-500 hover:text-primary-400 transition-colors duration-200"
                  >
                    fall lawn care checklist
                  </Link>{" "}
                  walks through it.
                </p>

                {/* Package vs custom */}
                <h2 className="text-2xl md:text-3xl font-bold font-display text-foreground-100 mt-12 mb-4">
                  Package vs. Custom Job: What&apos;s the Difference
                </h2>
                <div className="ornament-divider max-w-[180px] mb-6">
                  <span>◆</span>
                </div>
                <p className="text-sm md:text-base text-foreground-400 leading-relaxed mb-4">
                  A cleanup package is the standard scope: leaf removal, bed
                  clearing, and debris hauling, with hard surfaces blown down at
                  the end so nothing is left tracked across the driveway. That
                  covers the large majority of properties, and it&apos;s what a
                  spring or fall package from Grass Crown includes.
                </p>
                <p className="text-sm md:text-base text-foreground-400 leading-relaxed mb-6">
                  A custom job is for when the property doesn&apos;t fit the
                  standard shape — very heavy leaf volume across multiple mature
                  trees, long bed lines, overgrown or neglected beds that need real
                  clearing rather than raking, brush and branch removal, or a bed
                  refresh with new mulch on the same visit. Grass Crown offers
                  custom services with a free consultation precisely because the
                  standard package isn&apos;t the answer for every yard. Worth
                  saying plainly: if your property falls into the standard scope,
                  that&apos;s what you&apos;ll be quoted — nobody needs to buy more
                  than the property requires.
                </p>

                {/* Estimate */}
                <h2 className="text-2xl md:text-3xl font-bold font-display text-foreground-100 mt-12 mb-4">
                  How to Get an Estimate
                </h2>
                <div className="ornament-divider max-w-[180px] mb-6">
                  <span>◆</span>
                </div>
                <p className="text-sm md:text-base text-foreground-400 leading-relaxed mb-4">
                  Cleanup pricing depends on leaf volume, bed square footage, how
                  much debris has to be hauled, and access — which is why an
                  honest estimate starts with a look at the property rather than a
                  flat number over the phone. A few things help the visit go
                  faster: tell us roughly how many mature trees you have, whether
                  beds run along the whole front or just a section, whether there
                  is a back gate or fence to work around, and whether anything has
                  been neglected for more than a season.
                </p>
                <p className="text-sm md:text-base text-foreground-400 leading-relaxed mb-6">
                  Estimates are free and there&apos;s no obligation. Grass Crown is
                  local to Cicero and works a compact service area across Cicero
                  and Central New York, which is part of why arrival windows and
                  scheduling stay reliable. The team is fully licensed and insured
                  and backs the work with a 100% satisfaction guarantee.
                </p>

                {/* CTA */}
                <div className="p-6 md:p-8 bg-primary-500/5 border border-primary-500/15 mt-8">
                  <h3 className="text-lg md:text-xl font-semibold font-display text-foreground-100 mb-3">
                    Not sure whether you need one cleanup or both?
                  </h3>
                  <p className="text-sm text-foreground-400 leading-relaxed mb-5">
                    Tell us about the property and we&apos;ll say honestly which
                    one makes sense — fall, spring, or the pair — before quoting
                    anything. Call{" "}
                    <a
                      href="tel:+13156638921"
                      className="text-primary-500 hover:text-primary-400 transition-colors duration-200"
                    >
                      (315) 663-8921
                    </a>{" "}
                    for a free estimate, or send a request and we&apos;ll follow
                    up.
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
                      to="/"
                      className="text-primary-500 hover:text-primary-400 transition-colors duration-200"
                    >
                      Home
                    </Link>
                    <Link
                      to="/blog"
                      className="text-primary-500 hover:text-primary-400 transition-colors duration-200"
                    >
                      All lawn and landscaping guides
                    </Link>
                    <Link
                      to="/services/seasonal-cleanups"
                      className="text-primary-500 hover:text-primary-400 transition-colors duration-200"
                    >
                      Seasonal cleanups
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