import { Link } from "react-router-dom";

const footerNav = [
  { label: "Home", href: "/#home", isHash: true },
  { label: "Services", href: "/#services", isHash: true },
  { label: "Our Work", href: "/#gallery", isHash: true },
  { label: "About", href: "/#about", isHash: true },
  { label: "Book Now", href: "/booking", isHash: false },
  { label: "Contact", href: "/estimate", isHash: false },
];

const footerServices = [
  { label: "Lawn Mowing", href: "/services/lawn-mowing" },
  { label: "Trimming & Edging", href: "/#services" },
  { label: "Blowing & Cleanup", href: "/#services" },
  { label: "Mulch Installation", href: "/services/mulch-installation" },
  { label: "Seasonal Cleanups", href: "/services/seasonal-cleanups" },
  { label: "Custom Services", href: "/#services" },
];

export default function Footer() {
  return (
    <footer>
      <div className="bg-background-100/50 border-t border-background-300/30" />
      <div className="container py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12">
          <div className="lg:col-span-2">
            <img
              src="https://storage.readdy-site.link/project_files/152b5778-0771-4840-a5b7-f59c07b1d273/9be7d9f8-ee58-4294-8cbd-5115a95fb9c2_compressed_logo_eb74d9f4-removebg-preview.webp"
              alt="Grass Crown Landscaping LLC"
              className="h-16 md:h-20 w-auto object-contain mb-4 md:mb-6"
            />
            <p className="text-sm text-foreground-400 leading-relaxed mb-4 md:mb-6 max-w-sm">
              A professional, high-end landscaping service that provides your
              landscape with its very own crown. Serving Cicero, NY and
              surrounding Central New York communities.
            </p>
            <div className="flex items-center gap-2 mb-3">
              <i className="ri-map-pin-line text-primary-500" />
              <span className="text-sm text-foreground-400">
                Cicero, NY 13039
              </span>
            </div>
            <a
              href="tel:+13156638921"
              className="flex items-center gap-2 mb-3 text-sm text-foreground-400 transition-colors duration-200 hover:text-primary-500"
            >
              <i className="ri-phone-line text-primary-500" />
              <span>(315) 663-8921</span>
            </a>
            <div className="flex items-start gap-2 mb-3">
              <i className="ri-time-line text-primary-500" />
              <div className="text-sm text-foreground-400">
                <div className="font-semibold text-foreground-200 mb-1">
                  Opening Hours
                </div>
                <div>Mon – Sat: 7:00 AM – 7:00 PM</div>
                <div>Sunday: Closed</div>
              </div>
            </div>
            <a
              href="https://www.facebook.com/profile.php?id=61590678157366"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-foreground-400 transition-colors duration-200 group hover:text-primary-500"
            >
              <div className="w-8 h-8 flex items-center justify-center border border-background-300/50 transition-all duration-200 group-hover:border-primary-500">
                <i className="ri-facebook-line text-sm" />
              </div>
              <span className="text-xs transition-colors duration-200">
                Follow on Facebook
              </span>
            </a>
          </div>

          <div>
            <h4 className="mb-4 md:mb-6 text-sm font-semibold text-foreground-100 tracking-wider uppercase font-cinzel">
              Navigation
            </h4>
            <ul className="flex flex-col gap-3">
              {footerNav.map((link) => (
                <li key={link.href}>
                  <Link
                    to={link.href}
                    className="text-sm text-foreground-400 transition-colors duration-200 group flex items-center gap-2 hover:text-primary-500 cursor-pointer"
                  >
                    <span className="w-3 h-px bg-primary-500/30 group-hover:bg-primary-500 transition-colors duration-200" />
                    {link.label}
                  </Link>
                </li>
              ))}
              <li>
                <a
                  href="https://app.nocoos.com/signin?redirect=/project"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-foreground-400 transition-colors duration-200 group flex items-center gap-2 hover:text-primary-500 cursor-pointer"
                >
                  <span className="w-3 h-px bg-primary-500/30 group-hover:bg-primary-500 transition-colors duration-200" />
                  Admin Log In
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="mb-4 md:mb-6 text-sm font-semibold text-foreground-100 tracking-wider uppercase font-cinzel">
              Services
            </h4>
            <ul className="flex flex-col gap-3">
              {footerServices.map((service) => (
                <li key={service.label}>
                  <Link
                    to={service.href}
                    className="text-sm text-foreground-400 transition-colors duration-200 flex items-center gap-2 hover:text-primary-500 cursor-pointer"
                  >
                    <span className="w-3 h-px bg-primary-500/30" />
                    {service.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Location & Map */}
      <div className="container pb-12 md:pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-8 items-stretch">
          <div className="bg-background-100/50 border border-background-300/30 rounded-lg overflow-hidden min-h-[280px] md:min-h-[320px]">
            <iframe
              title="Grass Crown Landscaping Location Map"
              src="https://www.google.com/maps?q=43.1759,-76.1194&z=14&output=embed"
              className="w-full h-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
          <div className="flex flex-col justify-center gap-4 p-6 md:p-8 bg-background-100/50 border border-background-300/30 rounded-lg">
            <h4 className="text-sm font-semibold text-foreground-100 tracking-wider uppercase font-cinzel">
              Visit Us
            </h4>
            <div className="flex items-center gap-2">
              <i className="ri-map-pin-line text-primary-500" />
              <span className="text-sm text-foreground-400">Cicero, NY 13039</span>
            </div>
            <div className="flex items-center gap-2">
              <i className="ri-time-line text-primary-500" />
              <span className="text-sm text-foreground-400">Mon – Sat: 7:00 AM – 7:00 PM</span>
            </div>
            <a
              href="https://www.google.com/maps/dir/?api=1&destination=43.1759,-76.1194"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-gold-outline inline-flex items-center justify-center gap-2 mt-2 w-full sm:w-auto"
            >
              <i className="ri-navigation-line" />
              Get Directions
            </a>
          </div>
        </div>
      </div>
      <div className="bg-background-100/50 border-t border-background-300/30">
        <div className="container py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-foreground-500">
            © 2026 Grass Crown Landscaping LLC. All rights reserved.
          </p>
          <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-4">
            <p className="text-xs text-foreground-500 italic">
              Where Lawns Earn Their Crown
            </p>
            <span className="hidden sm:inline text-foreground-500/30">|</span>
            <a
              href="https://nocoos.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs text-foreground-500/60 transition-colors duration-200 hover:text-primary-500"
            >
              Built by NOCO OS
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}