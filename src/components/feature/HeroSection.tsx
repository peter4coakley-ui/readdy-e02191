import { Link } from "react-router-dom";
import { useEffect, useRef } from "react";

const stats = [
  { value: "100%", label: "Satisfaction Guaranteed" },
  { value: "5★", label: "Rated Service" },
  { value: "Local", label: "Cicero, NY Experts" },
];

export default function HeroSection() {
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

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative min-h-[600px] md:min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage:
            "url(https://readdy.ai/api/search-image?query=Dark%20moody%20landscape%20photography%20with%20lush%20green%20grass%20in%20foreground%2C%20dramatic%20dark%20sky%2C%20cinematic%20lighting%2C%20deep%20shadows%2C%20premium%20luxury%20aesthetic%2C%20rich%20green%20and%20gold%20tones%2C%20editorial%20quality%2C%20dark%20background%20with%20subtle%20grass%20texture&width=1920&height=1080&seq=hero-bg-001&orientation=landscape)",
        }}
      />
      {/* Dark overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/70" />
      {/* Pattern overlay */}
      <div className="absolute inset-0 opacity-20 bg-[radial-gradient(ellipse_at_center,_rgba(200,168,85,0.15)_0%,_transparent_70%)]" />

      {/* Top line */}
      <div className="absolute top-0 left-0 right-0 h-px bg-primary-500/20" />

      {/* Content */}
      <div className="relative z-10 container text-center flex flex-col items-center gap-6 md:gap-8 pt-16 md:pt-20">
        <div className="label-cinzel animate-fade-in text-foreground-300 text-[10px] md:text-xs">
          Cicero, New York · Premium Landscaping
        </div>

        <div className="flex flex-col items-center gap-4 md:gap-6">
          <img
            src="https://storage.readdy-site.link/project_files/152b5778-0771-4840-a5b7-f59c07b1d273/9be7d9f8-ee58-4294-8cbd-5115a95fb9c2_compressed_logo_eb74d9f4-removebg-preview.webp"
            alt="Grass Crown Landscaping LLC"
            className="h-28 md:h-40 lg:h-52 w-auto object-contain"
          />
          <div className="text-center">
            <h1 className="text-3xl md:text-5xl lg:text-7xl font-bold leading-none mb-2 font-display">
              <span className="text-gold-gradient">Grass Crown</span>
            </h1>
            <div className="text-xs md:text-base text-foreground-300 tracking-widest uppercase mb-1 font-cinzel">
              Landscaping LLC
            </div>
            <div className="ornament-divider max-w-xs mx-auto mt-3">
              <span>◆</span>
            </div>
            <p className="mt-3 text-sm md:text-lg italic text-foreground-200 font-serif">
              Where Lawns Earn Their Crown
            </p>
          </div>
        </div>

        <p className="max-w-xl text-sm md:text-lg text-foreground-300 leading-relaxed px-4">
          A professional, high-end landscaping service that gives your property the royal treatment it deserves.
        </p>

        <div className="flex flex-col sm:flex-row items-center gap-3 md:gap-4">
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
            Request Free Estimate
          </Link>
          <button
            onClick={() => scrollToSection("#gallery")}
            className="btn-gold-outline"
          >
            View Our Work
          </button>
        </div>

        <div className="flex flex-wrap justify-center gap-6 md:gap-8 lg:gap-12 mt-2 md:mt-4">
          {stats.map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="text-xl md:text-2xl font-bold text-gold-gradient font-display">
                {stat.value}
              </div>
              <div className="text-[10px] md:text-xs mt-1 text-foreground-500 tracking-widest uppercase font-cinzel">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll down indicator */}
      <button
        onClick={() => scrollToSection("#services")}
        className="absolute bottom-6 md:bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 group cursor-pointer"
        aria-label="Scroll down"
      >
        <span className="text-[10px] md:text-xs text-foreground-500 tracking-widest uppercase font-cinzel">
          Discover
        </span>
        <i className="ri-arrow-down-line text-foreground-500 group-hover:text-primary-500 transition-colors duration-200 animate-bounce" />
      </button>
    </section>
  );
}