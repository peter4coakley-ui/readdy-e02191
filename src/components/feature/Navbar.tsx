import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";

type NavChild = {
  label: string;
  href: string;
  isHash: boolean;
};

type NavLink = {
  label: string;
  href: string;
  isHash: boolean;
  children?: NavChild[];
};

const navLinks: NavLink[] = [
  { label: "Home", href: "/#home", isHash: true },
  {
    label: "Services",
    href: "/#services",
    isHash: true,
    children: [
      { label: "All Services", href: "/#services", isHash: true },
      {
        label: "Lawn Mowing",
        href: "/services/lawn-mowing",
        isHash: false,
      },
      {
        label: "Seasonal Cleanups",
        href: "/services/seasonal-cleanups",
        isHash: false,
      },
      {
        label: "Mulch Installation",
        href: "/services/mulch-installation",
        isHash: false,
      },
      {
        label: "Landscaping in Liverpool",
        href: "/landscaping-liverpool-ny",
        isHash: false,
      },
    ],
  },
  { label: "Our Work", href: "/#gallery", isHash: true },
  { label: "About", href: "/#about", isHash: true },
  { label: "Blog", href: "/blog", isHash: false },
  { label: "FAQ", href: "/faq", isHash: false },
  { label: "Book Now", href: "/booking", isHash: false },
  { label: "Contact", href: "/estimate", isHash: false },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const isHome = location.pathname === "/";

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (href: string) => {
    setMobileOpen(false);
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleNavClick = (href: string, isHash: boolean) => {
    setMobileOpen(false);
    if (isHash && isHome) {
      const target = href.replace("/", "");
      setTimeout(() => {
        const element = document.querySelector(target);
        if (element) {
          element.scrollIntoView({ behavior: "smooth" });
        }
      }, 100);
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-background-50/95 backdrop-blur-md border-b border-background-300/30"
          : "bg-transparent"
      }`}
    >
      <div className="container">
        <div className="flex items-center justify-between h-20">
          <Link
            to="/"
            className="flex items-center gap-3 group cursor-pointer"
          >
            <img
              src="https://storage.readdy-site.link/project_files/152b5778-0771-4840-a5b7-f59c07b1d273/9be7d9f8-ee58-4294-8cbd-5115a95fb9c2_compressed_logo_eb74d9f4-removebg-preview.webp"
              alt="Grass Crown Landscaping LLC"
              className="h-14 w-auto object-contain transition-transform duration-300 group-hover:scale-105"
            />
          </Link>

          <nav className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) =>
              link.children ? (
                <div key={link.href} className="relative group">
                  <Link
                    to={link.href}
                    onClick={() => handleNavClick(link.href, link.isHash)}
                    className="relative flex items-center gap-1 text-sm text-foreground-300 tracking-widest uppercase transition-colors duration-200 cursor-pointer group-hover:text-primary-500"
                  >
                    {link.label}
                    <i className="ri-arrow-down-s-line text-base" />
                    <span className="absolute -bottom-1 left-0 h-px w-0 bg-primary-500 transition-all duration-300 group-hover:w-full" />
                  </Link>
                  <div className="absolute left-0 top-full pt-4 opacity-0 invisible translate-y-1 transition-all duration-200 group-hover:opacity-100 group-hover:visible group-hover:translate-y-0">
                    <div className="min-w-[220px] bg-background-50/95 backdrop-blur-md border border-background-300/30 p-2">
                      {link.children.map((child) => (
                        <Link
                          key={child.href}
                          to={child.href}
                          onClick={() => handleNavClick(child.href, child.isHash)}
                          className="flex items-center gap-2 px-4 py-3 text-sm text-foreground-300 transition-colors duration-200 hover:text-primary-500 hover:bg-background-100/60 cursor-pointer"
                        >
                          <span className="w-3 h-px bg-primary-500/40" />
                          {child.label}
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>
              ) : (
                <Link
                  key={link.href}
                  to={link.href}
                  onClick={() => handleNavClick(link.href, link.isHash)}
                  className="relative text-sm text-foreground-300 tracking-widest uppercase transition-colors duration-200 group cursor-pointer"
                >
                  {link.label}
                  <span className="absolute -bottom-1 left-0 h-px w-0 bg-primary-500 transition-all duration-300 group-hover:w-full" />
                </Link>
              )
            )}
          </nav>

          <div className="hidden lg:flex items-center gap-4">
            <a
              href="tel:+13156638921"
              className="flex items-center gap-2 text-sm text-foreground-300 transition-colors duration-200 hover:text-primary-500"
            >
              <i className="ri-phone-line" />
              (315) 663-8921
            </a>
            <Link
              to="/estimate"
              className="btn-gold"
            >
              Free Estimate
            </Link>
          </div>

          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="lg:hidden p-2 text-foreground-200 transition-colors duration-200 hover:text-primary-500"
            aria-label="Toggle menu"
          >
            {mobileOpen ? (
              <i className="ri-close-line text-2xl" />
            ) : (
              <i className="ri-menu-3-line text-2xl" />
            )}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="fixed inset-0 z-40 lg:hidden">
          <div
            className="absolute inset-0 bg-black/60"
            onClick={() => setMobileOpen(false)}
          />
          <div className="absolute top-20 left-0 right-0 bg-background-50/95 backdrop-blur-md border-b border-background-300/30 p-8 flex flex-col gap-6 max-h-[calc(100vh-5rem)] overflow-y-auto">
            {navLinks.map((link) => (
              <div key={link.href} className="flex flex-col gap-4">
                <Link
                  to={link.href}
                  onClick={() => handleNavClick(link.href, link.isHash)}
                  className="text-left text-foreground-200 transition-colors duration-200 hover:text-primary-500 cursor-pointer"
                >
                  {link.label}
                </Link>
                {link.children && (
                  <div className="flex flex-col gap-3 pl-4 border-l border-primary-500/20">
                    {link.children.map((child) => (
                      <Link
                        key={child.href}
                        to={child.href}
                        onClick={() => handleNavClick(child.href, child.isHash)}
                        className="flex items-center gap-2 text-sm text-foreground-400 transition-colors duration-200 hover:text-primary-500 cursor-pointer"
                      >
                        <span className="w-3 h-px bg-primary-500/40" />
                        {child.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
            <Link
              to="/estimate"
              className="btn-gold mt-4 text-center"
              onClick={() => setMobileOpen(false)}
            >
              Free Estimate
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}