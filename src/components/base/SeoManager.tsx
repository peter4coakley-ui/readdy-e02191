import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { SITE_URL, resolveSeo } from "@/lib/seo";

function setMetaByName(name: string, content: string) {
  let element = document.head.querySelector<HTMLMetaElement>(
    `meta[name="${name}"]`
  );

  if (!element) {
    element = document.createElement("meta");
    element.setAttribute("name", name);
    document.head.appendChild(element);
  }

  element.setAttribute("content", content);
}

function setMetaByProperty(property: string, content: string) {
  let element = document.head.querySelector<HTMLMetaElement>(
    `meta[property="${property}"]`
  );

  if (!element) {
    element = document.createElement("meta");
    element.setAttribute("property", property);
    document.head.appendChild(element);
  }

  element.setAttribute("content", content);
}

function setCanonical(href: string) {
  let element = document.head.querySelector<HTMLLinkElement>(
    'link[rel="canonical"]'
  );

  if (!element) {
    element = document.createElement("link");
    element.setAttribute("rel", "canonical");
    document.head.appendChild(element);
  }

  element.setAttribute("href", href);
}

export default function SeoManager() {
  const { pathname } = useLocation();

  useEffect(() => {
    const seo = resolveSeo(pathname);
    const canonicalUrl = `${SITE_URL}${seo.canonicalPath === "/" ? "/" : seo.canonicalPath}`;

    document.title = seo.title;

    setMetaByName("description", seo.description);
    setMetaByName("keywords", seo.keywords);
    setMetaByName(
      "robots",
      seo.indexable ? "index, follow" : "noindex, nofollow"
    );
    setCanonical(canonicalUrl);

    setMetaByProperty("og:title", seo.title);
    setMetaByProperty("og:description", seo.description);
    setMetaByProperty("og:type", seo.ogType);
    setMetaByProperty("og:url", canonicalUrl);
    setMetaByProperty("og:site_name", "Grass Crown Landscaping");
    setMetaByProperty("og:locale", "en_US");
    setMetaByProperty("og:image", seo.ogImage);
    setMetaByProperty("og:image:alt", seo.ogImageAlt);

    setMetaByName("twitter:card", "summary_large_image");
    setMetaByName("twitter:title", seo.title);
    setMetaByName("twitter:description", seo.description);
    setMetaByName("twitter:image", seo.ogImage);
    setMetaByName("twitter:image:alt", seo.ogImageAlt);
  }, [pathname]);

  return null;
}