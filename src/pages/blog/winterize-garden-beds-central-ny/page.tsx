import { useEffect } from "react";
import { Link } from "react-router-dom";
import Navbar from "@/components/feature/Navbar";
import Footer from "@/components/feature/Footer";
import JsonLd from "@/components/base/JsonLd";
import { blogPosts } from "@/pages/blog/data";

const post =
  blogPosts.find((p) => p.slug === "winterize-garden-beds-central-ny") ??
  blogPosts[0];

const articleBody =
  "In Central New York, garden beds should be winterized after the first hard frost and before the ground freezes, which usually lands in late October into November. The work itself is straightforward: pull spent annuals, cut back only the perennials that should be cut, clear matted leaves instead of leaving them packed down, weed the beds while the soil is still workable, and mulch once the soil has cooled rather than while it is still warm. Not every plant should go to the ground. Leaving stems and seed heads standing feeds pollinators and adds winter interest, and cutting some shrubs and perennials hard in fall removes the buds they will bloom on next spring. Timing matters more than effort. Cleaning beds too early in a mild autumn can push fresh growth that then gets killed, and mulching while soil is warm traps heat and moisture that invite crown rot. Clear leaves rather than letting them mat down, because a wet matted layer blocks air and can smother low plants and crowns through winter. Keep mulch pulled back a few inches from crowns, trunks and stems so rodents and moisture are not held against the plant. Newly planted shrubs and young perennials benefit from a little extra protection going into their first winter, and watering them deeply before the ground freezes helps. Common mistakes include cutting everything to the ground, piling mulch into cones against trunks, leaving heavy leaf cover on beds, and cleaning up so early that plants break dormancy again. Grass Crown Landscaping LLC, based in Cicero, NY, handles leaf removal, bed clearing and debris hauling as part of its fall cleanup service, along with premium dark mulch installation, across Cicero, North Syracuse, Clay, Liverpool and the surrounding Central New York communities.";

const blogPostSchema = {
  "@context": "https://schema.org",
  "@type": "BlogPosting",
  headline: "How to Winterize Garden Beds in Central New York",
  description:
    "A Central NY bed winterizing guide: timing after hard frost, what to cut back and what to leave, leaf cleanup, and the right mulch depth.",
  datePublished: "2026-11-04",
  dateModified: "2026-11-04",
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
      "https://grasscrownlandscaping.com/blog/winterize-garden-beds-central-ny",
  },
  image: post.thumbnail,
  articleBody: articleBody,
  inLanguage: "en-US",
};

export default function WinterizeGardenBedsCentralNy() {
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
                  How to Winterize Garden Beds in Central New York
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
                  In Central New York, garden beds should be winterized{" "}
                  <strong className="text-foreground-200">
                    after the first hard frost and before the ground freezes
                  </strong>
                  , which usually means late October into November. The work is
                  mostly cleanup: pull spent annuals, cut back only the plants
                  that should be cut, clear matted leaves, weed while the soil
                  still moves, and mulch once the soil has cooled. Not everything
                  should go to the ground — leaving some stems and seed heads
                  standing helps pollinators and gives beds winter interest.
                  Grass Crown handles leaf removal, bed clearing, and debris
                  hauling as part of its{" "}
                  <Link
                    to="/services/seasonal-cleanups"
                    className="text-primary-500 hover:text-primary-400 transition-colors duration-200"
                  >
                    fall cleanup service
                  </Link>
                  .
                </p>

                {/* Timing */}
                <h2 className="text-2xl md:text-3xl font-bold font-display text-foreground-100 mt-12 mb-4">
                  Timing It Right: After Hard Frost, Before the Ground Freezes
                </h2>
                <div className="ornament-divider max-w-[180px] mb-6">
                  <span>◆</span>
                </div>
                <p className="text-sm md:text-base text-foreground-400 leading-relaxed mb-4">
                  Two markers matter, and they close in on each other quickly
                  here. The first is a hard frost — a night cold enough to
                  blacken annuals and stop top growth. The second is the ground
                  actually freezing, after which you can&apos;t pull weeds, work
                  soil, or plant anything cleanly.
                </p>
                <p className="text-sm md:text-base text-foreground-400 leading-relaxed mb-4">
                  Between those two markers is the window. It&apos;s usually a
                  few weeks wide, and it&apos;s why fall cleanups fill up fast —
                  everyone is chasing the same good weather. Booking ahead is
                  the reason some yards get cleaned in the ideal window and
                  others get cleaned after the first snow.
                </p>
                <p className="text-sm md:text-base text-foreground-400 leading-relaxed mb-6">
                  The mistake is going too early. Cleaning beds in a mild October
                  can push one more flush of soft growth that has no time to
                  harden off, and that growth dies back and leaves the plant in
                  worse shape than if you had simply waited. Let the plant tell
                  you it&apos;s finished rather than the calendar.
                </p>

                {/* Remove annuals */}
                <h2 className="text-2xl md:text-3xl font-bold font-display text-foreground-100 mt-12 mb-4">
                  Remove Spent Annuals and Any Diseased Foliage
                </h2>
                <div className="ornament-divider max-w-[180px] mb-6">
                  <span>◆</span>
                </div>
                <p className="text-sm md:text-base text-foreground-400 leading-relaxed mb-4">
                  Annuals are done for good once frost hits. Pull them roots and
                  all — don&apos;t cut them at soil level and leave the root
                  mass to rot in the bed over winter. If a plant was struggling
                  all season, get it out rather than leaving it as cover.
                </p>
                <p className="text-sm md:text-base text-foreground-400 leading-relaxed mb-6">
                  Diseased foliage is the one category that should always leave
                  the property rather than go into the bed or a backyard compost
                  pile. Mildewed leaves, spotted foliage, and anything that
                  looked wrong all summer carries the problem into next season.
                  Healthy spent foliage is different — that can be composted or
                  left as a thin layer.
                </p>

                {/* Cut back vs leave */}
                <h2 className="text-2xl md:text-3xl font-bold font-display text-foreground-100 mt-12 mb-4">
                  What to Cut Back and What to Leave Standing
                </h2>
                <div className="ornament-divider max-w-[180px] mb-6">
                  <span>◆</span>
                </div>
                <p className="text-sm md:text-base text-foreground-400 leading-relaxed mb-4">
                  This is where the most damage gets done, and it&apos;s almost
                  always from cutting too much. A clean, empty bed looks tidy in
                  November and is a worse bed in May.
                </p>
                <h3 className="text-lg md:text-xl font-semibold font-display text-foreground-100 mt-8 mb-3">
                  Safe to cut to the ground
                </h3>
                <p className="text-sm md:text-base text-foreground-400 leading-relaxed mb-4">
                  Herbaceous perennials that die back completely — hostas,
                  daylilies, peonies, coneflower foliage, and similar. Once the
                  foliage is brown and limp, there&apos;s nothing left to protect
                  and cutting it back removes disease cover and slug habitat.
                </p>
                <h3 className="text-lg md:text-xl font-semibold font-display text-foreground-100 mt-8 mb-3">
                  Leave standing through winter
                </h3>
                <p className="text-sm md:text-base text-foreground-400 leading-relaxed mb-4">
                  Coneflower and black-eyed Susan seed heads, sedum, ornamental
                  grasses, and anything with a hollow stem that cavity-nesting
                  bees use. Seed heads feed birds through the cold months, the
                  stems hold snow and add shape, and the hollows shelter insects
                  that emerge in spring. Cut these in late winter or early spring
                  instead — not now.
                </p>
                <h3 className="text-lg md:text-xl font-semibold font-display text-foreground-100 mt-8 mb-3">
                  Do not prune spring bloomers in fall
                </h3>
                <p className="text-sm md:text-base text-foreground-400 leading-relaxed mb-6">
                  Anything that flowers on old wood — lilac, forsythia, and
                  spring-blooming spirea among them — has already set next
                  spring&apos;s buds. Cutting it back in fall removes the
                  flowers, and it won&apos;t bloom again until the following
                  year. For plant-specific timing, a local nursery or your county
                  extension office is the right place to confirm before you cut.
                </p>

                {/* Leaves */}
                <h2 className="text-2xl md:text-3xl font-bold font-display text-foreground-100 mt-12 mb-4">
                  Clear the Leaves Instead of Letting Them Mat Down
                </h2>
                <div className="ornament-divider max-w-[180px] mb-6">
                  <span>◆</span>
                </div>
                <p className="text-sm md:text-base text-foreground-400 leading-relaxed mb-4">
                  A light scattering of leaves is fine. A matted, wet layer is
                  not. When leaves pack down and stay wet, they seal the soil
                  surface — air stops moving, low-growing plants and crowns sit
                  under a soggy blanket for months, and rot sets in. That&apos;s
                  the real difference between &ldquo;leaves as mulch&rdquo; and
                  &ldquo;leaves as a problem.&rdquo;
                </p>
                <p className="text-sm md:text-base text-foreground-400 leading-relaxed mb-6">
                  Clear beds, then deal with the lawn separately. Leaves left on
                  turf through winter cause their own set of problems, which is
                  covered in the{" "}
                  <Link
                    to="/blog/fall-lawn-care-checklist-cny"
                    className="text-primary-500 hover:text-primary-400 transition-colors duration-200"
                  >
                    fall lawn care checklist
                  </Link>
                  . Removing and hauling the volume is the part most homeowners
                  underestimate — it&apos;s the single biggest reason a DIY
                  cleanup stalls halfway through.
                </p>

                {/* Weeds */}
                <h2 className="text-2xl md:text-3xl font-bold font-display text-foreground-100 mt-12 mb-4">
                  Weed Before You Mulch
                </h2>
                <div className="ornament-divider max-w-[180px] mb-6">
                  <span>◆</span>
                </div>
                <p className="text-sm md:text-base text-foreground-400 leading-relaxed mb-6">
                  Mulch suppresses weeds — it doesn&apos;t eliminate the ones
                  already growing. Weeding after mulching means either digging
                  through fresh material or, more often, not doing it at all.
                  Pull weeds while the soil is still workable, get the roots, and
                  especially catch anything perennial that overwinters in the
                  bed. Whatever you leave now comes back stronger in spring, and
                  you&apos;ll be fighting it through fresh mulch in April.
                </p>

                {/* Mulch depth */}
                <h2 className="text-2xl md:text-3xl font-bold font-display text-foreground-100 mt-12 mb-4">
                  Mulch Depth and Keeping Mulch off Crowns and Trunks
                </h2>
                <div className="ornament-divider max-w-[180px] mb-6">
                  <span>◆</span>
                </div>
                <p className="text-sm md:text-base text-foreground-400 leading-relaxed mb-4">
                  Two to three inches is the working range on established beds.
                  More than that and you bury the crowns you were trying to
                  protect. Fresh beds or beds that were never properly mulched
                  can go a little deeper, but the ceiling is still about four
                  inches — past that, water and air stop reaching the soil.
                </p>
                <p className="text-sm md:text-base text-foreground-400 leading-relaxed mb-4">
                  Mulch after the soil has cooled, not while it&apos;s still
                  holding summer warmth. Mulching warm soil traps heat and
                  moisture against crowns and stems, which is exactly the
                  condition that produces crown rot and rodent damage going into
                  winter. If you&apos;re mulching in early October because the
                  beds look tired, you&apos;re a few weeks early.
                </p>
                <p className="text-sm md:text-base text-foreground-400 leading-relaxed mb-4">
                  Then keep it off the plants. Pull mulch back two to three
                  inches from trunks, shrub stems, and perennial crowns so
                  nothing is pressed against the plant through the wet months.
                  The mulch volcano — a cone piled up a tree trunk — is the worst
                  version of this, and rodents burrow in that loose material and
                  chew bark under snow cover all winter.
                </p>
                <p className="text-sm md:text-base text-foreground-400 leading-relaxed mb-6">
                  For how much material your beds actually take, the{" "}
                  <Link
                    to="/blog/how-much-mulch-do-i-need"
                    className="text-primary-500 hover:text-primary-400 transition-colors duration-200"
                  >
                    cubic-yard math
                  </Link>{" "}
                  is worth running before ordering. Grass Crown installs a
                  premium dark mulch that gives beds a finished look and holds
                  its color — you can see the range of{" "}
                  <Link
                    to="/blog/mulch-installation-cost-cicero-ny"
                    className="text-primary-500 hover:text-primary-400 transition-colors duration-200"
                  >
                    mulch installation options in Cicero
                  </Link>{" "}
                  if you&apos;d rather have it delivered and spread.
                </p>

                {/* Shrubs and young plants */}
                <h2 className="text-2xl md:text-3xl font-bold font-display text-foreground-100 mt-12 mb-4">
                  Shrubs and Young Plants Going Into Winter
                </h2>
                <div className="ornament-divider max-w-[180px] mb-6">
                  <span>◆</span>
                </div>
                <p className="text-sm md:text-base text-foreground-400 leading-relaxed mb-4">
                  The first winter is the hard one. Anything planted this season
                  has a root system that hasn&apos;t spread yet, so it&apos;s
                  more vulnerable to heaving soil and dry cold than an
                  established plant a few feet away.
                </p>
                <ul className="flex flex-col gap-3 mb-6 text-sm md:text-base text-foreground-400 leading-relaxed">
                  <li className="flex gap-3">
                    <i className="ri-check-line text-primary-500 mt-0.5" />
                    <span>
                      <strong className="text-foreground-200">
                        Water deeply before the ground freezes.
                      </strong>{" "}
                      A dry plant going into winter is far more likely to be
                      damaged than a watered one. Cold is the visible problem;
                      drought is often the real one.
                    </span>
                  </li>
                  <li className="flex gap-3">
                    <i className="ri-check-line text-primary-500 mt-0.5" />
                    <span>
                      <strong className="text-foreground-200">
                        Mulch the root zone, not the trunk.
                      </strong>{" "}
                      A ring of mulch around a young shrub insulates the roots.
                      Mulch touching the trunk does the opposite.
                    </span>
                  </li>
                  <li className="flex gap-3">
                    <i className="ri-check-line text-primary-500 mt-0.5" />
                    <span>
                      <strong className="text-foreground-200">
                        Skip fall fertilizer on woody plants.
                      </strong>{" "}
                      Nitrogen this late pushes soft growth that winter kills.
                    </span>
                  </li>
                  <li className="flex gap-3">
                    <i className="ri-check-line text-primary-500 mt-0.5" />
                    <span>
                      <strong className="text-foreground-200">
                        Don&apos;t wrap everything.
                      </strong>{" "}
                      Most hardy shrubs in this region don&apos;t need it, and
                      wrapping traps moisture. Burlap or protection is for
                      specific problems — windburn on evergreens, or deer
                      pressure — not a default step.
                    </span>
                  </li>
                </ul>

                {/* Mistakes */}
                <h2 className="text-2xl md:text-3xl font-bold font-display text-foreground-100 mt-12 mb-4">
                  Common Winterizing Mistakes to Avoid
                </h2>
                <div className="ornament-divider max-w-[180px] mb-6">
                  <span>◆</span>
                </div>
                <ul className="flex flex-col gap-3 mb-6 text-sm md:text-base text-foreground-400 leading-relaxed">
                  <li className="flex gap-3">
                    <i className="ri-error-warning-line text-primary-500 mt-0.5" />
                    <span>
                      <strong className="text-foreground-200">
                        Cutting every perennial to the ground.
                      </strong>{" "}
                      Fast, tidy, and it removes pollinator habitat plus the
                      seed heads birds rely on. Leave the ones that should stay.
                    </span>
                  </li>
                  <li className="flex gap-3">
                    <i className="ri-error-warning-line text-primary-500 mt-0.5" />
                    <span>
                      <strong className="text-foreground-200">
                        Piling mulch into cones against trunks.
                      </strong>{" "}
                      The classic mistake, and the one that does the most
                      expensive damage over a few seasons.
                    </span>
                  </li>
                  <li className="flex gap-3">
                    <i className="ri-error-warning-line text-primary-500 mt-0.5" />
                    <span>
                      <strong className="text-foreground-200">
                        Leaving a thick leaf mat on beds.
                      </strong>{" "}
                      Looks like protection, behaves like a wet blanket.
                    </span>
                  </li>
                  <li className="flex gap-3">
                    <i className="ri-error-warning-line text-primary-500 mt-0.5" />
                    <span>
                      <strong className="text-foreground-200">
                        Mulching while the soil is still warm.
                      </strong>{" "}
                      Holds heat and moisture against crowns at the worst time.
                    </span>
                  </li>
                  <li className="flex gap-3">
                    <i className="ri-error-warning-line text-primary-500 mt-0.5" />
                    <span>
                      <strong className="text-foreground-200">
                        Cleaning up so early that plants regrow.
                      </strong>{" "}
                      A mild stretch after a too-early cleanup can push growth
                      that then gets killed.
                    </span>
                  </li>
                  <li className="flex gap-3">
                    <i className="ri-error-warning-line text-primary-500 mt-0.5" />
                    <span>
                      <strong className="text-foreground-200">
                        Walking on or working frozen beds.
                      </strong>{" "}
                      Frozen soil compacts permanently under foot traffic and
                      equipment, and the beds pay for it next season.
                    </span>
                  </li>
                </ul>

                {/* When to bring in a crew */}
                <h2 className="text-2xl md:text-3xl font-bold font-display text-foreground-100 mt-12 mb-4">
                  When to Bring In a Crew
                </h2>
                <div className="ornament-divider max-w-[180px] mb-6">
                  <span>◆</span>
                </div>
                <p className="text-sm md:text-base text-foreground-400 leading-relaxed mb-4">
                  Cutting back perennials and pulling annuals is genuinely
                  doable yourself. Three things tip it toward hiring out:
                </p>
                <ul className="flex flex-col gap-3 mb-6 text-sm md:text-base text-foreground-400 leading-relaxed">
                  <li className="flex gap-3">
                    <i className="ri-arrow-right-s-line text-primary-500 mt-0.5" />
                    <span>
                      <strong className="text-foreground-200">
                        Leaf volume.
                      </strong>{" "}
                      A mature yard produces more bags than most people expect,
                      and hauling them is the part that doesn&apos;t get finished.
                    </span>
                  </li>
                  <li className="flex gap-3">
                    <i className="ri-arrow-right-s-line text-primary-500 mt-0.5" />
                    <span>
                      <strong className="text-foreground-200">
                        Overgrown or neglected beds.
                      </strong>{" "}
                      Years of matted material and weeds turning into work is a
                      different job than a routine cleanup.
                    </span>
                  </li>
                  <li className="flex gap-3">
                    <i className="ri-arrow-right-s-line text-primary-500 mt-0.5" />
                    <span>
                      <strong className="text-foreground-200">
                        Mulch delivery and spreading.
                      </strong>{" "}
                      Bulk material, wheelbarrows, and even depth across multiple
                      beds is the piece most homeowners would rather not repeat.
                    </span>
                  </li>
                </ul>
                <p className="text-sm md:text-base text-foreground-400 leading-relaxed mb-6">
                  Grass Crown Landscaping LLC is based in Cicero, NY and works
                  across Cicero, North Syracuse, Clay, Liverpool, and the
                  surrounding Central New York communities. Fall cleanups include
                  leaf removal, bed clearing, and debris hauling, and premium dark
                  mulch installation covers the mulch step if you want the beds
                  finished rather than just cleared. Every service visit ends
                  with blowing so driveways, walkways, and patios are left
                  spotless, and all work is backed by a 100% satisfaction
                  guarantee. We&apos;re fully licensed and insured, pricing is
                  transparent with no hidden fees, and estimates are itemized.
                </p>

                {/* CTA */}
                <div className="p-6 md:p-8 bg-primary-500/5 border border-primary-500/15 mt-8">
                  <h3 className="text-lg md:text-xl font-semibold font-display text-foreground-100 mb-3">
                    Want the beds put to bed properly?
                  </h3>
                  <p className="text-sm text-foreground-400 leading-relaxed mb-5">
                    We&apos;ll take a look at what&apos;s actually growing before
                    anything gets cut, so you&apos;re not losing spring blooms to
                    a November cleanup. Fall cleanups fill up quickly — booking
                    ahead secures better availability. Call{" "}
                    <a
                      href="tel:+13156638921"
                      className="text-primary-500 hover:text-primary-400 transition-colors duration-200"
                    >
                      (315) 663-8921
                    </a>{" "}
                    for a free, no-obligation estimate.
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
                      to="/#services"
                      className="text-primary-500 hover:text-primary-400 transition-colors duration-200"
                    >
                      Our services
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