import { siteConfig } from "./site";

const baseUrl = siteConfig.url.replace(/\/+$/, "");

export const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  "@id": `${baseUrl}/#organization`,
  name: siteConfig.name,
  alternateName: `${siteConfig.name} ${siteConfig.brandLine}`,
  url: baseUrl,
  logo: `${baseUrl}/icon-512.png`,
  image: `${baseUrl}/og.png`,
  description:
    "Rivet Studio by ULX LINK is a full-stack digital studio. We design, build, and care for websites, web apps, e-commerce stores, mobile apps, and AI automations.",
  parentOrganization: {
    "@type": "Organization",
    name: siteConfig.parent,
  },
  email: siteConfig.email,
  foundingDate: siteConfig.founded,
  priceRange: siteConfig.priceRange,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Austin",
    addressRegion: "TX",
    addressCountry: "US",
  },
  areaServed: "Worldwide",
  knowsAbout: [
    "Web design",
    "Web development",
    "SaaS product engineering",
    "E-commerce development",
    "Mobile app development",
    "AI automation",
    "Accessibility",
    "Technical SEO",
  ],
  makesOffer: [
    { "@type": "Offer", itemOffered: { "@type": "Service", name: "Website design and development" } },
    { "@type": "Offer", itemOffered: { "@type": "Service", name: "Web application development" } },
    { "@type": "Offer", itemOffered: { "@type": "Service", name: "E-commerce development" } },
    { "@type": "Offer", itemOffered: { "@type": "Service", name: "Mobile app development" } },
    { "@type": "Offer", itemOffered: { "@type": "Service", name: "AI and workflow automation" } },
    { "@type": "Offer", itemOffered: { "@type": "Service", name: "Website and product care plans" } },
  ],
};
