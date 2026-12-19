import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "@/components/feature/Navbar";
import Footer from "@/components/feature/Footer";
import JsonLd from "@/components/base/JsonLd";
import {
  includedItems,
  springChecklist,
  fallChecklist,
  whyItMatters,
  scheduleGuide,
  serviceAreas,
  faqs,
  serviceSchema,
  faqSchema,
} from "./data";

const seoTitle =
  "Spring & Fall Yard Cleanup in Cicero, NY | Grass Crown";
const seoDescription =
  "Professional spring and fall yard cleanups in Cicero, NY and Central New York. Leaf removal, bed clearing, debris hauling, and a free estimate.";

export default function SeasonalCleanups() {
  const pageRef = useRef<HTMLDivElement>(null);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  useEffect(() => {
    const originalTitle = document.title;
    const meta = document.querySelector('meta[name="description"]');
    const originalDescription = meta ? meta.getAttribute("content") : "";

    document.title = seoTitle;
    if (meta) {
      meta.setAttribute("content", seoDescription);
    }
    window.scrollTo(0, 0);

    return () => {
      document.title = originalTitle;
      if (meta) {
        meta.setAttribute("content", originalDescription ?? "");
      }
    };
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("animate-fade-in");
          }
        });
      },
      { threshold: 0.1 }
    );

    const elements = pageRef.current?.querySelectorAll(".reveal");
    elements?.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <div className="min-h-screen bg-background-50" ref={pageRef}>
      <JsonLd data={serviceSchema} />
      <JsonLd data={faqSchema} />
      <Navbar />
      <main>
        {/* Hero */}
        <section className="relative min-h-[520px] md:min-h-[620px] flex items-center overflow-hidden">
          <div className="absolute inset-0">
            <img
              src="https://readdy.ai/api/search-image?query=Autumn%20residential%20yard%20cleanup%20scene%20with%20neatly%20raked%20lawns%20and%20piles%20of%20colorful%20fallen%20leaves%20along%20garden%20beds%2C%20professional%20landscaping%20crew%20blowing%20leaves%20on%20a%20large%20green%20lawn%20with%20manicured%20hedges%20and%20a%20stone%20walkway%20in%20the%20background%2C%20warm%20golden%20fall%20afternoon%20light%2C%20deep%20greens%20and%20rich%20amber%20tones%2C%20editorial%20landscape%20photography%2C%20crisp%20detail%2C%20harmonious%20composition&width=1600&height=900&seq=seasonal-cleanup-hero-2026&orientation=landscape"
              alt="Seasonal yard cleanup service in Cicero, NY"
              className="w-full h-full object-cover object-top"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/55 to-black/75" />
          </div>

          <div className="container relative z-10 w-full py-24 md:py-28">
            <div className="max-w-3xl">
              <div className="label-cinzel mb-4 text-primary-400">
                Spring & Fall Cleanups
              </div>
              <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold mb-6 font-display leading-tight text-white">
                Seasonal Yard Cleanups in{" "}
                <span className="text-gold-gradient">Cicero, NY</span>
              </h1>
              <p className="text-base md:text-lg text-white/80 leading-relaxed mb-8 max-w-2xl">
                Thorough spring and fall cleanups that reset your property for
                the season ahead — leaf removal, bed clearing, debris hauling,
                and a spotless final walkthrough. Serving Cicero and all of
                Central New York.
              </p>
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 md:gap-4">
                <Link to="/estimate" className="btn-gold whitespace-nowrap">
                  Request Free Estimate
                </Link>
                <Link
                  to="/booking"
                  className="btn-gold-outline whitespace-nowrap"
                >
                  Book a Cleanup
                </Link>
              </div>
              <div className="flex flex-wrap items-center gap-x-6 gap-y-3 mt-8 text-sm text-white/70">
                <span className="flex items-center gap-2">
                  <i className="ri-leaf-line text-primary-400" />
                  Leaf removal &amp; hauling
                </span>
                <span className="flex items-center gap-2">
                  <i className="ri-shield-check-line text-primary-400" />
                  Licensed &amp; insured
                </span>
                <span className="flex items-center gap-2">
                  <i className="ri-map-pin-line text-primary-400" />
                  Cicero &amp; CNY
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* What's Included */}
        <section className="py-16 md:py-24 relative overflow-hidden">
          <div className="container relative z-10">
            <div className="text-center mb-12 md:mb-16 reveal">
              <div className="label-cinzel mb-4">What&apos;s Included</div>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6 font-display">
                Every Cleanup,{" "}
                <span className="text-gold-gradient">Done Right</span>
              </h2>
              <div className="ornament-divider max-w-xs mx-auto mb-6">
                <span>◆</span>
              </div>
              <p className="max-w-xl mx-auto text-sm md:text-base text-foreground-400 leading-relaxed">
                Each seasonal cleanup is a complete, top-to-bottom service — not
                just a quick pass with a blower.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
              {includedItems.map((item, index) => (
                <div
                  key={item.title}
                  className="reveal group relative p-6 md:p-8 bg-background-100/50 border border-background-300/30 transition-all duration-300 hover:bg-background-200/50 hover:border-primary-500/30"
                  style={{ animationDelay: `${index * 80}ms` }}
                >
                  <div className="absolute top-0 left-0 right-0 h-px bg-primary-500/0 group-hover:bg-primary-500/30 transition-all duration-300" />
                  <div className="w-12 h-12 flex items-center justify-center border border-primary-500/30 text-primary-500 mb-5 text-xl">
                    <i className={item.icon} />
                  </div>
                  <h3 className="text-lg md:text-xl font-semibold mb-3 text-foreground-100 font-display">
                    {item.title}
                  </h3>
                  <p className="text-sm text-foreground-400 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Spring vs Fall Checklist */}
        <section className="py-16 md:py-24 bg-background-100/30 border-y border-background-300/20">
          <div className="container">
            <div className="text-center mb-12 md:mb-16 reveal">
              <div className="label-cinzel mb-4">Spring vs. Fall</div>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6 font-display">
                Two Seasons,{" "}
                <span className="text-gold-gradient">Two Checklists</span>
              </h2>
              <div className="ornament-divider max-w-xs mx-auto mb-6">
                <span>◆</span>
              </div>
              <p className="max-w-xl mx-auto text-sm md:text-base text-foreground-400 leading-relaxed">
                The work changes with the season. Here&apos;s exactly what each
                cleanup covers.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 md:gap-6">
              {[
                {
                  label: "Spring Cleanup",
                  icon: "ri-seedling-line",
                  items: springChecklist,
                },
                {
                  label: "Fall Cleanup",
                  icon: "ri-leaf-line",
                  items: fallChecklist,
                },
              ].map((season, index) => (
                <div
                  key={season.label}
                  className="reveal p-6 md:p-8 bg-background-50 border border-background-300/40"
                  style={{ animationDelay: `${index * 120}ms` }}
                >
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-11 h-11 flex items-center justify-center border border-primary-500/30 text-primary-500 text-lg">
                      <i className={season.icon} />
                    </div>
                    <h3 className="text-xl md:text-2xl font-semibold font-display text-foreground-100">
                      {season.label}
                    </h3>
                  </div>
                  <ul className="flex flex-col gap-3">
                    {season.items.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-3 text-sm text-foreground-400 leading-relaxed"
                      >
                        <span className="w-4 h-4 flex items-center justify-center mt-0.5 shrink-0 text-primary-500">
                          <i className="ri-check-line text-base" />
                        </span>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Why It Matters */}
        <section className="py-16 md:py-24">
          <div className="container">
            <div className="text-center mb-12 md:mb-16 reveal">
              <div className="label-cinzel mb-4">Why It Matters</div>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6 font-display">
                Protect Your{" "}
                <span className="text-gold-gradient">Investment</span>
              </h2>
              <div className="ornament-divider max-w-xs mx-auto mb-6">
                <span>◆</span>
              </div>
              <p className="max-w-xl mx-auto text-sm md:text-base text-foreground-400 leading-relaxed">
                A seasonal cleanup isn&apos;t just about looks — it&apos;s about
                the long-term health of your lawn and landscape.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
              {whyItMatters.map((item, index) => (
                <div
                  key={item.title}
                  className="reveal flex gap-4 md:gap-5 p-6 md:p-7 bg-background-100/50 border border-background-300/30"
                  style={{ animationDelay: `${index * 80}ms` }}
                >
                  <div className="w-12 h-12 flex items-center justify-center border border-primary-500/30 text-primary-500 text-xl shrink-0">
                    <i className={item.icon} />
                  </div>
                  <div>
                    <h3 className="text-base md:text-lg font-semibold mb-2 text-foreground-100 font-display">
                      {item.title}
                    </h3>
                    <p className="text-sm text-foreground-400 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* When to Schedule */}
        <section className="py-16 md:py-24 bg-background-100/30 border-y border-background-300/20">
          <div className="container">
            <div className="text-center mb-12 md:mb-16 reveal">
              <div className="label-cinzel mb-4">When to Schedule</div>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6 font-display">
                Timing for{" "}
                <span className="text-gold-gradient">Central New York</span>
              </h2>
              <div className="ornament-divider max-w-xs mx-auto mb-6">
                <span>◆</span>
              </div>
              <p className="max-w-xl mx-auto text-sm md:text-base text-foreground-400 leading-relaxed">
                Our seasons shift fast upstate. Here&apos;s when each cleanup
                lands on the calendar around Cicero and Syracuse.
              </p>
            </div>

            <div className="max-w-3xl mx-auto flex flex-col gap-4">
              {scheduleGuide.map((item, index) => (
                <div
                  key={item.season}
                  className="reveal flex flex-col sm:flex-row gap-4 sm:gap-6 p-6 md:p-7 bg-background-50 border border-background-300/40"
                  style={{ animationDelay: `${index * 80}ms` }}
                >
                  <div className="sm:w-40 shrink-0">
                    <div className="text-sm font-semibold text-foreground-100 font-display">
                      {item.season}
                    </div>
                    <div className="text-xs text-primary-500 mt-1">
                      {item.window}
                    </div>
                  </div>
                  <p className="text-sm text-foreground-400 leading-relaxed">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Service Area */}
        <section className="py-16 md:py-24">
          <div className="container">
            <div className="text-center mb-10 md:mb-14 reveal">
              <div className="label-cinzel mb-4">Service Area</div>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6 font-display">
                Proudly Serving{" "}
                <span className="text-gold-gradient">Cicero &amp; Beyond</span>
              </h2>
              <div className="ornament-divider max-w-xs mx-auto mb-6">
                <span>◆</span>
              </div>
              <p className="max-w-xl mx-auto text-sm md:text-base text-foreground-400 leading-relaxed">
                Based in Cicero, NY, we bring seasonal cleanups to homeowners
                throughout the surrounding Central New York communities.
              </p>
            </div>

            <div className="reveal flex flex-wrap justify-center gap-3 max-w-3xl mx-auto">
              {serviceAreas.map((city) => (
                <span
                  key={city}
                  className="inline-flex items-center gap-2 px-4 py-2 text-sm text-foreground-300 bg-background-100/50 border border-background-300/40"
                >
                  <i className="ri-map-pin-line text-primary-500 text-xs" />
                  {city}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="py-16 md:py-24 bg-background-100/30 border-y border-background-300/20">
          <div className="container">
            <div className="text-center mb-12 md:mb-16 reveal">
              <div className="label-cinzel mb-4">FAQ</div>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6 font-display">
                Cleanup{" "}
                <span className="text-gold-gradient">Questions</span>
              </h2>
              <div className="ornament-divider max-w-xs mx-auto mb-6">
                <span>◆</span>
              </div>
            </div>

            <div className="max-w-3xl mx-auto flex flex-col gap-3 md:gap-4">
              {faqs.map((faq, index) => {
                const isOpen = openFaq === index;
                return (
                  <div
                    key={faq.question}
                    className="reveal border border-background-300/40 bg-background-50 transition-all duration-300 hover:border-primary-500/30"
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? null : index)}
                      aria-expanded={isOpen}
                      className="w-full flex items-center justify-between gap-4 text-left p-5 md:p-6 cursor-pointer group"
                    >
                      <span className="flex items-center gap-4">
                        <span
                          className={`w-8 h-8 flex items-center justify-center border shrink-0 transition-colors duration-300 ${
                            isOpen
                              ? "border-primary-500 text-primary-500"
                              : "border-background-300/60 text-foreground-400 group-hover:border-primary-500/40 group-hover:text-primary-500"
                          }`}
                        >
                          <i
                            className={`text-base transition-transform duration-300 ${
                              isOpen ? "ri-subtract-line" : "ri-add-line"
                            }`}
                          />
                        </span>
                        <span
                          className={`text-base md:text-lg font-semibold font-display transition-colors duration-300 ${
                            isOpen
                              ? "text-primary-500"
                              : "text-foreground-100 group-hover:text-primary-500"
                          }`}
                        >
                          {faq.question}
                        </span>
                      </span>
                    </button>

                    <div
                      className={`grid transition-all duration-300 ease-in-out ${
                        isOpen
                          ? "grid-rows-[1fr] opacity-100"
                          : "grid-rows-[0fr] opacity-0"
                      }`}
                    >
                      <div className="overflow-hidden">
                        <p className="px-5 md:px-6 pl-[68px] md:pl-[76px] pb-5 md:pb-6 text-sm md:text-base text-foreground-400 leading-relaxed">
                          {faq.answer}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Closing CTA */}
        <section className="py-16 md:py-24">
          <div className="container">
            <div className="max-w-3xl mx-auto text-center reveal">
              <div className="p-8 md:p-12 bg-primary-500/5 border border-primary-500/15">
                <div className="label-cinzel mb-4">Ready When You Are</div>
                <h2 className="text-2xl md:text-4xl font-bold font-display text-foreground-100 mb-4">
                  Get Your Free Cleanup Estimate
                </h2>
                <div className="ornament-divider max-w-xs mx-auto mb-6">
                  <span>◆</span>
                </div>
                <p className="text-sm md:text-base text-foreground-400 leading-relaxed mb-8">
                  We&apos;ll assess your property and give you a clear, no-obligation
                  price for a spring or fall cleanup — usually within one
                  business day.
                </p>
                <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 md:gap-4">
                  <Link
                    to="/estimate"
                    className="btn-gold whitespace-nowrap"
                  >
                    Request Free Estimate
                  </Link>
                  <a
                    href="tel:+13156638921"
                    className="btn-gold-outline whitespace-nowrap inline-flex items-center justify-center gap-2"
                  >
                    <i className="ri-phone-line" />
                    Call (315) 663-8921
                  </a>
                </div>
                <p className="text-xs text-foreground-500 mt-6">
                  Want the full property dialed in?{" "}
                  <Link
                    to="/#services"
                    className="text-primary-500 hover:text-primary-400 transition-colors duration-200"
                  >
                    Explore all our landscaping services
                  </Link>
                  .
                </p>
                <p className="text-xs text-foreground-500 mt-2">
                  Between cleanups, keep the lawn sharp with our{" "}
                  <Link
                    to="/services/lawn-mowing"
                    className="text-primary-500 hover:text-primary-400 transition-colors duration-200"
                  >
                    weekly and bi-weekly lawn mowing in Cicero, NY
                  </Link>
                  .
                </p>
                <p className="text-xs text-foreground-500 mt-2">
                  Beds cleared and ready for a refresh? See our{" "}
                  <Link
                    to="/services/mulch-installation"
                    className="text-primary-500 hover:text-primary-400 transition-colors duration-200"
                  >
                    mulch installation in Cicero, NY
                  </Link>
                  .
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}