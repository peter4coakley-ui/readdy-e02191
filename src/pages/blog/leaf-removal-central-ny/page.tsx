import { useEffect } from "react";
import { Link } from "react-router-dom";
import Navbar from "@/components/feature/Navbar";
import Footer from "@/components/feature/Footer";
import JsonLd from "@/components/base/JsonLd";
import { blogPosts } from "@/pages/blog/data";

const post = blogPosts.find((p) => p.slug === "leaf-removal-central-ny") ?? blogPosts[0];

const articleBody =
  "A thick layer of leaves left on a Central New York lawn over winter smothers turf, holds moisture against the grass, and invites mold and disease, and the bulk of leaf removal needs to happen after most leaves have dropped but before snow sticks. Leaves left in a matted, wet layer block light, seal the soil surface so air stops moving, and smother the crowns of the grass underneath. The leaves will break down, but only partly and slowly — a light scattering breaks down over winter, while a thick layer of oak or maple leaves stays intact and turns into a soggy mat. Mulch-mowing works when the layer is light enough that the mower can chop it into small pieces that settle between the blades; if you can still see whole leaves or rake up piles after a pass, the layer is too heavy and needs removing. In Central New York the timing principle is simple: wait until the bulk of the leaves have fallen, then clear them before lasting snow arrives. Wet late-season piles are harder to move, heavier to haul, and worse for the lawn. The options are mulch-mowing for light loads, raking and bagging for small yards, composting healthy leaves on site, or a professional cleanup for large properties, heavy oak and maple loads, and yards with many mature trees. Grass Crown Landscaping LLC, based in Cicero, NY, includes leaf removal, bed clearing and debris hauling in its fall seasonal cleanups, and every service visit ends with blowing so driveways, walkways and patios are left spotless, across Cicero, North Syracuse, Clay, Liverpool and the surrounding Central New York communities.";

const blogPostSchema = {
  "@context": "https://schema.org",
  "@type": "BlogPosting",
  headline: "Leaf Removal in Central NY: Why It Matters and When to Do It",
  description:
    "Why leaving leaves on a Central NY lawn causes problems, when to clear them before winter, and how a professional fall cleanup handles larger yards in Cicero.",
  datePublished: "2026-11-12",
  dateModified: "2026-11-12",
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
    "@id": "https://grasscrownlandscaping.com/blog/leaf-removal-central-ny",
  },
  image: post.thumbnail,
  articleBody: articleBody,
  inLanguage: "en-US",
};

export default function LeafRemovalCentralNy() {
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
                  Leaf Removal in Central NY: Why It Matters and When to Do It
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
                  A thick layer of leaves left on a Central New York lawn over
                  winter{" "}
                  <strong className="text-foreground-200">
                    smothers turf, holds moisture against the grass, and invites
                    mold and disease
                  </strong>
                  , and the bulk of leaf removal needs to happen after most
                  leaves have dropped but before snow sticks. In this part of the
                  state that usually means late October into November — but read
                  your own yard, because leaf drop moves differently from street
                  to street. Grass Crown handles leaf removal, bed clearing, and
                  debris hauling as part of its{" "}
                  <Link
                    to="/services/seasonal-cleanups"
                    className="text-primary-500 hover:text-primary-400 transition-colors duration-200"
                  >
                    seasonal cleanups
                  </Link>
                  .
                </p>

                {/* What a mat does */}
                <h2 className="text-2xl md:text-3xl font-bold font-display text-foreground-100 mt-12 mb-4">
                  What a Matted Leaf Layer Actually Does to Grass
                </h2>
                <div className="ornament-divider max-w-[180px] mb-6">
                  <span>◆</span>
                </div>
                <p className="text-sm md:text-base text-foreground-400 leading-relaxed mb-4">
                  Leaves aren&apos;t the problem. A sealed, wet mat is. Once
                  leaves get rained on and pack down, five things happen under
                  that layer:
                </p>
                <ul className="flex flex-col gap-3 mb-6 text-sm md:text-base text-foreground-400 leading-relaxed">
                  <li className="flex gap-3">
                    <i className="ri-arrow-right-s-line text-primary-500 mt-0.5" />
                    <span>
                      <strong className="text-foreground-200">
                        Light is blocked.
                      </strong>{" "}
                      Turf that stays covered for weeks stops photosynthesizing
                      and thins out — the grass is still alive, just starved.
                    </span>
                  </li>
                  <li className="flex gap-3">
                    <i className="ri-arrow-right-s-line text-primary-500 mt-0.5" />
                    <span>
                      <strong className="text-foreground-200">
                        Moisture gets trapped.
                      </strong>{" "}
                      A leaf mat holds water against the crown of the grass long
                      after the surrounding lawn has drained and dried.
                    </span>
                  </li>
                  <li className="flex gap-3">
                    <i className="ri-arrow-right-s-line text-primary-500 mt-0.5" />
                    <span>
                      <strong className="text-foreground-200">
                        Air stops moving.
                      </strong>{" "}
                      That still, humid pocket under the leaves is exactly what
                      fungal problems need to get started.
                    </span>
                  </li>
                  <li className="flex gap-3">
                    <i className="ri-arrow-right-s-line text-primary-500 mt-0.5" />
                    <span>
                      <strong className="text-foreground-200">
                        Crowns get smothered.
                      </strong>{" "}
                      Grass doesn&apos;t die from cold here as reliably as it dies
                      from being buried under wet debris for months.
                    </span>
                  </li>
                  <li className="flex gap-3">
                    <i className="ri-arrow-right-s-line text-primary-500 mt-0.5" />
                    <span>
                      <strong className="text-foreground-200">
                        Snow mold gets a head start.
                      </strong>{" "}
                      Snow sitting on top of a leaf mat is the classic setup for
                      the gray and pink patches that greet you at the spring thaw.
                    </span>
                  </li>
                </ul>
                <p className="text-sm md:text-base text-foreground-400 leading-relaxed mb-6">
                  Practically, this shows up in spring as thin, patchy, straw
                  colored areas where leaves sat longest — along the fence line,
                  under the maple, in the corner where the wind piles everything.
                  If your lawn comes back uneven every year, look at where the
                  leaves were sitting and you&apos;ll usually find the answer.
                </p>

                {/* Breakdown myth */}
                <h2 className="text-2xl md:text-3xl font-bold font-display text-foreground-100 mt-12 mb-4">
                  Why &ldquo;The Leaves Will Break Down&rdquo; Is Only Partly True
                </h2>
                <div className="ornament-divider max-w-[180px] mb-6">
                  <span>◆</span>
                </div>
                <p className="text-sm md:text-base text-foreground-400 leading-relaxed mb-4">
                  Leaves do break down — just not on the timeline people assume,
                  and not at every thickness. Decomposition needs air, moisture,
                  and soil contact. A thick pile has none of those at the bottom,
                  so what happens instead is that the top dries, the bottom turns
                  to slime, and the whole mass sits there until spring.
                </p>
                <p className="text-sm md:text-base text-foreground-400 leading-relaxed mb-4">
                  Thickness is the bigger variable. A thin scattering works its
                  way down between the blades over winter and is essentially free
                  mulch. Two or three inches of whole leaves will still be
                  recognizable leaves in March.
                </p>
                <p className="text-sm md:text-base text-foreground-400 leading-relaxed mb-6">
                  Leaf type matters too. Thin, small leaves break down far faster
                  than big, leathery ones. Oak leaves are the slowest of the
                  common leaves around here — tough, acidic, and slow to break
                  down even when shredded. Maple leaves are softer and faster, but
                  they also mat flat and tight when wet, which makes them worse
                  for smothering. A yard under mature oaks has a genuinely
                  different leaf situation than one with a single maple in the
                  front.
                </p>

                {/* How much is too much */}
                <h2 className="text-2xl md:text-3xl font-bold font-display text-foreground-100 mt-12 mb-4">
                  How Much Leaf Cover Is Too Much — and When Mulch-Mowing Is Enough
                </h2>
                <div className="ornament-divider max-w-[180px] mb-6">
                  <span>◆</span>
                </div>
                <p className="text-sm md:text-base text-foreground-400 leading-relaxed mb-4">
                  You don&apos;t need a measuring tool. Walk the lawn after most
                  leaves are down and look at what you can see.
                </p>
                <ul className="flex flex-col gap-3 mb-6 text-sm md:text-base text-foreground-400 leading-relaxed">
                  <li className="flex gap-3">
                    <i className="ri-check-line text-primary-500 mt-0.5" />
                    <span>
                      <strong className="text-foreground-200">
                        If you can still see plenty of green between the leaves,
                      </strong>{" "}
                      mulch-mowing will handle it. Run the mower over the lawn
                      with the blade at a normal height and let the chopped pieces
                      settle down between the blades.
                    </span>
                  </li>
                  <li className="flex gap-3">
                    <i className="ri-close-line text-primary-500 mt-0.5" />
                    <span>
                      <strong className="text-foreground-200">
                        If the lawn looks more brown-gold than green,
                      </strong>{" "}
                      you&apos;re past mulch-mowing. Running a mower over that
                      much material just chops it into a finer mat that packs
                      down harder.
                    </span>
                  </li>
                  <li className="flex gap-3">
                    <i className="ri-close-line text-primary-500 mt-0.5" />
                    <span>
                      <strong className="text-foreground-200">
                        If a single mower pass leaves windrows or visible whole
                        leaves,
                      </strong>{" "}
                      it needs to come off, not be chopped smaller.
                    </span>
                  </li>
                </ul>
                <p className="text-sm md:text-base text-foreground-400 leading-relaxed mb-6">
                  One caveat worth knowing: mulch-mowing is genuinely useful, but
                  it&apos;s a light-load tool. Do it repeatedly through the season
                  as leaves come down and it works well. Let everything accumulate
                  until the middle of November and then try to mulch-mow it in one
                  pass, and you&apos;ll usually just make a mess and stall the
                  mower.
                </p>

                {/* Timing */}
                <h2 className="text-2xl md:text-3xl font-bold font-display text-foreground-100 mt-12 mb-4">
                  When to Time Removal in Central NY
                </h2>
                <div className="ornament-divider max-w-[180px] mb-6">
                  <span>◆</span>
                </div>
                <p className="text-sm md:text-base text-foreground-400 leading-relaxed mb-4">
                  The principle holds every year even though the dates shift:{" "}
                  <strong className="text-foreground-200">
                    after the bulk of the leaves have fallen, before lasting snow
                  </strong>
                  . Clearing when half the leaves are still in the trees means a
                  second cleanup in three weeks. Waiting until the forecast shows
                  snow means working on wet, frozen, half-buried leaves — which is
                  harder on the lawn, harder on equipment, and usually turns into
                  a spring cleanup instead.
                </p>
                <p className="text-sm md:text-base text-foreground-400 leading-relaxed mb-4">
                  The wet-pile problem is worth spelling out. Dry leaves are
                  light, they blow into a pile, and they bag quickly. The same
                  volume of leaves after a week of November rain weighs several
                  times more, sticks to the turf, and has to be lifted rather
                  than swept. If you&apos;re doing it yourself, that difference is
                  the entire job.
                </p>
                <p className="text-sm md:text-base text-foreground-400 leading-relaxed mb-6">
                  This connects directly to the rest of your fall work — the{" "}
                  <Link
                    to="/blog/fall-lawn-care-checklist-cny"
                    className="text-primary-500 hover:text-primary-400 transition-colors duration-200"
                  >
                    fall lawn care checklist
                  </Link>{" "}
                  covers mowing height, aeration, and fertilizer timing around the
                  same window, and{" "}
                  <Link
                    to="/blog/winterize-garden-beds-central-ny"
                    className="text-primary-500 hover:text-primary-400 transition-colors duration-200"
                  >
                    winterizing garden beds
                  </Link>{" "}
                  covers what happens to the leaves that land in beds rather than
                  on grass. Both are worth reading before you decide what to hand
                  off.
                </p>

                {/* Options */}
                <h2 className="text-2xl md:text-3xl font-bold font-display text-foreground-100 mt-12 mb-4">
                  The Real Options: Mulch-Mow, Rake, Compost, or Hire It Out
                </h2>
                <div className="ornament-divider max-w-[180px] mb-6">
                  <span>◆</span>
                </div>

                <h3 className="text-lg md:text-xl font-semibold font-display text-foreground-100 mt-8 mb-3">
                  Mulch-mowing
                </h3>
                <p className="text-sm md:text-base text-foreground-400 leading-relaxed mb-4">
                  Free, fast, and good for the lawn — when the load is light and
                  you keep up with it. Falls apart on heavy loads, on wet leaves,
                  and on properties where leaves arrive all at once. Also not the
                  answer in beds, where chopped leaves sit against plants instead
                  of filtering down into turf.
                </p>

                <h3 className="text-lg md:text-xl font-semibold font-display text-foreground-100 mt-8 mb-3">
                  Raking and bagging
                </h3>
                <p className="text-sm md:text-base text-foreground-400 leading-relaxed mb-4">
                  Honest and effective for a small yard with a couple of trees.
                  Also the option most people abandon halfway through — the
                  raking is fine, the bagging and hauling is what kills it. If
                  you&apos;re going this route, do it in passes across the season
                  rather than one giant weekend, and use a tarp to drag piles
                  instead of carrying bags.
                </p>

                <h3 className="text-lg md:text-xl font-semibold font-display text-foreground-100 mt-8 mb-3">
                  Composting on site
                </h3>
                <p className="text-sm md:text-base text-foreground-400 leading-relaxed mb-4">
                  Worth doing if you have a real compost setup and the space for
                  it. The trade-offs are practical, not theoretical: whole leaves
                  compost slowly, they need to be shredded and turned, and a pile
                  that just sits becomes a wet mat with a dry top — the same
                  problem you were solving on the lawn, relocated. Oak leaves in
                  particular take a long time. Nutrient value is real but modest,
                  and it&apos;s a season-long process rather than a weekend
                  project. Diseased foliage shouldn&apos;t go in the pile at all.
                </p>

                <h3 className="text-lg md:text-xl font-semibold font-display text-foreground-100 mt-8 mb-3">
                  A professional cleanup
                </h3>
                <p className="text-sm md:text-base text-foreground-400 leading-relaxed mb-6">
                  The case for it isn&apos;t that the work is complicated —
                  it&apos;s volume, equipment, and disposal. Large lots, heavy oak
                  and maple loads, multiple mature trees, long property lines, and
                  beds that need clearing at the same time all point the same
                  direction. Crews use commercial blowers and vacuums to move
                  leaves into piles instead of raking them by hand, and they haul
                  the material off the property rather than leaving bags at the
                  curb for weeks. That last part — actually getting it gone — is
                  the piece most DIY cleanups never finish.
                </p>

                {/* What a pro cleanup includes */}
                <h2 className="text-2xl md:text-3xl font-bold font-display text-foreground-100 mt-12 mb-4">
                  What a Professional Fall Cleanup Actually Includes Here
                </h2>
                <div className="ornament-divider max-w-[180px] mb-6">
                  <span>◆</span>
                </div>
                <p className="text-sm md:text-base text-foreground-400 leading-relaxed mb-4">
                  Grass Crown&apos;s fall cleanups aren&apos;t just leaf pickup.
                  The scope is:
                </p>
                <ul className="flex flex-col gap-3 mb-6 text-sm md:text-base text-foreground-400 leading-relaxed">
                  <li className="flex gap-3">
                    <i className="ri-check-line text-primary-500 mt-0.5" />
                    <span>
                      <strong className="text-foreground-200">
                        Leaf removal
                      </strong>{" "}
                      from lawn, beds, and the corners where leaves collect
                    </span>
                  </li>
                  <li className="flex gap-3">
                    <i className="ri-check-line text-primary-500 mt-0.5" />
                    <span>
                      <strong className="text-foreground-200">
                        Bed clearing
                      </strong>{" "}
                      — pulled annuals, spent foliage, and the leaf layer sitting
                      on top of perennials
                    </span>
                  </li>
                  <li className="flex gap-3">
                    <i className="ri-check-line text-primary-500 mt-0.5" />
                    <span>
                      <strong className="text-foreground-200">
                        Debris hauling
                      </strong>{" "}
                      so nothing is left stacked in a corner or bagged by the
                      garage
                    </span>
                  </li>
                  <li className="flex gap-3">
                    <i className="ri-check-line text-primary-500 mt-0.5" />
                    <span>
                      <strong className="text-foreground-200">
                        Blowing down hard surfaces
                      </strong>{" "}
                      — driveways, walkways, and patios left spotless, which is
                      standard at the end of every Grass Crown visit
                    </span>
                  </li>
                </ul>
                <p className="text-sm md:text-base text-foreground-400 leading-relaxed mb-6">
                  Grass Crown Landscaping LLC is based in Cicero, NY and serves
                  Cicero, North Syracuse, Clay, Liverpool, and the surrounding
                  Central New York communities. The company is fully licensed and
                  insured, backs work with a 100% satisfaction guarantee, and
                  provides free, no-obligation estimates with transparent,
                  itemized pricing and no hidden fees. Cleanups run Monday through
                  Saturday, 7:00 AM to 7:00 PM.
                </p>

                {/* What to avoid */}
                <h2 className="text-2xl md:text-3xl font-bold font-display text-foreground-100 mt-12 mb-4">
                  What to Avoid
                </h2>
                <div className="ornament-divider max-w-[180px] mb-6">
                  <span>◆</span>
                </div>
                <ul className="flex flex-col gap-3 mb-6 text-sm md:text-base text-foreground-400 leading-relaxed">
                  <li className="flex gap-3">
                    <i className="ri-error-warning-line text-primary-500 mt-0.5" />
                    <span>
                      <strong className="text-foreground-200">
                        Leaving piles on the lawn all winter.
                      </strong>{" "}
                      Every pile is a dead patch in spring. If you rake into
                      piles, get them off the grass the same day — even if
                      they&apos;re only moved to a tarp at the edge.
                    </span>
                  </li>
                  <li className="flex gap-3">
                    <i className="ri-error-warning-line text-primary-500 mt-0.5" />
                    <span>
                      <strong className="text-foreground-200">
                        Raking wet mats.
                      </strong>{" "}
                      Wet leaves tear, smear, and stick, and raking them drags
                      turf with it. Wait for a dry stretch — it takes a fraction
                      of the time.
                    </span>
                  </li>
                  <li className="flex gap-3">
                    <i className="ri-error-warning-line text-primary-500 mt-0.5" />
                    <span>
                      <strong className="text-foreground-200">
                        Dumping leaves into beds.
                      </strong>{" "}
                      It looks like free mulch and behaves like a wet blanket on
                      top of perennials and crowns. Clear leaves out of beds
                      rather than piling them in.
                    </span>
                  </li>
                  <li className="flex gap-3">
                    <i className="ri-error-warning-line text-primary-500 mt-0.5" />
                    <span>
                      <strong className="text-foreground-200">
                        Waiting until snow is in the forecast.
                      </strong>{" "}
                      The window closes fast in November, and frozen ground
                      means the work either doesn&apos;t happen or happens badly.
                    </span>
                  </li>
                  <li className="flex gap-3">
                    <i className="ri-error-warning-line text-primary-500 mt-0.5" />
                    <span>
                      <strong className="text-foreground-200">
                        Mulching over the top of leaves.
                      </strong>{" "}
                      Fresh mulch laid on an uncleared leaf mat just seals the
                      mess in and holds moisture against the plants you were
                      trying to protect.
                    </span>
                  </li>
                </ul>

                {/* When to book */}
                <h2 className="text-2xl md:text-3xl font-bold font-display text-foreground-100 mt-12 mb-4">
                  When to Book a Cleanup in Cicero and Central NY
                </h2>
                <div className="ornament-divider max-w-[180px] mb-6">
                  <span>◆</span>
                </div>
                <p className="text-sm md:text-base text-foreground-400 leading-relaxed mb-4">
                  Fall cleanup season compresses into a short stretch, and
                  everyone in the neighborhood is looking for the same few good
                  weather windows. Booking ahead is the difference between a
                  cleanup done while the leaves are manageable and one done after
                  the first sticking snow.
                </p>
                <p className="text-sm md:text-base text-foreground-400 leading-relaxed mb-6">
                  If your yard has mature maples and oaks and you&apos;d rather
                  not spend three weekends hauling bags, this is the time to get
                  on the schedule. A free estimate will tell you exactly what
                  your property needs — leaf removal alone, or a full cleanup
                  with bed clearing and debris hauling. You can{" "}
                  <Link
                    to="/estimate"
                    className="text-primary-500 hover:text-primary-400 transition-colors duration-200"
                  >
                    request a free estimate
                  </Link>{" "}
                  any time, and booking ahead secures better availability.
                </p>

                {/* FAQ */}
                <h2 className="text-2xl md:text-3xl font-bold font-display text-foreground-100 mt-12 mb-4">
                  Leaf Removal Questions
                </h2>
                <div className="ornament-divider max-w-[180px] mb-6">
                  <span>◆</span>
                </div>

                <h3 className="text-lg md:text-xl font-semibold font-display text-foreground-100 mt-8 mb-3">
                  Can I leave the leaves under trees and shrubs?
                </h3>
                <p className="text-sm md:text-base text-foreground-400 leading-relaxed mb-4">
                  A thin, scattered layer under mature trees is fine and even
                  beneficial. A thick, packed layer sitting on top of low plants
                  or perennial crowns is not — it holds moisture against them all
                  winter. Clear it back from crowns and stems rather than assuming
                  &ldquo;under a tree&rdquo; is automatically safe.
                </p>

                <h3 className="text-lg md:text-xl font-semibold font-display text-foreground-100 mt-8 mb-3">
                  What happens if I wait until after the first snow?
                </h3>
                <p className="text-sm md:text-base text-foreground-400 leading-relaxed mb-4">
                  Usually one of two things: the cleanup gets pushed to spring,
                  meaning the lawn sat under a wet leaf mat all winter, or it gets
                  done in worse conditions with heavier, wetter material that
                  takes longer and costs more effort. Neither is the outcome you
                  want.
                </p>

                <h3 className="text-lg md:text-xl font-semibold font-display text-foreground-100 mt-8 mb-3">
                  Do leaves have to be bagged, or can they go somewhere on the property?
                </h3>
                <p className="text-sm md:text-base text-foreground-400 leading-relaxed mb-4">
                  They can stay on the property in a compost setup or a defined
                  brush area, but not in a pile on the lawn and not dumped in
                  beds. If you don&apos;t have a spot that&apos;s actually suited
                  to holding that volume, hauling them off is the cleaner answer.
                  Local disposal rules are worth checking before you plan around
                  curbside pickup.
                </p>

                <h3 className="text-lg md:text-xl font-semibold font-display text-foreground-100 mt-8 mb-3">
                  Is a cleanup worth it if I only have a couple of trees?
                </h3>
                <p className="text-sm md:text-base text-foreground-400 leading-relaxed mb-6">
                  Often no. A couple of trees and a modest lawn is very doable
                  yourself if you keep up with it in passes. The math changes when
                  there are several mature maples or oaks, long bed lines, or
                  leaves that blow in from neighboring properties — that&apos;s
                  when volume and hauling stop being a weekend job.
                </p>

                {/* CTA */}
                <div className="p-6 md:p-8 bg-primary-500/5 border border-primary-500/15 mt-8">
                  <h3 className="text-lg md:text-xl font-semibold font-display text-foreground-100 mb-3">
                    Get the leaves off before the snow stays
                  </h3>
                  <p className="text-sm text-foreground-400 leading-relaxed mb-5">
                    We&apos;ll look at what your property is actually dealing with
                    before quoting anything, so you know whether you need leaf
                    removal alone or a full cleanup with bed clearing and debris
                    hauling. Estimates are free and there&apos;s no obligation.
                    Call{" "}
                    <a
                      href="tel:+13156638921"
                      className="text-primary-500 hover:text-primary-400 transition-colors duration-200"
                    >
                      (315) 663-8921
                    </a>{" "}
                    or send us a request and we&apos;ll follow up.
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