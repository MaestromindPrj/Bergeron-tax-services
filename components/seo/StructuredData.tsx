import React from "react";
import { SITE_CONFIG } from "@/lib/config";
import { SERVICES_DATA } from "@/data/services";

export const StructuredData: React.FC = () => {
  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "AccountingService",
    name: SITE_CONFIG.name,
    url: SITE_CONFIG.meta.url,
    logo: `${SITE_CONFIG.meta.url}/logo/bts-logo.png`,
    image: `${SITE_CONFIG.meta.url}/images/hero-consultation.jpg`,
    description: SITE_CONFIG.meta.description,
    email: SITE_CONFIG.email,
    areaServed: {
      "@type": "Country",
      name: "United States",
    },
    founder: {
      "@type": "Person",
      name: SITE_CONFIG.owner,
      jobTitle: SITE_CONFIG.ownerTitle,
      sameAs: SITE_CONFIG.linkedin,
    },
    sameAs: [SITE_CONFIG.linkedin],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Tax Preparation & Resolution Services",
      itemListElement: SERVICES_DATA.map((service) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: service.title,
          description: service.description,
        },
      })),
    },
  };

  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: SITE_CONFIG.name,
    url: SITE_CONFIG.meta.url,
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
      />
    </>
  );
};
