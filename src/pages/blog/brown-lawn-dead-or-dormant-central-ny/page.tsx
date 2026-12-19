import { useEffect } from "react";
import { Link } from "react-router-dom";
import Navbar from "@/components/feature/Navbar";
import Footer from "@/components/feature/Footer";
import JsonLd from "@/components/base/JsonLd";
import { blogPosts } from "@/pages/blog/data";

const post =
  blogPosts.find((p) => p.slug === "brown-lawn-dead-or-dormant-central-ny") ??
  blogPosts[0];

const articleBody =
  "Brown grass in Central New York is usually dormancy, not death. Cool-season lawns go dormant during summer heat and drought, and again once cold weather sets in. Two quick tests tell you which one you have. Check the crown, the growing point where the blades meet the soil, for firm green tissue, then grab a small tuft and give it a gentle tug. If the crown is green and the grass holds, it is dormant and will recover once moisture and mild temperatures return. If it lifts away with no roots and the crown is brown and soft, that patch is dead. The crown check, the tug test, and a soil moisture probe answer the question in about two minutes. From there, the cause matters more than the color. Summer heat and drought dormancy, fall cold dormancy, grubs, lawn disease, dog spots, compaction, and mowing too short all produce browning, and each calls for a different response. If the turf is dormant, the right move is to leave it alone, water deeply and infrequently if you water at all, keep heavy traffic off it, and wait. If it is dead, the fix is seeding into good seed-to-soil contact at the correct time of year, which in Central New York means early fall rather than late autumn or spring. Grass Crown Landscaping LLC is based in Cicero, NY 13039 and serves Cicero and the surrounding Central New York communities with weekly and bi-weekly mowing, trimming and edging, blowing and cleanup after every visit, premium dark mulch installation, and spring and fall seasonal cleanups, all covered by a 100 percent satisfaction guarantee.";

const blogPostSchema = {
  "@context": "https://schema.org",
  "@type": "BlogPosting",
  "headline": "Is My Brown Lawn Dead or Dormant? A Central NY Guide",
  "description":
    "Brown grass in Cicero or Central NY? Learn how to tell dead turf from normal dormancy, what causes it, and what to do next before you reseed or give up.",
  "datePublished": "2026-10-28",
  "dateModified": "2026-10-28",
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
      "https://grasscrownlandscaping.com/blog/brown-lawn-dead-or-dormant-central-ny",
  },
  "image": post.thumbnail,
  "articleBody": articleBody,
  "inLanguage": "en-US",
};

export default function BrownLawnDeadOrDormantCentralNy() {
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
                  Is My Brown Lawn Dead or Dormant? A Central NY Guide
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
                  Brown grass in Central New York is{" "}
                  <strong className="text-foreground-200">
                    usually dormancy, not death
                  </strong>
                  . Cool-season lawns go dormant in summer heat and drought,
                  and they brown again once cold settles in. Two tests settle
                  it: check the crown — the growing point where the blades meet
                  the soil — for firm green tissue, then grab a small tuft and
                  tug gently. If the crown is green and the grass holds, the
                  lawn is dormant and will recover. If it lifts away with no
                  roots and the crown is brown and soft, that patch is dead.
                  Here&apos;s how to tell the two apart and what to actually do
                  next.
                </p>

                {/* H2: Tests */}
                <h2 className="text-2xl md:text-3xl font-bold font-display text-foreground-100 mt-12 mb-4">
                  Three Tests to Tell Dead Grass from Dormancy
                </h2>
                <div className="ornament-divider max-w-[180px] mb-6">
                  <span>◆</span>
                </div>
                <p className="text-sm md:text-base text-foreground-400 leading-relaxed mb-4">
                  You can usually answer this in a couple of minutes with
                  nothing but your hands. Pick a few spots — one on the sunny
                  side of the yard, one in partial shade, one patch that
                  bothered you first — because dormancy and death rarely cover
                  a lawn evenly.
                </p>

                <h3 className="text-lg md:text-xl font-semibold font-display text-foreground-100 mt-8 mb-3">
                  The crown check
                </h3>
                <p className="text-sm md:text-base text-foreground-400 leading-relaxed mb-4">
                  The crown is the tight little node at the base of the plant,
                  right at soil level. Part the brown blades down to it. Dormant
                  turf still has green or at least creamy-white tissue at the
                  crown even when every visible blade is tan. Dead turf has a
                  brown, hollow, or mushy crown. This is the single most reliable
                  sign — the blades die back first, the crown is what survives.
                </p>

                <h3 className="text-lg md:text-xl font-semibold font-display text-foreground-100 mt-8 mb-3">
                  The tug test
                </h3>
                <p className="text-sm md:text-base text-foreground-400 leading-relaxed mb-4">
                  Grab a pinch of grass and pull straight up. Dormant grass
                  holds firmly — you may pull a few blades off, but the plant
                  stays rooted. Dead grass lifts out in a loose clump with no
                  roots attached, sometimes like lifting a piece of carpet.
                  Test a few separate spots before you draw a conclusion.
                </p>

                <h3 className="text-lg md:text-xl font-semibold font-display text-foreground-100 mt-8 mb-3">
                  The soil moisture check
                </h3>
                <p className="text-sm md:text-base text-foreground-400 leading-relaxed mb-6">
                  Push a screwdriver or a finger into the soil a few inches down.
                  Dry, powdery, hard soil points to drought dormancy, which is
                  reversible. Soil that has been consistently damp while the
                  grass still browned points you toward a root or disease
                  problem instead — that browning has a cause worth diagnosing
                  rather than a drought to wait out.
                </p>

                {/* H2: Causes */}
                <h2 className="text-2xl md:text-3xl font-bold font-display text-foreground-100 mt-12 mb-4">
                  Common Causes of Browning in Central NY Lawns
                </h2>
                <div className="ornament-divider max-w-[180px] mb-6">
                  <span>◆</span>
                </div>
                <p className="text-sm md:text-base text-foreground-400 leading-relaxed mb-4">
                  The color is the symptom. What produced it determines whether
                  you wait, water, treat, or reseed.
                </p>

                <h3 className="text-lg md:text-xl font-semibold font-display text-foreground-100 mt-8 mb-3">
                  Summer heat and drought dormancy
                </h3>
                <p className="text-sm md:text-base text-foreground-400 leading-relaxed mb-4">
                  Central New York lawns are cool-season grasses — Kentucky
                  bluegrass, tall fescue, perennial ryegrass. When a stretch of
                  high heat pairs with a dry spell, the plant shuts down top
                  growth to protect its roots. The lawn goes tan in the open,
                  sunny areas first, and stays green in shade or along a
                  downspout. That pattern alone is a strong hint it&apos;s
                  dormancy rather than death.
                </p>

                <h3 className="text-lg md:text-xl font-semibold font-display text-foreground-100 mt-8 mb-3">
                  Fall and winter cold dormancy
                </h3>
                <p className="text-sm md:text-base text-foreground-400 leading-relaxed mb-4">
                  Once overnight temperatures drop toward freezing, the same
                  cool-season grasses fade to tan as a normal part of going into
                  winter. The crowns stay alive under the soil surface and green
                  back up in spring. This is why a brown lawn in late October
                  or November is expected rather than alarming — the tug test
                  confirms it, and the real risk is matting under snow rather
                  than the color itself.
                </p>

                <h3 className="text-lg md:text-xl font-semibold font-display text-foreground-100 mt-8 mb-3">
                  Grubs and surface insects
                </h3>
                <p className="text-sm md:text-base text-foreground-400 leading-relaxed mb-4">
                  Grub damage looks different from drought dormancy: it tends to
                  appear as irregular dead patches that lift easily off the soil
                  because the roots are gone, and animals often dig at them
                  first. Peel back a square of turf and look at the soil
                  underneath — if grubs are present, that&apos;s your answer and
                  waiting it out won&apos;t help.
                </p>

                <h3 className="text-lg md:text-xl font-semibold font-display text-foreground-100 mt-8 mb-3">
                  Lawn disease
                </h3>
                <p className="text-sm md:text-base text-foreground-400 leading-relaxed mb-4">
                  Fungal problems tend to show up as circles, rings, or patches
                  with a distinct edge, often when humidity is high or when a
                  lawn stays wet. Unlike uniform drought browning, disease
                  damage usually has a shape to it, and the grass inside the
                  shape is genuinely dead rather than resting.
                </p>

                <h3 className="text-lg md:text-xl font-semibold font-display text-foreground-100 mt-8 mb-3">
                  Dog spots, compaction, and mowing too short
                </h3>
                <p className="text-sm md:text-base text-foreground-400 leading-relaxed mb-4">
                  A single brown circle in an otherwise healthy lawn is almost
                  always urine. Compaction shows up where people and equipment
                  repeatedly travel — the same path across a yard, year after
                  year — and it browns because water and air can&apos;t move
                  into the soil. Mowing too short removes the blade surface the
                  plant needs to produce energy, and the lawn thins and browns
                  in response. Each of these is a use-of-the-yard issue, not a
                  weather one, and each one changes what the fix looks like.
                </p>

                {/* H2: Dormant */}
                <h2 className="text-2xl md:text-3xl font-bold font-display text-foreground-100 mt-12 mb-4">
                  What to Do When the Lawn Is Dormant
                </h2>
                <div className="ornament-divider max-w-[180px] mb-6">
                  <span>◆</span>
                </div>
                <p className="text-sm md:text-base text-foreground-400 leading-relaxed mb-4">
                  Mostly, leave it alone. Dormancy is a survival mechanism, and
                  the plant resumes growth on its own once conditions improve —
                  rain and cooler temperatures in late summer or early fall, or
                  the arrival of spring after winter dormancy.
                </p>
                <ul className="flex flex-col gap-3 mb-6 text-sm md:text-base text-foreground-400 leading-relaxed">
                  <li className="flex gap-3">
                    <i className="ri-check-line text-primary-500 mt-0.5" />
                    <span>
                      <strong className="text-foreground-200">
                        Water deeply if you water at all.
                      </strong>{" "}
                      A long soak that reaches the root zone, less often, does
                      more than daily light sprinkling — shallow watering keeps
                      roots shallow and makes the lawn less able to handle the
                      next dry spell.
                    </span>
                  </li>
                  <li className="flex gap-3">
                    <i className="ri-check-line text-primary-500 mt-0.5" />
                    <span>
                      <strong className="text-foreground-200">
                        Keep traffic off it.
                      </strong>{" "}
                      Dormant turf doesn&apos;t recover from wear the way
                      actively growing grass does. Parking on it, routing a
                      path across it, or letting a dog work the same line every
                      day does lasting damage.
                    </span>
                  </li>
                  <li className="flex gap-3">
                    <i className="ri-check-line text-primary-500 mt-0.5" />
                    <span>
                      <strong className="text-foreground-200">
                        Don&apos;t fertilize dormancy in summer.
                      </strong>{" "}
                      Pushing growth while the plant is shut down wastes
                      product at best. Fall feeding, while the grass is
                      still actively growing, is where the value is.
                    </span>
                  </li>
                  <li className="flex gap-3">
                    <i className="ri-check-line text-primary-500 mt-0.5" />
                    <span>
                      <strong className="text-foreground-200">
                        Keep mowing on schedule when it&apos;s still growing.
                      </strong>{" "}
                      A dormant patch doesn&apos;t mean the whole yard stopped.
                    </span>
                  </li>
                </ul>

                {/* H2: Dead */}
                <h2 className="text-2xl md:text-3xl font-bold font-display text-foreground-100 mt-12 mb-4">
                  What to Do When the Grass Is Actually Dead
                </h2>
                <div className="ornament-divider max-w-[180px] mb-6">
                  <span>◆</span>
                </div>
                <p className="text-sm md:text-base text-foreground-400 leading-relaxed mb-4">
                  Dead turf doesn&apos;t come back. The repair is new grass, and
                  the single most important variable is timing. In Central New
                  York, seeding gets the best odds in{" "}
                  <strong className="text-foreground-200">early fall</strong>,
                  when soil is still warm, air is cooler, and weeds are less
                  competitive. Spring seeding works but competes with crabgrass
                  and the dry stretch that usually follows. Seeding into late
                  autumn is mostly a waste — soil temperatures fall before the
                  new plants can establish roots.
                </p>
                <p className="text-sm md:text-base text-foreground-400 leading-relaxed mb-6">
                  Before reseeding a patch, remove the dead material, loosen the
                  surface, and make sure you have real seed-to-soil contact
                  rather than seed sitting on top of matted thatch. And fix the
                  cause first — if grubs or compaction killed the area, seeding
                  into the same conditions just repeats it next season.
                </p>

                {/* H2: Fertilize or overseed */}
                <h2 className="text-2xl md:text-3xl font-bold font-display text-foreground-100 mt-12 mb-4">
                  Fertilize or Overseed Now? The Timing Trade-Offs
                </h2>
                <div className="ornament-divider max-w-[180px] mb-6">
                  <span>◆</span>
                </div>
                <p className="text-sm md:text-base text-foreground-400 leading-relaxed mb-4">
                  These two get confused constantly. Fertilizer feeds grass that
                  is already there; overseeding adds grass that isn&apos;t.
                  Applying the wrong one to a brown lawn is how people spend
                  money and end up with the same yard.
                </p>
                <p className="text-sm md:text-base text-foreground-400 leading-relaxed mb-6">
                  If the lawn is dormant from summer heat, wait. If it&apos;s
                  early fall and the grass has started growing again, that&apos;s
                  the window where both feeding and overseeding pay off — the
                  new seed gets cool air, warm soil, and enough season left to
                  root before winter. If the calendar is already past mid-October
                  and the lawn has browned for the season, the trade-off is
                  clear: seed now and lose most of it, or wait and do it properly
                  next season. That&apos;s the point where{" "}
                  <Link
                    to="/services/seasonal-cleanups"
                    className="text-primary-500 hover:text-primary-400 transition-colors duration-200"
                  >
                    a fall cleanup
                  </Link>{" "}
                  is the useful work — leaves, beds, and debris — and the seeding
                  waits.
                </p>

                {/* H2: Mistakes */}
                <h2 className="text-2xl md:text-3xl font-bold font-display text-foreground-100 mt-12 mb-4">
                  Common Mistakes That Make Browning Worse
                </h2>
                <div className="ornament-divider max-w-[180px] mb-6">
                  <span>◆</span>
                </div>
                <ul className="flex flex-col gap-3 mb-6 text-sm md:text-base text-foreground-400 leading-relaxed">
                  <li className="flex gap-3">
                    <i className="ri-error-warning-line text-primary-500 mt-0.5" />
                    <span>
                      <strong className="text-foreground-200">
                        Watering a little every day.
                      </strong>{" "}
                      This is the most common one. Brief daily watering wets the
                      surface and never reaches the roots, which trains a
                      shallow root system. Deeper, less frequent watering is the
                      opposite of what it feels like you should do.
                    </span>
                  </li>
                  <li className="flex gap-3">
                    <i className="ri-error-warning-line text-primary-500 mt-0.5" />
                    <span>
                      <strong className="text-foreground-200">
                        Treating dormancy as a repair job.
                      </strong>{" "}
                      Reseeding or tearing up a lawn that&apos;s simply resting
                      costs money and destroys a plant that was going to come
                      back on its own.
                    </span>
                  </li>
                  <li className="flex gap-3">
                    <i className="ri-error-warning-line text-primary-500 mt-0.5" />
                    <span>
                      <strong className="text-foreground-200">
                        Walking the same path every day.
                      </strong>{" "}
                      Dormant and dead areas widen under repeated foot traffic,
                      especially at gate openings and along the route to the
                      mailbox or shed.
                    </span>
                  </li>
                  <li className="flex gap-3">
                    <i className="ri-error-warning-line text-primary-500 mt-0.5" />
                    <span>
                      <strong className="text-foreground-200">
                        Reseeding too late in the season.
                      </strong>{" "}
                      Seed dropped in late October or November in Central NY
                      usually germinates too late or not at all — the soil
                      cools before roots form.
                    </span>
                  </li>
                  <li className="flex gap-3">
                    <i className="ri-error-warning-line text-primary-500 mt-0.5" />
                    <span>
                      <strong className="text-foreground-200">
                        Scalping it to make the brown go away.
                      </strong>{" "}
                      Cutting very short exposes soil, invites weeds, and
                      stresses whatever green tissue is left.
                    </span>
                  </li>
                </ul>

                {/* H2: When to call a pro */}
                <h2 className="text-2xl md:text-3xl font-bold font-display text-foreground-100 mt-12 mb-4">
                  When to Call a Pro
                </h2>
                <div className="ornament-divider max-w-[180px] mb-6">
                  <span>◆</span>
                </div>
                <p className="text-sm md:text-base text-foreground-400 leading-relaxed mb-4">
                  Dormancy you can diagnose yourself. The situations worth
                  handing to someone who looks at lawns all season:
                </p>
                <ul className="flex flex-col gap-3 mb-6 text-sm md:text-base text-foreground-400 leading-relaxed">
                  <li className="flex gap-3">
                    <i className="ri-arrow-right-s-line text-primary-500 mt-0.5" />
                    <span>
                      Patches that lift off the soil easily, or animals digging
                      at them — grubs need a different fix than seeding.
                    </span>
                  </li>
                  <li className="flex gap-3">
                    <i className="ri-arrow-right-s-line text-primary-500 mt-0.5" />
                    <span>
                      Damage in distinct circles or rings, which points to
                      disease rather than weather.
                    </span>
                  </li>
                  <li className="flex gap-3">
                    <i className="ri-arrow-right-s-line text-primary-500 mt-0.5" />
                    <span>
                      Browning in areas that stay wet while the rest of the lawn
                      is fine.
                    </span>
                  </li>
                  <li className="flex gap-3">
                    <i className="ri-arrow-right-s-line text-primary-500 mt-0.5" />
                    <span>
                      A lawn that browns in the same spot every single year
                      despite watering — that&apos;s compaction or a soil
                      problem, not bad luck.
                    </span>
                  </li>
                </ul>
                <p className="text-sm md:text-base text-foreground-400 leading-relaxed mb-6">
                  And there&apos;s the maintenance side: a lot of browning is
                  simply the accumulated result of short mowing and debris left
                  sitting on turf. Grass Crown Landscaping LLC is based in
                  Cicero, NY 13039 and works across Cicero and the surrounding
                  Central New York communities. Mowing runs on weekly and
                  bi-weekly schedules with striped finishes, and every visit
                  includes string trimming and blade edging along walks, beds,
                  and fences plus blowing of driveways, walkways, and patios.
                  We also handle premium dark mulch installation and spring and
                  fall seasonal cleanups — leaf removal, bed clearing, debris
                  hauling — with custom services and free consultations
                  available. Hours are Monday through Saturday, 7:00 AM to 7:00
                  PM, and every job is covered by a 100% satisfaction
                  guarantee.
                </p>

                {/* CTA */}
                <div className="p-6 md:p-8 bg-primary-500/5 border border-primary-500/15 mt-8">
                  <h3 className="text-lg md:text-xl font-semibold font-display text-foreground-100 mb-3">
                    Not sure which one you&apos;re looking at?
                  </h3>
                  <p className="text-sm text-foreground-400 leading-relaxed mb-5">
                    Send us a photo or ask us to take a look. We&apos;ll tell you
                    whether it&apos;s dormancy, damage, or dead turf, and what
                    the next step actually is — no guesswork. Call{" "}
                    <a
                      href="tel:+13156638921"
                      className="text-primary-500 hover:text-primary-400 transition-colors duration-200"
                    >
                      (315) 663-8921
                    </a>{" "}
                    or email{" "}
                    <a
                      href="mailto:grasscrownlandscaping@zohomail.com"
                      className="text-primary-500 hover:text-primary-400 transition-colors duration-200"
                    >
                      grasscrownlandscaping@zohomail.com
                    </a>
                    .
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