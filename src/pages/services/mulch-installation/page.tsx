import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "@/components/feature/Navbar";
import Footer from "@/components/feature/Footer";
import JsonLd from "@/components/base/JsonLd";
import {
  includedItems,
  projects,
  mulchBenefits,
  scheduleGuide,
  processSteps,
  serviceAreas,
  faqs,
  serviceSchema,
  faqSchema,
} from "./data";

const seoTitle = "Mulch Installation in Cicero, NY | Grass Crown Landscaping";
const seoDescription =
  "Professional mulch installation in Cicero, NY and surrounding Central New York communities. Bed clearing, clean edging, premium dark mulch, and free estimates.";

export default function MulchInstallation() {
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
              src="https://predeploy-709685ff-grasscrown-n5cgjrdr-z2vwupp5yuqp4lm7.manus.space/manus-storage/work4_6a00a4c2.png"
              alt="Fresh dark mulch bed with precision-edged borders beside a residential porch in Cicero, NY"
              className="w-full h-full object-cover object-top"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/55 to-black/75" />
          </div>

          <div className="container relative z-10 w-full py-24 md:py-28">
            <div className="max-w-3xl">
              <div className="label-cinzel mb-4 text-primary-400">
                Mulch Installation
              </div>
              <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold mb-6 font-display leading-tight text-white">
                Mulch Installation in{" "}
                <span className="text-gold-gradient">Cicero, NY</span>
              </h1>
              <p className="text-base md:text-lg text-white/80 leading-relaxed mb-8 max-w-2xl">
                Grass Crown Landscaping LLC installs premium dark mulch for
                residential properties in Cicero, NY and the surrounding Central
                New York communities, including North Syracuse, Clay, Liverpool,
                Bridgeport, Brewerton, Mattydale, and Salina. Beds are cleared
                and edged before fresh mulch goes down, and we supply the mulch
                ourselves — no ordering or hauling on your end. Estimates are
                free, and you can reach the team at (315) 663-8921.
              </p>
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 md:gap-4">
                <Link to="/estimate" className="btn-gold whitespace-nowrap">
                  Request Free Estimate
                </Link>
                <Link to="/booking" className="btn-gold-outline whitespace-nowrap">
                  Book Now
                </Link>
              </div>
              <div className="flex flex-wrap items-center gap-x-6 gap-y-3 mt-8 text-sm text-white/70">
                <span className="flex items-center gap-2">
                  <i className="ri-leaf-line text-primary-400" />
                  Premium dark mulch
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
                Every Mulch Bed,{" "}
                <span className="text-gold-gradient">Done Right</span>
              </h2>
              <div className="ornament-divider max-w-xs mx-auto mb-6">
                <span>◆</span>
              </div>
              <p className="max-w-xl mx-auto text-sm md:text-base text-foreground-400 leading-relaxed">
                Preparation comes first. Here&apos;s the sequence we follow on
                every bed we install.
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

        {/* Projects We Install */}
        <section className="py-16 md:py-24 bg-background-100/30 border-y border-background-300/20">
          <div className="container">
            <div className="text-center mb-12 md:mb-16 reveal">
              <div className="label-cinzel mb-4">Projects</div>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6 font-display">
                Projects We{" "}
                <span className="text-gold-gradient">Install</span>
              </h2>
              <div className="ornament-divider max-w-xs mx-auto mb-6">
                <span>◆</span>
              </div>
              <p className="max-w-xl mx-auto text-sm md:text-base text-foreground-400 leading-relaxed">
                Real mulch work from Cicero-area homes — bed refreshes, tree
                rings, walkway beds and new installations.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
              {projects.map((project, index) => (
                <div
                  key={project.title}
                  className="reveal group bg-background-50 border border-background-300/40 overflow-hidden transition-all duration-300 hover:border-primary-500/30"
                  style={{ animationDelay: `${index * 80}ms` }}
                >
                  <div className="w-full h-56 md:h-60 overflow-hidden">
                    <img
                      src={project.image}
                      alt={project.alt}
                      className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-6">
                    <h3 className="text-lg font-semibold mb-2 text-foreground-100 font-display">
                      {project.title}
                    </h3>
                    <p className="text-sm text-foreground-400 leading-relaxed">
                      {project.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Why Mulch Matters */}
        <section className="py-16 md:py-24">
          <div className="container">
            <div className="text-center mb-12 md:mb-16 reveal">
              <div className="label-cinzel mb-4">Why Mulch Matters</div>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6 font-display">
                What Fresh Mulch{" "}
                <span className="text-gold-gradient">Actually Does</span>
              </h2>
              <div className="ornament-divider max-w-xs mx-auto mb-6">
                <span>◆</span>
              </div>
              <p className="max-w-xl mx-auto text-sm md:text-base text-foreground-400 leading-relaxed">
                Mulch is not just a finishing touch. It does real work in the bed
                through the whole season.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
              {mulchBenefits.map((item, index) => (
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
                Two windows suit fresh mulch upstate, and both get busy fast.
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

            <div className="text-center mt-10 reveal">
              <div className="flex flex-col sm:flex-row items-center justify-center gap-3 md:gap-4">
                <Link
                  to="/services/seasonal-cleanups"
                  className="btn-gold-outline whitespace-nowrap"
                >
                  See Seasonal Cleanups
                </Link>
                <Link
                  to="/services/lawn-mowing"
                  className="btn-gold-outline whitespace-nowrap"
                >
                  See Lawn Mowing
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* How the Process Works */}
        <section className="py-16 md:py-24">
          <div className="container">
            <div className="text-center mb-12 md:mb-16 reveal">
              <div className="label-cinzel mb-4">The Process</div>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6 font-display">
                How It{" "}
                <span className="text-gold-gradient">Works</span>
              </h2>
              <div className="ornament-divider max-w-xs mx-auto mb-6">
                <span>◆</span>
              </div>
              <p className="max-w-xl mx-auto text-sm md:text-base text-foreground-400 leading-relaxed">
                Five steps from first call to a finished bed line.
              </p>
            </div>

            <div className="max-w-3xl mx-auto flex flex-col gap-4">
              {processSteps.map((step, index) => (
                <div
                  key={step.title}
                  className="reveal flex gap-4 sm:gap-6 p-6 md:p-7 bg-background-100/50 border border-background-300/30"
                  style={{ animationDelay: `${index * 80}ms` }}
                >
                  <div className="w-10 h-10 flex items-center justify-center border border-primary-500/30 text-primary-500 font-display shrink-0">
                    {index + 1}
                  </div>
                  <div>
                    <h3 className="text-base md:text-lg font-semibold mb-1.5 text-foreground-100 font-display">
                      {step.title}
                    </h3>
                    <p className="text-sm text-foreground-400 leading-relaxed">
                      {step.detail}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="text-center mt-10 reveal">
              <Link to="/estimate" className="btn-gold whitespace-nowrap">
                Start With a Free Estimate
              </Link>
            </div>
          </div>
        </section>

        {/* Service Area */}
        <section className="py-16 md:py-24 bg-background-100/30 border-y border-background-300/20">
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
                Based in Cicero, NY 13039, we install mulch for homeowners
                throughout the surrounding Central New York communities.
                Homeowners just outside these areas are welcome to reach out and
                confirm coverage.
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
        <section className="py-16 md:py-24">
          <div className="container">
            <div className="text-center mb-12 md:mb-16 reveal">
              <div className="label-cinzel mb-4">FAQ</div>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6 font-display">
                Mulch{" "}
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
        <section className="py-16 md:py-24 bg-background-100/30 border-y border-background-300/20">
          <div className="container">
            <div className="max-w-3xl mx-auto text-center reveal">
              <div className="p-8 md:p-12 bg-primary-500/5 border border-primary-500/15">
                <div className="label-cinzel mb-4">Ready When You Are</div>
                <h2 className="text-2xl md:text-4xl font-bold font-display text-foreground-100 mb-4">
                  Get Your Free Mulch Estimate
                </h2>
                <div className="ornament-divider max-w-xs mx-auto mb-6">
                  <span>◆</span>
                </div>
                <p className="text-sm md:text-base text-foreground-400 leading-relaxed mb-8">
                  We&apos;ll assess your beds for free and give you a clear,
                  no-obligation price for clearing, edging and fresh dark mulch —
                  usually within one business day.
                </p>
                <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 md:gap-4">
                  <Link to="/estimate" className="btn-gold whitespace-nowrap">
                    Request Free Estimate
                  </Link>
                  <Link
                    to="/booking"
                    className="btn-gold-outline whitespace-nowrap"
                  >
                    Book Now
                  </Link>
                </div>
                <p className="text-xs text-foreground-500 mt-6">
                  Still have a question?{" "}
                  <Link
                    to="/faq"
                    className="text-primary-500 hover:text-primary-400 transition-colors duration-200"
                  >
                    Read our lawn care and landscaping FAQ
                  </Link>
                  , or call{" "}
                  <a
                    href="tel:+13156638921"
                    className="text-primary-500 hover:text-primary-400 transition-colors duration-200"
                  >
                    (315) 663-8921
                  </a>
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