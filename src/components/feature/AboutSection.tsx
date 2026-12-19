import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";

const highlights = [
  "Professional quality landscaping services",
  "Serving Cicero, NY and surrounding areas",
  "Consistent, reliable scheduling you can count on",
  "Attention to detail on every single visit",
  "Property treated with care and respect",
  "Transparent pricing — no hidden fees",
];

export default function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null);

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
      id="about"
      ref={sectionRef}
      className="py-16 md:py-28 relative overflow-hidden"
    >
      <div className="absolute right-0 top-0 bottom-0 w-1/2 bg-primary-500/5" />
      <div className="container relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 md:gap-16 items-center">
          <div>
            <div className="reveal">
              <div className="label-cinzel mb-4">Our Story</div>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6 leading-tight font-display">
                A Crown-Worthy{" "}
                <span className="text-gold-gradient">Standard of Care</span>
              </h2>
            </div>
            <div className="reveal">
              <div className="ornament-divider mb-6 md:mb-8">
                <span>◆</span>
              </div>
            </div>
            <div className="reveal">
              <p className="text-sm md:text-base text-foreground-300 leading-relaxed mb-4 md:mb-5">
                Grass Crown Landscaping LLC was founded on a simple belief:
                every property deserves to look its absolute best. Based in
                Cicero, NY, we bring a professional, high-end approach to
                residential landscaping that most homeowners have never
                experienced before.
              </p>
              <p className="text-sm md:text-base text-foreground-300 leading-relaxed mb-6 md:mb-8">
                We don&apos;t just mow lawns — we craft outdoor spaces. From the first
                blade of grass to the final edge, every detail is handled with
                the precision and care that your property deserves. That&apos;s what
                it means to earn a crown.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {highlights.map((item, index) => (
                <div
                  key={item}
                  className="reveal flex items-start gap-3"
                  style={{ animationDelay: `${index * 80}ms` }}
                >
                  <i className="ri-check-line text-primary-500 mt-0.5 flex-shrink-0" />
                  <span className="text-sm text-foreground-400">{item}</span>
                </div>
              ))}
            </div>

            <div className="reveal mt-8 md:mt-10">
              <Link
                to="/estimate"
                className="btn-gold"
              >
                Work With Us
              </Link>
            </div>
          </div>

          <div className="reveal flex flex-col items-center justify-center">
            <div className="relative p-8 md:p-12 flex items-center justify-center">
              <div className="absolute top-0 left-0 w-5 h-5 md:w-6 md:h-6 border-t-2 border-l-2 border-primary-500" />
              <div className="absolute top-0 right-0 w-5 h-5 md:w-6 md:h-6 border-t-2 border-r-2 border-primary-500" />
              <div className="absolute bottom-0 left-0 w-5 h-5 md:w-6 md:h-6 border-b-2 border-l-2 border-primary-500" />
              <div className="absolute bottom-0 right-0 w-5 h-5 md:w-6 md:h-6 border-b-2 border-r-2 border-primary-500" />
              <img
                src="https://storage.readdy-site.link/project_files/152b5778-0771-4840-a5b7-f59c07b1d273/9be7d9f8-ee58-4294-8cbd-5115a95fb9c2_compressed_logo_eb74d9f4-removebg-preview.webp"
                alt="Grass Crown Landscaping LLC"
                className="w-40 h-40 md:w-52 md:h-52 lg:w-64 lg:h-64 object-contain"
              />
            </div>
            <div className="mt-6 md:mt-8 text-center">
              <p className="text-base md:text-lg italic text-foreground-200 font-serif">
                "Where Lawns Earn Their Crown"
              </p>
              <p className="mt-2 text-[10px] md:text-xs text-foreground-500 tracking-widest uppercase font-cinzel">
                Cicero, NY · Landscaping LLC
              </p>
            </div>
            <div className="mt-4 md:mt-6 px-4 md:px-6 py-3 md:py-4 text-center border border-background-300/30 bg-background-100/30">
              <div className="label-cinzel mb-1">Service Area</div>
              <p className="text-xs md:text-sm text-foreground-400">
                Cicero, North Syracuse, Clay, Liverpool,
                <br />
                and surrounding Central New York communities
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}