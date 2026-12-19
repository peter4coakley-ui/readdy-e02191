import { Link } from "react-router-dom";

export default function CTABanner() {
  return (
    <section className="relative py-16 md:py-24 overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage:
            "url(https://readdy.ai/api/search-image?query=Dark%20luxury%20landscape%20garden%20aerial%20view%20at%20dusk%2C%20perfectly%20manicured%20green%20lawn%20with%20crown%20shaped%20topiary%2C%20golden%20hour%20lighting%2C%20cinematic%20dark%20moody%20atmosphere%2C%20rich%20green%20and%20gold%20tones%2C%20premium%20estate%20photography%2C%20editorial%20quality&width=1920&height=800&seq=cta-bg-001&orientation=landscape)",
        }}
      />
      <div className="absolute inset-0 bg-black/60" />
      <div className="absolute top-0 left-0 right-0 h-px bg-primary-500/20" />
      <div className="absolute bottom-0 left-0 right-0 h-px bg-primary-500/20" />

      <div className="container relative z-10 text-center px-4">
        <div className="label-cinzel mb-4 text-[10px] md:text-xs">Ready to Get Started?</div>
        <h2 className="text-2xl md:text-3xl lg:text-4xl xl:text-5xl font-bold mb-4 md:mb-6 leading-tight font-display">
          Your Property Deserves{" "}
          <span className="text-gold-gradient">a Crown</span>
        </h2>
        <p className="max-w-lg mx-auto mb-8 md:mb-10 text-sm md:text-base text-foreground-300 leading-relaxed">
          Join homeowners across Cicero and Central New York who trust Grass
          Crown to keep their properties looking their absolute finest.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 md:gap-4">
          <Link
            to="/estimate"
            className="btn-gold"
          >
            Request Free Estimate
          </Link>
          <a
            href="https://www.facebook.com/profile.php?id=61590678157366"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-gold-outline flex items-center gap-2"
          >
            <i className="ri-facebook-line" />
            Message Us on Facebook
          </a>
        </div>
      </div>
    </section>
  );
}