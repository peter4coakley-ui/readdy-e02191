import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import JsonLd from "@/components/base/JsonLd";

const faqs = [
  {
    question: "What services does Grass Crown Landscaping offer?",
    answer:
      "We offer lawn mowing, trimming and edging, blowing and cleanup, mulch installation, and seasonal spring and fall cleanups. We also provide custom services tailored to your property's specific needs, from bed design to full landscape refresh. Every visit includes cleanup so your driveways, walkways, and patios are left spotless. If you're unsure what your property needs, we'll assess it for free and recommend the right plan.",
  },
  {
    question: "How often should I have my lawn mowed?",
    answer:
      "Most lawns in Central New York look their best with weekly mowing during the peak growing season, roughly late spring through early fall. During slower growth periods in early spring or late fall, bi-weekly mowing is usually plenty. Regular mowing keeps grass healthy, discourages weeds, and prevents the stress of cutting too much at once. We offer both weekly and bi-weekly schedules and will recommend the right cadence based on your lawn's growth rate and your preferences.",
  },
  {
    question: "How much does lawn mowing cost?",
    answer:
      "Lawn mowing typically runs $35 to $75 per visit for an average residential lot in the Cicero area, depending on lot size, terrain, and any obstacles like fences or beds. Signing up for a weekly or bi-weekly contract usually lowers the per-visit rate compared to one-time cuts. Trimming, edging, and cleanup are often included or available as a small add-on. For an exact price, we provide free, no-obligation estimates based on your specific property.",
  },
  {
    question: "What areas do you serve?",
    answer:
      "We're based in Cicero, NY, and proudly serve the surrounding Central New York communities, including North Syracuse, Clay, and Liverpool. Our service area is designed to keep response times quick and scheduling reliable, so you never have to wonder when we'll show up. If you're just outside these areas, reach out anyway — we're happy to let you know if your property falls within our coverage or recommend the best way to get started.",
  },
  {
    question: "Do I need to be home when you service my property?",
    answer:
      "No, you don't need to be home. Most of our work is done outdoors, so as long as we can access your yard, we can complete the job while you're away. Many of our customers are at work during the day and simply enjoy coming home to a freshly maintained property. We just ask that any gates are unlocked, pets are secured, and any special instructions are shared with us in advance so the visit goes smoothly.",
  },
  {
    question: "How do I get a quote or estimate?",
    answer:
      "Getting a quote is easy and completely free. You can request a free estimate through our website, and we'll reach out to understand your property and needs. For the most accurate pricing, we may schedule a quick walkthrough of your yard to assess size, terrain, and any specific requests. From there, we'll provide a clear, itemized estimate with no obligation. You can also book directly online for recurring services once you know what you need.",
  },
  {
    question: "What's the best time of year to start landscaping?",
    answer:
      "Spring and fall are the most popular seasons for landscaping and cleanups in Central New York, and they tend to fill up quickly. Spring is ideal for fresh mulch, planting, and getting your lawn ready for the growing season, while fall is perfect for leaf removal and preparing beds for winter. Booking ahead — even in late summer or early winter — often secures better availability and lets us plan your property into the schedule without a wait.",
  },
  {
    question: "Are you licensed and insured?",
    answer:
      "Yes. Grass Crown Landscaping LLC is a fully licensed and insured landscaping business serving Cicero, NY, and the surrounding area. That means you're protected against property damage or liability while we work, and you can trust that our team operates professionally and safely on every visit. We take pride in treating every property as if it were our own, so you can feel confident welcoming us onto your lawn season after season.",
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

export default function FAQSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [openIndex, setOpenIndex] = useState<number | null>(0);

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

    const elements = sectionRef.current?.querySelectorAll(".reveal");
    elements?.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="faq"
      ref={sectionRef}
      className="py-16 md:py-28 relative overflow-hidden"
    >
      <JsonLd data={faqSchema} />

      <div className="absolute inset-0 bg-gradient-to-b from-background-50 via-background-100/40 to-background-50" />
      <div className="absolute top-0 left-0 right-0 h-px bg-primary-500/20" />

      <div className="container relative z-10">
        <div className="text-center mb-12 md:mb-16 reveal">
          <div className="label-cinzel mb-4">Frequently Asked Questions</div>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6 font-display">
            Answers to Your{" "}
            <span className="text-gold-gradient">Landscaping Questions</span>
          </h2>
          <div className="ornament-divider max-w-xs mx-auto mb-6">
            <span>◆</span>
          </div>
          <p className="max-w-xl mx-auto text-sm md:text-base text-foreground-400 leading-relaxed">
            Everything you need to know about our services, scheduling, and
            pricing — answered straight so you can move forward with
            confidence.
          </p>
        </div>

        <div className="max-w-3xl mx-auto flex flex-col gap-3 md:gap-4">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <div
                key={faq.question}
                className="reveal border border-background-300/40 bg-background-100/40 transition-all duration-300 hover:border-primary-500/30"
                style={{ animationDelay: `${index * 60}ms` }}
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

        <div className="text-center mt-12 md:mt-16 reveal">
          <p className="mb-4 md:mb-6 text-sm text-foreground-400">
            Still have a question? We&apos;re happy to help.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 md:gap-4">
            <a href="tel:+13156638921" className="btn-gold">
              Call Us
            </a>
            <Link to="/estimate" className="btn-gold-outline">
              Request Free Estimate
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}