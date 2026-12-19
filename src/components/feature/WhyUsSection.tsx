import { useEffect, useRef } from "react";

const reasons = [
  {
    icon: "ri-shield-check-line",
    title: "Professional Excellence",
    description:
      "We bring a high-end, detail-obsessed approach to every property. Your lawn deserves nothing less than crown-worthy care.",
  },
  {
    icon: "ri-award-line",
    title: "Premium Quality",
    description:
      "We don't cut corners — literally. Every edge is sharp, every line is straight, every result is crown-worthy.",
  },
  {
    icon: "ri-time-line",
    title: "Reliable & Punctual",
    description:
      "We show up when we say we will. Consistent scheduling means your lawn is always ready when you need it.",
  },
  {
    icon: "ri-plant-line",
    title: "Eco-Conscious",
    description:
      "We care for your lawn and the environment. Responsible practices that keep your property and community thriving.",
  },
];

export default function WhyUsSection() {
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
    <section ref={sectionRef} className="py-16 md:py-28 relative overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-px bg-primary-500/20" />
      <div className="absolute inset-0 bg-background-50" />

      <div className="container relative z-10">
        <div className="text-center mb-12 md:mb-16 reveal">
          <img
            src="https://predeploy-709685ff-grasscrown-n5cgjrdr-z2vwupp5yuqp4lm7.manus.space/manus-storage/tagline_f9c80bbc.png"
            alt="Where Lawns Earn Their Crown"
            className="h-24 md:h-32 lg:h-40 w-auto mx-auto object-contain"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 mb-12 md:mb-20">
          {reasons.map((reason, index) => (
            <div
              key={reason.title}
              className="reveal text-center p-6 md:p-8 group transition-all duration-300 hover:bg-background-100/50 border border-transparent hover:border-background-300/30"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="w-10 h-10 md:w-12 md:h-12 mx-auto mb-4 md:mb-5 flex items-center justify-center border border-primary-500/30 text-primary-500">
                <i className={`${reason.icon} text-lg md:text-xl`} />
              </div>
              <h3 className="text-sm md:text-base font-semibold mb-2 md:mb-3 text-foreground-100 font-display">
                {reason.title}
              </h3>
              <p className="text-xs md:text-sm text-foreground-400 leading-relaxed">
                {reason.description}
              </p>
            </div>
          ))}
        </div>

        <div className="reveal relative p-6 md:p-10 lg:p-14 text-center overflow-hidden border border-primary-500/20 bg-background-100/30">
          <div className="absolute top-0 left-0 border-t-2 border-l-2 border-primary-500 w-6 h-6 md:w-8 md:h-8" />
          <div className="absolute top-0 right-0 border-t-2 border-r-2 border-primary-500 w-6 h-6 md:w-8 md:h-8" />
          <div className="absolute bottom-0 left-0 border-b-2 border-l-2 border-primary-500 w-6 h-6 md:w-8 md:h-8" />
          <div className="absolute bottom-0 right-0 border-b-2 border-r-2 border-primary-500 w-6 h-6 md:w-8 md:h-8" />

          <div className="label-cinzel mb-4">Our Promise</div>
          <blockquote className="text-xl md:text-2xl lg:text-3xl font-semibold italic mb-4 md:mb-6 leading-relaxed text-foreground-100 font-serif">
            "We treat every property as if it were our own — with the
            precision, pride, and professionalism that{" "}
            <span className="text-gold-gradient">only a crown deserves.</span>
            "
          </blockquote>
          <div className="ornament-divider max-w-xs mx-auto mb-4 md:mb-6">
            <span>◆</span>
          </div>
          <p className="text-xs md:text-sm text-foreground-400">
            — Grass Crown Landscaping LLC, Cicero, NY
          </p>
        </div>
      </div>
    </section>
  );
}