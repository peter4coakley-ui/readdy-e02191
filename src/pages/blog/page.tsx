import { useEffect } from "react";
import { Link } from "react-router-dom";
import Navbar from "@/components/feature/Navbar";
import Footer from "@/components/feature/Footer";
import JsonLd from "@/components/base/JsonLd";
import { blogPosts } from "./data";

const blogIndexSchema = {
  "@context": "https://schema.org",
  "@type": "Blog",
  "name": "Grass Crown Landscaping Blog",
  "description": "Landscaping tips, pricing guides, and lawn care advice from Grass Crown Landscaping LLC in Cicero, NY.",
  "url": "https://grasscrownlandscaping.com/blog",
  "isPartOf": {
    "@type": "WebSite",
    "name": "Grass Crown Landscaping LLC",
    "url": "https://grasscrownlandscaping.com",
    "inLanguage": "en-US"
  },
  "inLanguage": "en-US"
};

export default function Blog() {
  useEffect(() => {
    document.title = "Lawn Care & Landscaping Tips | Grass Crown Landscaping LLC — Cicero, NY";
  }, []);

  return (
    <div className="min-h-screen bg-background-50">
      <JsonLd data={blogIndexSchema} />
      <Navbar />
      <main>
        {/* Header */}
        <section className="pt-28 md:pt-36 pb-12 md:pb-16 relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-b from-primary-500/[0.06] via-background-50 to-background-50" />
          <div className="absolute top-0 left-0 right-0 h-px bg-primary-500/20" />
          <div className="container relative z-10 text-center">
            <div className="label-cinzel mb-4">Insights & Advice</div>
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6 font-display">
              The <span className="text-gold-gradient">Grass Crown</span> Blog
            </h1>
            <div className="ornament-divider max-w-xs mx-auto mb-6">
              <span>◆</span>
            </div>
            <p className="max-w-xl mx-auto text-sm md:text-base text-foreground-400 leading-relaxed">
              Lawn care guidance, pricing breakdowns, and expert tips to help
              your property earn its crown.
            </p>
          </div>
        </section>

        {/* Post grid */}
        <section className="pb-20 md:pb-28">
          <div className="container">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
              {blogPosts.map((post) => (
                <article
                  key={post.slug}
                  className="group flex flex-col bg-background-100/50 border border-background-300/30 overflow-hidden transition-all duration-300 hover:border-primary-500/40"
                >
                  <Link
                    to={`/blog/${post.slug}`}
                    className="relative block overflow-hidden cursor-pointer"
                  >
                    <img
                      src={post.thumbnail}
                      alt={post.thumbnailAlt}
                      title={`${post.title} — Grass Crown Landscaping`}
                      className="w-full h-48 md:h-56 object-cover object-top transition-transform duration-700 group-hover:scale-105"
                    />
                  </Link>
                  <div className="p-6 flex flex-col flex-1">
                    <div className="flex items-center gap-3 mb-3">
                      <span className="text-[11px] font-cinzel tracking-wider uppercase text-primary-500 bg-primary-500/10 border border-primary-500/20 px-2 py-1">
                        {post.category}
                      </span>
                    </div>
                    <h2 className="text-lg md:text-xl font-semibold font-display text-foreground-100 mb-3 leading-snug">
                      <Link
                        to={`/blog/${post.slug}`}
                        className="hover:text-primary-500 transition-colors duration-200 cursor-pointer"
                      >
                        {post.title}
                      </Link>
                    </h2>
                    <p className="text-sm text-foreground-400 leading-relaxed mb-5 flex-1">
                      {post.excerpt}
                    </p>
                    <div className="flex items-center justify-between border-t border-background-300/30 pt-4">
                      <div className="flex items-center gap-3 text-xs text-foreground-500">
                        <span>{post.dateDisplay}</span>
                        <span className="text-foreground-500/40">•</span>
                        <span>{post.readTime}</span>
                      </div>
                      <Link
                        to={`/blog/${post.slug}`}
                        className="inline-flex items-center gap-1.5 text-xs font-cinzel tracking-wider uppercase text-primary-500 hover:text-primary-400 transition-colors duration-200 cursor-pointer"
                      >
                        Read
                        <i className="ri-arrow-right-line" />
                      </Link>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}