import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";

const services: {
  title: string;
  description: string;
  note: string;
  href?: string;
}[] = [
  {
    title: "Lawn Mowing",
    description:
      "Precision cuts that leave your lawn with those signature professional stripes. Every pass is deliberate, every edge is clean.",
    note: "Weekly & bi-weekly schedules available",
    href: "/services/lawn-mowing",
  },
  {
    title: "Trimming & Edging",
    description:
      "Sharp, defined borders that frame your property with the crisp lines of a well-kept estate. No overhang, no guesswork.",
    note: "String trimming & blade edging",
  },
  {
    title: "Blowing & Cleanup",
    description:
      "After every service, we leave your property spotless — driveways, walkways, and patios cleared of all debris.",
    note: "Included with every service visit",
  },
  {
    title: "Mulch Installation",
    description:
      "Rich, dark mulch that suppresses weeds, retains moisture, and gives your beds that finished, polished look.",
    note: "Premium dark mulch available",
    href: "/services/mulch-installation",
  },
  {
    title: "Seasonal Cleanups",
    description:
      "Spring and fall cleanups that prepare your landscape for the season ahead — leaf removal, bed clearing, and debris hauling.",
    note: "Spring & fall packages",
    href: "/services/seasonal-cleanups",
  },
  {
    title: "Custom Services",
    description:
      "Have a specific vision for your property? We work with you to craft a tailored plan that brings your landscape to its full potential.",
    note: "Free consultation included",
  },
];

export default function ServicesSection() {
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
      id="services"
      ref={sectionRef}
      className="py-16 md:py-28 relative overflow-hidden"
    >
      <div className="absolute inset-0 bg-gradient-to-b from-background-50 via-background-50/95 to-background-50" />

      <div className="container relative z-10">
        <div className="text-center mb-12 md:mb-20 reveal">
          <div className="label-cinzel mb-4">What We Offer</div>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6 font-display">
            Royal-Grade{" "}
            <span className="text-gold-gradient">Property Services</span>
          </h2>
          <div className="ornament-divider max-w-xs mx-auto mb-6">
            <span>◆</span>
          </div>
          <p className="max-w-xl mx-auto text-sm md:text-base text-foreground-400 leading-relaxed">
            From the first cut of spring to the final cleanup of fall, Grass
            Crown delivers meticulous care that keeps your property looking its
            finest.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
          {services.map((service, index) => {
            const cardClass =
              "reveal group relative p-6 md:p-8 bg-background-100/50 border border-background-300/30 transition-all duration-300 hover:bg-background-200/50 hover:border-primary-500/30 block";
            const cardInner = (
              <>
                <div className="absolute top-0 left-0 right-0 h-px bg-primary-500/0 group-hover:bg-primary-500/30 transition-all duration-300" />
                <div className="text-xl md:text-2xl mb-4 md:mb-5 text-primary-500">✦</div>
                <h3 className="text-lg md:text-xl font-semibold mb-3 text-foreground-100 font-display">
                  {service.title}
                </h3>
                <p className="text-sm text-foreground-400 leading-relaxed mb-4 md:mb-5">
                  {service.description}
                </p>
                <div className="inline-flex items-center gap-2 text-xs text-primary-500">
                  <span className="w-4 h-px bg-primary-500" />
                  {service.note}
                  {service.href && (
                    <i className="ri-arrow-right-line transition-transform duration-300 group-hover:translate-x-1" />
                  )}
                </div>
              </>
            );

            return service.href ? (
              <Link
                key={service.title}
                to={service.href}
                className={`${cardClass} cursor-pointer`}
                style={{ animationDelay: `${index * 100}ms` }}
              >
                {cardInner}
              </Link>
            ) : (
              <div
                key={service.title}
                className={cardClass}
                style={{ animationDelay: `${index * 100}ms` }}
              >
                {cardInner}
              </div>
            );
          })}
        </div>

        <div className="text-center mt-12 md:mt-16 reveal">
          <p className="mb-4 md:mb-6 text-sm text-foreground-400">
            Not sure what your property needs? We&apos;ll assess it for free.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 md:gap-4">
            <Link
              to="/booking"
              className="btn-gold"
            >
              Book Now
            </Link>
            <Link
              to="/estimate"
              className="btn-gold-outline"
            >
              Schedule a Free Consultation
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}