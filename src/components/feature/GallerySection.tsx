import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import BeforeAfterSlider from "./BeforeAfterSlider";

const beforeAfterPairs = [
  {
    beforeSrc:
      "https://storage.readdy-site.link/project_files/152b5778-0771-4840-a5b7-f59c07b1d273/addbc811-d51d-45e9-aeb0-dfb653f99a16_compressed_IMG_4396_resized.webp",
    afterSrc:
      "https://storage.readdy-site.link/project_files/152b5778-0771-4840-a5b7-f59c07b1d273/8838587b-60d4-43e0-83a9-267084f2655c_compressed_IMG_0920_resized.webp",
    title: "Garden Bed Refresh",
    description: "Worn gray mulch replaced with rich dark mulch and clean stone borders",
  },
  {
    beforeSrc:
      "https://storage.readdy-site.link/project_files/152b5778-0771-4840-a5b7-f59c07b1d273/6cd63d45-87d3-4d1f-95f6-48115175b17e_compressed_IMG_4365_resized.webp",
    afterSrc:
      "https://storage.readdy-site.link/project_files/152b5778-0771-4840-a5b7-f59c07b1d273/6a168890-7885-439c-846c-d99e73fcec2c_compressed_IMG_4373_resized.webp",
    title: "Tree Mulch Ring Installation",
    description: "Bare grass around the trunk replaced with a precision-cut dark mulch ring",
  },
  {
    beforeSrc:
      "https://storage.readdy-site.link/project_files/152b5778-0771-4840-a5b7-f59c07b1d273/1ed3df1c-7f53-44e6-9795-486849aaa36c_compressed_IMG_4364_resized.webp",
    afterSrc:
      "https://storage.readdy-site.link/project_files/152b5778-0771-4840-a5b7-f59c07b1d273/db335cd8-bf83-403c-bb6e-5a444fce3994_compressed_IMG_4374_resized.webp",
    title: "Front Walkway & Mulch Beds",
    description: "Overgrown weeds cleared and fresh dark mulch installed with clean edging",
  },
  {
    beforeSrc:
      "https://storage.readdy-site.link/project_files/152b5778-0771-4840-a5b7-f59c07b1d273/dbb176bb-4643-44de-ae46-2f93053578d6_compressed_IMG_4400_resized.webp",
    afterSrc:
      "https://storage.readdy-site.link/project_files/152b5778-0771-4840-a5b7-f59c07b1d273/493b0bd0-c527-438a-bb74-723b957bbd43_compressed_IMG_0919_resized.webp",
    title: "Porch Garden Bed Makeover",
    description: "Tired old mulch bed refreshed with rich dark mulch and neatly arranged plants",
  },
];

const galleryItems = [
  {
    src: "https://predeploy-709685ff-grasscrown-n5cgjrdr-z2vwupp5yuqp4lm7.manus.space/manus-storage/work4_6a00a4c2.png",
    alt: "Mulch Bed Installation",
    title: "Mulch Bed Installation",
    description:
      "Fresh dark mulch with precision-edged borders alongside a residential porch",
    span: "lg:col-span-2",
  },
  {
    src: "https://predeploy-709685ff-grasscrown-n5cgjrdr-z2vwupp5yuqp4lm7.manus.space/manus-storage/work2_35c527d3.png",
    alt: "Lawn Mowing — Stripe Pattern",
    title: "Lawn Mowing — Stripe Pattern",
    span: "",
  },
  {
    src: "https://predeploy-709685ff-grasscrown-n5cgjrdr-z2vwupp5yuqp4lm7.manus.space/manus-storage/work3_aeaa5a93.png",
    alt: "Backyard Maintenance",
    title: "Backyard Maintenance",
    span: "",
  },
  {
    src: "https://predeploy-709685ff-grasscrown-n5cgjrdr-z2vwupp5yuqp4lm7.manus.space/manus-storage/work1_7f301b8d.png",
    alt: "Tree & Shrub Care",
    title: "Tree & Shrub Care",
    description:
      "Mulch ring installation around ornamental tree with clean lawn edging",
    span: "lg:col-span-3",
  },
];

export default function GallerySection() {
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
      id="gallery"
      ref={sectionRef}
      className="py-16 md:py-28 relative overflow-hidden"
    >
      <div className="absolute top-0 left-0 right-0 h-px bg-primary-500/20" />

      <div className="container relative z-10">
        {/* Section Header */}
        <div className="text-center mb-12 md:mb-20 reveal">
          <div className="label-cinzel mb-4">Portfolio</div>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6 font-display">
            Our <span className="text-gold-gradient">Finest Work</span>
          </h2>
          <div className="ornament-divider max-w-xs mx-auto mb-6">
            <span>◆</span>
          </div>
          <p className="max-w-xl mx-auto text-sm md:text-base text-foreground-400 leading-relaxed">
            Every property we touch receives the same level of care and
            precision. These are real results from real Cicero-area homes.
          </p>
        </div>

        {/* Before & After Section */}
        <div className="mb-16 md:mb-24 reveal">
          <div className="text-center mb-10 md:mb-14">
            <div className="label-cinzel mb-3">Real Results</div>
            <h3 className="text-2xl md:text-3xl lg:text-4xl font-bold font-display mb-4">
              Before & After <span className="text-gold-gradient">Transformations</span>
            </h3>
            <p className="max-w-lg mx-auto text-sm md:text-base text-foreground-400 leading-relaxed">
              Drag the slider to see the dramatic difference our team makes on every project.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
            {beforeAfterPairs.map((pair, idx) => (
              <div
                key={idx}
                className="reveal"
                style={{ animationDelay: `${idx * 150}ms` }}
              >
                <BeforeAfterSlider
                  beforeSrc={pair.beforeSrc}
                  afterSrc={pair.afterSrc}
                  beforeAlt={`Before - ${pair.title}`}
                  afterAlt={`After - ${pair.title}`}
                  title={pair.title}
                  description={pair.description}
                />
              </div>
            ))}
          </div>
        </div>

        {/* Additional Showcase */}
        <div className="mb-12 md:mb-16 reveal">
          <div className="text-center mb-8 md:mb-10">
            <div className="label-cinzel mb-3">More Projects</div>
            <h3 className="text-xl md:text-2xl lg:text-3xl font-bold font-display">
              Additional <span className="text-gold-gradient">Showcases</span>
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 md:gap-4">
            {/* Standalone showcase image */}
            <div className="reveal photo-frame lg:col-span-2 relative overflow-hidden group cursor-pointer h-48 md:h-64 lg:h-80">
              <img
                src={galleryItems[0].src}
                alt={galleryItems[0].alt}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent transition-opacity duration-300 opacity-0 group-hover:opacity-100 flex flex-col justify-end p-4 md:p-6">
                <div className="label-cinzel mb-1 text-foreground-100">
                  {galleryItems[0].title}
                </div>
                <p className="text-sm text-foreground-300">
                  {galleryItems[0].description}
                </p>
              </div>
              <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="w-8 h-8 flex items-center justify-center bg-primary-500/80 text-background-50 rounded-sm">
                  <i className="ri-arrow-right-up-line" />
                </div>
              </div>
            </div>

            {/* Two stacked images */}
            <div className="flex flex-col gap-3 md:gap-4">
              <div className="reveal photo-frame relative overflow-hidden group cursor-pointer flex-1 h-48 md:h-40">
                <img
                  src={galleryItems[1].src}
                  alt={galleryItems[1].alt}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent transition-opacity duration-300 opacity-0 group-hover:opacity-100 flex flex-col justify-end p-4">
                  <div className="label-cinzel mb-1 text-foreground-100 text-xs">
                    {galleryItems[1].title}
                  </div>
                </div>
                <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="w-7 h-7 flex items-center justify-center bg-primary-500/80 text-background-50 rounded-sm">
                    <i className="ri-arrow-right-up-line text-sm" />
                  </div>
                </div>
              </div>
              <div className="reveal photo-frame relative overflow-hidden group cursor-pointer flex-1 h-48 md:h-40">
                <img
                  src={galleryItems[2].src}
                  alt={galleryItems[2].alt}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent transition-opacity duration-300 opacity-0 group-hover:opacity-100 flex flex-col justify-end p-4">
                  <div className="label-cinzel mb-1 text-foreground-100 text-xs">
                    {galleryItems[2].title}
                  </div>
                </div>
                <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="w-7 h-7 flex items-center justify-center bg-primary-500/80 text-background-50 rounded-sm">
                    <i className="ri-arrow-right-up-line text-sm" />
                  </div>
                </div>
              </div>
            </div>

            {/* Wide bottom image */}
            <div className="reveal photo-frame lg:col-span-3 relative overflow-hidden group cursor-pointer h-48 md:h-56 lg:h-64">
              <img
                src={galleryItems[3].src}
                alt={galleryItems[3].alt}
                className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent transition-opacity duration-300 opacity-0 group-hover:opacity-100 flex flex-col justify-end p-4 md:p-8">
                <div className="label-cinzel mb-2 text-foreground-100">
                  {galleryItems[3].title}
                </div>
                <p className="text-sm text-foreground-300">
                  {galleryItems[3].description}
                </p>
              </div>
              <div className="absolute top-6 right-6 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="w-9 h-9 flex items-center justify-center bg-primary-500/80 text-background-50 rounded-sm">
                  <i className="ri-arrow-right-up-line" />
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="text-center mt-12 md:mt-16 reveal">
          <p className="mb-4 md:mb-6 text-sm italic text-foreground-400">
            &quot;Your property deserves nothing less than a crown.&quot;
          </p>
          <Link
            to="/estimate"
            className="btn-gold-outline"
          >
            Get Your Free Estimate
          </Link>
        </div>
      </div>
    </section>
  );
}