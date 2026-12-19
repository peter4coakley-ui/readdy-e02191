import { useEffect } from "react";
import { Link } from "react-router-dom";
import Navbar from "@/components/feature/Navbar";
import ContactSection from "@/components/feature/ContactSection";
import Footer from "@/components/feature/Footer";
import JsonLd from "@/components/base/JsonLd";

const estimatePageSchema = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  "name": "Request a Free Estimate — Grass Crown Landscaping LLC",
  "description": "Request a free, no-obligation landscaping estimate from Grass Crown Landscaping LLC in Cicero, NY. Fill out our detailed form and get a personalized quote within 24 hours.",
  "url": "https://grasscrownlandscaping.com/estimate",
  "isPartOf": {
    "@type": "WebSite",
    "name": "Grass Crown Landscaping LLC",
    "url": "https://grasscrownlandscaping.com",
    "description": "Premium landscaping services in Cicero, NY. Mowing, trimming, mulch, cleanups and more.",
    "inLanguage": "en-US"
  },
  "about": {
    "@type": "LandscapeService",
    "name": "Grass Crown Landscaping LLC",
    "url": "https://grasscrownlandscaping.com"
  },
  "inLanguage": "en-US"
};

export default function Estimate() {
  useEffect(() => {
    document.title = "Free Landscaping Estimate | Grass Crown Landscaping LLC — Cicero, NY";
  }, []);

  return (
    <div className="min-h-screen bg-background-50">
      <JsonLd data={estimatePageSchema} />
      <Navbar />
      <main>
        <div className="container pt-28 md:pt-32">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-sm text-foreground-400 hover:text-primary-500 transition-colors duration-200"
          >
            <i className="ri-arrow-left-line" />
            Back to Homepage
          </Link>
        </div>
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}