import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "@/components/feature/Navbar";
import Footer from "@/components/feature/Footer";
import JsonLd from "@/components/base/JsonLd";
import {
  offerItems,
  schedulePanels,
  seasonalSteps,
  pricingPoints,
  serviceAreas,
  faqs,
  faqSchema,
  serviceSchema,
} from "./data";

const seoTitle = "Landscaping & Lawn Care in Liverpool, NY | Grass Crown";
const seoDescription =
  "Landscaping and lawn care in Liverpool, NY — mowing, mulch, and seasonal cleanups from a licensed and insured local crew. Free estimates at (315) 663-8921.";

export default function LandscapingLiverpoolNy() {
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
              src="https://predeploy-709685ff-grasscrown-n5cgjrdr-z2vwupp5yuqp4lm7.manus.space/manus-storage/work2_35c527d3.png"
              alt="Striped precision mowing pattern on a residential lawn maintained by Grass Crown Landscaping"
              className="w-full h-full object-cover object-top"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/55 to-black/75" />
          </div>

          <div className="container relative z-10 w-full py-24 md:py-28">
            <div className="max-w-3xl">
              <div className="label-cinzel mb-4 text-primary-400">
                Liverpool, NY
              </div>
              <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold mb-6 font-display leading-tight text-white">
                Landscaping &amp; Lawn Care in{" "}
                <span className="text-gold-gradient">Liverpool, NY</span>
              </h1>
              <p className="text-base md:text-lg text-white/80 leading-relaxed mb-8 max-w-2xl">
                Grass Crown Landscaping LLC brings precision mowing, trimming and
                edging, premium mulch installation, and spring and fall cleanups
                to homeowners in Liverpool and the surrounding Central New York
                communities. Every visit is blown clean before we leave, and
                estimates are always free.
              </p>
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 md:gap-4">
                <Link to="/estimate" className="btn-gold whitespace-nowrap">
                  Request Free Estimate
                </Link>
                <Link
                  to="/booking"
                  className="btn-gold-outline whitespace-nowrap"
                >
                  Book a Service
                </Link>
              </div>
              <div className="flex flex-wrap items-center gap-x-6 gap-y-3 mt-8 text-sm text-white/70">
                <span className="flex items-center gap-2">
                  <i className="ri-shield-check-line text-primary-400" />
                  Licensed &amp; insured
                </span>
                <span className="flex items-center gap-2">
                  <i className="ri-map-pin-line text-primary-400" />
                  Liverpool &amp; CNY
                </span>
                <span className="flex items-center gap-2">
                  <i className="ri-time-line text-primary-400" />
                  Mon–Sat, 7 AM – 7 PM
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* What We Offer */}
        <section className="py-16 md:py-24 relative overflow-hidden">
          <div className="container relative z-10">
            <div className="text-center mb-12 md:mb-16 reveal">
              <div className="label-cinzel mb-4">Services in Liverpool</div>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6 font-display">
                What We Offer in{" "}
                <span className="text-gold-gradient">Liverpool</span>
              </h2>
              <div className="ornament-divider max-w-xs mx-auto mb-6">
                <span>◆</span>
              </div>
              <p className="max-w-xl mx-auto text-sm md:text-base text-foreground-400 leading-relaxed">
                One local crew for the whole property — from the weekly cut to the
                beds and the seasonal resets.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
              {offerItems.map((item, index) => (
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

            <div className="text-center mt-10 reveal">
              <Link
                to="/services/lawn-mowing"
                className="btn-gold-outline whitespace-nowrap"
              >
                See Lawn Mowing Details
              </Link>
            </div>
          </div>
        </section>

        {/* Weekly vs Bi-Weekly */}
        <section className="py-16 md:py-24 bg-background-100/30 border-y border-background-300/20">
          <div className="container">
            <div className="text-center mb-12 md:mb-16 reveal">
              <div className="label-cinzel mb-4">Your Schedule</div>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6 font-display">
                Weekly or Bi-Weekly{" "}
                <span className="text-gold-gradient">Mowing</span>
              </h2>
              <div className="ornament-divider max-w-xs mx-auto mb-6">
                <span>◆</span>
              </div>
              <p className="max-w-2xl mx-auto text-sm md:text-base text-foreground-400 leading-relaxed">
                Most Central New York lawns look their best with weekly mowing
                during peak growth, roughly late spring through early fall. Early
                spring and late fall growth is slower, and bi-weekly mowing is
                usually plenty then. Grass Crown offers both schedules and will
                recommend the cadence that fits your lawn and your preference.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 md:gap-6">
              {schedulePanels.map((panel, index) => (
                <div
                  key={panel.label}
                  className="reveal p-6 md:p-8 bg-background-50 border border-background-300/40"
                  style={{ animationDelay: `${index * 120}ms` }}
                >
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-11 h-11 flex items-center justify-center border border-primary-500/30 text-primary-500 text-lg">
                      <i className={panel.icon} />
                    </div>
                    <h3 className="text-xl md:text-2xl font-semibold font-display text-foreground-100">
                      {panel.label}
                    </h3>
                  </div>
                  <ul className="flex flex-col gap-3">
                    {panel.items.map((item) => (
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

        {/* Seasonal Timing */}
        <section className="py-16 md:py-24">
          <div className="container">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
              <div className="reveal">
                <div className="label-cinzel mb-4">Seasonal Timing</div>
                <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6 font-display">
                  A Year of Care for a{" "}
                  <span className="text-gold-gradient">Liverpool Property</span>
                </h2>
                <div className="ornament-divider max-w-xs mb-6">
                  <span>◆</span>
                </div>
                <p className="text-sm md:text-base text-foreground-400 leading-relaxed mb-6">
                  Spring and fall are the two bookends of the landscaping year. A
                  spring cleanup clears winter debris and sets up the beds, and
                  fresh premium dark mulch finishes them for the growing season.
                  Fall is about the opposite: leaf removal, bed clearing, and
                  hauling the debris away so the beds head into winter prepared.
                </p>
                <p className="text-sm md:text-base text-foreground-400 leading-relaxed mb-8">
                  Both cleanups are offered as seasonal packages, and many
                  homeowners pair them with{" "}
                  <Link
                    to="/services/mulch-installation"
                    className="text-primary-500 hover:text-primary-400 transition-colors duration-200"
                  >
                    mulch installation
                  </Link>{" "}
                  or their{" "}
                  <Link
                    to="/services/lawn-mowing"
                    className="text-primary-500 hover:text-primary-400 transition-colors duration-200"
                  >
                    mowing schedule
                  </Link>{" "}
                  so the whole property stays on one plan.
                </p>
                <Link
                  to="/services/seasonal-cleanups"
                  className="btn-gold-outline whitespace-nowrap"
                >
                  Explore Seasonal Cleanups
                </Link>
              </div>

              <div className="reveal">
                <div className="relative w-full h-[280px] md:h-[400px] overflow-hidden photo-frame">
                  <img
                    src="https://predeploy-709685ff-grasscrown-n5cgjrdr-z2vwupp5yuqp4lm7.manus.space/manus-storage/work4_6a00a4c2.png"
                    alt="Fresh dark mulch installed with a precision-edged border beside a residential porch"
                    className="w-full h-full object-cover object-top"
                  />
                </div>
              </div>
            </div>

            <div className="max-w-3xl mx-auto flex flex-col gap-4 mt-12 md:mt-16">
              {seasonalSteps.map((item, index) => (
                <div
                  key={item.season}
                  className="reveal flex flex-col sm:flex-row gap-4 sm:gap-6 p-6 md:p-7 bg-background-100/50 border border-background-300/40"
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

        {/* Pricing */}
        <section className="py-16 md:py-24 bg-background-100/30 border-y border-background-300/20">
          <div className="container">
            <div className="text-center mb-12 md:mb-16 reveal">
              <div className="label-cinzel mb-4">Pricing</div>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6 font-display">
                What Lawn Care{" "}
                <span className="text-gold-gradient">Runs in Liverpool</span>
              </h2>
              <div className="ornament-divider max-w-xs mx-auto mb-6">
                <span>◆</span>
              </div>
              <p className="max-w-2xl mx-auto text-sm md:text-base text-foreground-400 leading-relaxed">
                Lawn mowing typically runs $35 to $75 per visit for an average
                residential lot in the Cicero area, depending on lot size,
                terrain, and obstacles such as fences or beds. Weekly or
                bi-weekly contracts usually lower the per-visit rate compared with
                one-time cuts, and every estimate is free and no-obligation.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
              {pricingPoints.map((point, index) => (
                <div
                  key={point.title}
                  className="reveal flex gap-4 md:gap-5 p-6 md:p-7 bg-background-50 border border-background-300/30"
                  style={{ animationDelay: `${index * 80}ms` }}
                >
                  <div className="w-12 h-12 flex items-center justify-center border border-primary-500/30 text-primary-500 text-xl shrink-0">
                    <i className={point.icon} />
                  </div>
                  <div>
                    <h3 className="text-base md:text-lg font-semibold mb-2 text-foreground-100 font-display">
                      {point.title}
                    </h3>
                    <p className="text-sm text-foreground-400 leading-relaxed">
                      {point.description}
                    </p>
                  </div>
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
                Serving Liverpool{" "}
                <span className="text-gold-gradient">&amp; Beyond</span>
              </h2>
              <div className="ornament-divider max-w-xs mx-auto mb-6">
                <span>◆</span>
              </div>
              <p className="max-w-xl mx-auto text-sm md:text-base text-foreground-400 leading-relaxed">
                Based in Cicero, NY 13039, we care for properties across these
                Central New York communities.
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
                Liverpool{" "}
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
                  Get Your Free Liverpool Estimate
                </h2>
                <div className="ornament-divider max-w-xs mx-auto mb-6">
                  <span>◆</span>
                </div>
                <p className="text-sm md:text-base text-foreground-400 leading-relaxed mb-8">
                  Call (315) 663-8921 or request a free estimate and we will walk
                  the property, size up the work, and give you a clear,
                  no-obligation price. Office hours are Monday through Saturday,
                  7:00 AM to 7:00 PM.
                </p>
                <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 md:gap-4">
                  <Link to="/estimate" className="btn-gold whitespace-nowrap">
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
                  Licensed and insured, serving Liverpool and Central New York.{" "}
                  <Link
                    to="/#services"
                    className="text-primary-500 hover:text-primary-400 transition-colors duration-200"
                  >
                    See every landscaping service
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