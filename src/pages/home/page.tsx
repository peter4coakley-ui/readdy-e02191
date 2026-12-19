import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import Navbar from "@/components/feature/Navbar";
import HeroSection from "@/components/feature/HeroSection";
import ServicesSection from "@/components/feature/ServicesSection";
import GallerySection from "@/components/feature/GallerySection";
import CTABanner from "@/components/feature/CTABanner";
import WhyUsSection from "@/components/feature/WhyUsSection";
import AboutSection from "@/components/feature/AboutSection";
import FAQSection from "@/components/feature/FAQSection";
import Footer from "@/components/feature/Footer";
import JsonLd from "@/components/base/JsonLd";

const localBusinessSchema = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "@id": "https://grasscrownlandscaping.com/#business",
  "name": "Grass Crown Landscaping LLC",
  "description": "Premium landscaping services in Cicero, NY. Mowing, trimming, mulch, cleanups and more. Where Lawns Earn Their Crown.",
  "url": "https://grasscrownlandscaping.com",
  "telephone": "+13156638921",
  "logo": "https://storage.readdy-site.link/project_files/152b5778-0771-4840-a5b7-f59c07b1d273/9be7d9f8-ee58-4294-8cbd-5115a95fb9c2_compressed_logo_eb74d9f4-removebg-preview.webp",
  "image": "https://static.readdy.ai/image/633ccc535a6901131efc564705fde891/23b837af2483c747739e6b5db083b7fe.jpeg",
  "address": {
    "@type": "PostalAddress",
    "addressLocality": "Cicero",
    "addressRegion": "NY",
    "postalCode": "13039",
    "addressCountry": "US"
  },
  "geo": {
    "@type": "GeoCoordinates",
    "latitude": "43.1759",
    "longitude": "-76.1194"
  },
  "openingHoursSpecification": [
    {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
      "opens": "07:00",
      "closes": "19:00"
    }
  ],
  "priceRange": "$$",
  "aggregateRating": {
    "@type": "AggregateRating",
    "ratingValue": "4.8",
    "reviewCount": "12"
  },
  "areaServed": [
    { "@type": "City", "name": "Cicero" },
    { "@type": "City", "name": "North Syracuse" },
    { "@type": "City", "name": "Clay" },
    { "@type": "City", "name": "Liverpool" }
  ],
  "sameAs": [
    "https://www.facebook.com/profile.php?id=61590678157366"
  ],
  "hasOfferCatalog": {
    "@type": "OfferCatalog",
    "name": "Landscaping Services",
    "itemListElement": [
      { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Lawn Mowing" } },
      { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Trimming & Edging" } },
      { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Blowing & Cleanup" } },
      { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Mulch Installation" } },
      { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Seasonal Cleanups" } },
      { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Custom Services" } }
    ]
  }
};

export default function Home() {
  const location = useLocation();

  useEffect(() => {
    document.title = "Grass Crown Landscaping LLC — Where Lawns Earn Their Crown";
  }, []);

  useEffect(() => {
    if (location.hash) {
      const id = location.hash.replace("#", "");
      const element = document.getElementById(id);
      if (element) {
        setTimeout(() => {
          element.scrollIntoView({ behavior: "smooth" });
        }, 200);
      }
    }
  }, [location]);

  return (
    <div className="min-h-screen bg-background-50">
      <JsonLd data={localBusinessSchema} />
      <Navbar />
      <main>
        <HeroSection />
        <ServicesSection />
        <GallerySection />
        <CTABanner />
        <WhyUsSection />
        <AboutSection />
        <FAQSection />
      </main>
      <Footer />
    </div>
  );
}