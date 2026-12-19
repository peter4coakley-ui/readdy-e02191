import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "@/components/feature/Navbar";
import Footer from "@/components/feature/Footer";
import JsonLd from "@/components/base/JsonLd";

const seoTitle = "Lawn Care & Landscaping FAQ | Grass Crown Landscaping LLC";
const seoDescription =
  "Answers to the most common lawn care and landscaping questions from homeowners in Cicero, NY and the Syracuse area. Mowing, mulch, cleanups, pricing, and more.";

const faqs = [
  {
    question: "How often should I mow my lawn?",
    answer:
      "Most lawns in the Cicero and Syracuse area look their best with weekly mowing during peak growing season, from late spring through early fall. When growth slows in early spring and late fall, every two weeks is usually plenty. Cutting regularly keeps grass healthy, discourages weeds, and avoids the stress of removing too much blade at once. We'll recommend the right cadence for your specific lawn and preferences.",
  },
  {
    question: "How much does professional lawn mowing and lawn care cost?",
    answer:
      "Lawn mowing typically runs $35 to $75 per visit for an average residential lot in Central New York, depending on size, terrain, and any obstacles like fences or beds. Recurring weekly or bi-weekly schedules usually lower the per-visit rate compared to one-time cuts. Trimming, edging, and cleanup are often included or available as a small add-on. For an exact price, we provide free, no-obligation estimates based on your specific property.",
  },
  {
    question: "When is the best time to install mulch, and how deep should it be?",
    answer:
      "Spring and early fall are the best times to install mulch in Central New York — spring locks in moisture before the summer heat, while fall insulates plant roots ahead of winter. We recommend a 2 to 3 inch layer for most beds; going deeper can suffocate roots and trap excess moisture. Before laying fresh material, we remove old, compacted mulch so your beds stay healthy and look crisp.",
  },
  {
    question: "Do you handle spring and fall cleanups?",
    answer:
      "Yes. Our spring cleanups remove winter debris, dead growth, and lingering leaves, then prep your beds for fresh mulch and planting. Fall cleanups focus on thorough leaf removal and getting your lawn and beds ready for winter. Both can be scheduled as one-time visits or folded into a seasonal maintenance package so your property stays tidy year-round.",
  },
  {
    question: "Do I need to sign a long-term contract, or can I book one-time service?",
    answer:
      "You're never locked in. We offer one-time service as well as weekly and bi-weekly recurring schedules, and you can pause or cancel anytime. Many customers start with a single visit to try us out before settling into a regular schedule. There are no long-term contracts — just consistent, reliable service at a fair price.",
  },
  {
    question: "What areas and towns do you serve?",
    answer:
      "We're based in Cicero, NY, and proudly serve the surrounding Central New York communities, including North Syracuse, Clay, Liverpool, and the greater Syracuse area. Our compact service area keeps response times quick and scheduling reliable. If you're nearby but not listed, reach out anyway — we'll gladly confirm whether your property falls within our coverage.",
  },
  {
    question: "Are you licensed and insured?",
    answer:
      "Yes. Grass Crown Landscaping LLC is fully licensed and insured, which means you're protected against property damage and liability while we work on your yard. Our team operates professionally and safely on every visit, treating each property as if it were our own. That peace of mind is part of why homeowners welcome us back season after season.",
  },
  {
    question: "How do I get a free estimate, and how fast do you respond?",
    answer:
      "Getting a quote is easy and completely free — just request an estimate through our website or give us a call. We typically respond within one business day to understand your property and needs, and may schedule a quick walkthrough for the most accurate pricing. From there, you'll receive a clear, itemized estimate with no obligation whatsoever.",
  },
];

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": faqs.map((faq) => ({
    "@type": "Question",
    "name": faq.question,
    "acceptedAnswer": {
      "@type": "Answer",
      "text": faq.answer,
    },
  })),
};

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  useEffect(() => {
    const originalTitle = document.title;
    const meta = document.querySelector('meta[name="description"]');
    const originalDescription = meta ? meta.getAttribute("content") : "";

    document.title = seoTitle;
    if (meta) {
      meta.setAttribute("content", seoDescription);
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
      <JsonLd data={faqSchema} />
      <Navbar />
      <main>
        {/* Header */}
        <section className="pt-28 md:pt-36 pb-10 md:pb-14 relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-b from-background-50 via-background-100/40 to-background-50" />
          <div className="container relative z-10">
            <div className="max-w-3xl mx-auto text-center">
              <div className="label-cinzel mb-4">Frequently Asked Questions</div>
              <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6 font-display leading-tight text-foreground-100">
                Lawn Care &{" "}
                <span className="text-gold-gradient">Landscaping FAQ</span>
              </h1>
              <div className="ornament-divider max-w-xs mx-auto mb-6">
                <span>◆</span>
              </div>
              <p className="text-sm md:text-base text-foreground-400 leading-relaxed">
                Straight answers to the questions homeowners around Cicero, NY
                and Syracuse ask us most — so you can make the right call for
                your lawn with confidence.
              </p>
            </div>
          </div>
        </section>

        {/* Accordion */}
        <section className="pb-16 md:pb-24">
          <div className="container">
            <div className="max-w-3xl mx-auto flex flex-col gap-3 md:gap-4">
              {faqs.map((faq, index) => {
                const isOpen = openIndex === index;
                return (
                  <div
                    key={faq.question}
                    className="border border-background-300/40 bg-background-100/40 transition-all duration-300 hover:border-primary-500/30"
                  >
                    <button
                      type="button"
                      onClick={() => setOpenIndex(isOpen ? null : index)}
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

            {/* CTA */}
            <div className="max-w-3xl mx-auto mt-12 md:mt-16 text-center">
              <div className="p-6 md:p-8 bg-primary-500/5 border border-primary-500/15">
                <h2 className="text-xl md:text-2xl font-bold font-display text-foreground-100 mb-3">
                  Still have a question?
                </h2>
                <p className="text-sm md:text-base text-foreground-400 leading-relaxed mb-6">
                  Get a free, no-obligation estimate tailored to your property —
                  we typically respond within one business day.
                </p>
                <div className="flex flex-col sm:flex-row items-center justify-center gap-3 md:gap-4">
                  <Link to="/estimate" className="btn-gold">
                    Request Free Estimate
                  </Link>
                  <a href="tel:+13156638921" className="btn-gold-outline">
                    Call Us
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}