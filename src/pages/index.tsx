// src/pages/index.tsx
import React from 'react';
import Head from 'next/head';
import Navigation from '../components/Navigation';
import Hero from '../components/Hero';
import Services from '../components/Services';
import WhyChooseUs from '../components/WhyChooseUs';
import ObjectTypes from '../components/ObjectTypes';
import Contact from '../components/Contact';
import Footer from '../components/Footer';
import CookieBanner from '../components/CookieBanner';

const HomePage = () => {
  // Structured Data for Local Business
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": "https://www.reinigungsprofi-berlin.de/#organization",
    "name": "ReinigungsProfi Berlin",
    "alternateName": "ReinigungsProfi Berlin - Gebäude Reinigung",
    "description": "Professionelle Gebäude Reinigung in Berlin. Spezialisiert auf Büroreinigung, Hausreinigung und Fensterreinigung. Moderne Reinigungsdienstleistungen für Unternehmen und Hausverwaltungen.",
    "url": "https://www.reinigungsprofi-berlin.de",
    "telephone": "+4930123456789",
    "email": "info@reinigungsprofi-berlin.de",
    "address": {
      "@type": "PostalAddress",
      "addressLocality": "Berlin",
      "addressRegion": "Berlin",
      "addressCountry": "DE",
      "postalCode": "10115"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": "52.5200",
      "longitude": "13.4050"
    },
    "areaServed": [
      {
        "@type": "City",
        "name": "Berlin",
        "sameAs": "https://de.wikipedia.org/wiki/Berlin"
      }
    ],
    "serviceArea": {
      "@type": "GeoCircle",
      "geoMidpoint": {
        "@type": "GeoCoordinates",
        "latitude": "52.5200",
        "longitude": "13.4050"
      },
      "geoRadius": "50000"
    },
    "hasOfferCatalog": {
      "@type": "OfferCatalog",
      "name": "Reinigungsdienstleistungen",
      "itemListElement": [
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Gebäude Reinigung Berlin",
            "description": "Professionelle Gebäudereinigung für Wohn- und Geschäftsgebäude in Berlin"
          }
        },
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Büroreinigung Berlin",
            "description": "Regelmäßige Büroreinigung für Unternehmen aller Größen in Berlin"
          }
        },
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Hausreinigung Berlin",
            "description": "Treppenhausreinigung und Gebäudepflege für Hausverwaltungen in Berlin"
          }
        }
      ]
    },
    "openingHours": "Mo-Sa 07:00-20:00",
    "priceRange": "€€",
    "image": "https://www.reinigungsprofi-berlin.de/assets/1.jpg",
    "logo": "https://www.reinigungsprofi-berlin.de/logo.png",
    "sameAs": [
      "https://www.google.com/maps/place/ReinigungsProfi+Berlin"
    ],
    "aggregateRating": {
      "@type": "AggregateRating",
      "ratingValue": "5.0",
      "reviewCount": "8"
    }
  };

  const breadcrumbData = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      {
        "@type": "ListItem",
        "position": 1,
        "name": "Startseite",
        "item": "https://www.reinigungsprofi-berlin.de/"
      },
      {
        "@type": "ListItem",
        "position": 2,
        "name": "Gebäude Reinigung Berlin",
        "item": "https://www.reinigungsprofi-berlin.de/"
      }
    ]
  };

  return (
    <>
      <Head>
        {/* Primary Meta Tags */}
        <title>Gebäude Reinigung Berlin | ReinigungsProfi Berlin - Professionelle Reinigungsdienstleistungen</title>
        <meta name="title" content="Gebäude Reinigung Berlin | ReinigungsProfi Berlin - Professionelle Reinigungsdienstleistungen" />
        <meta name="description" content="Professionelle Gebäude Reinigung in Berlin ✓ Büroreinigung ✓ Hausreinigung ✓ Fensterreinigung. Moderne Reinigungsdienstleistungen für Unternehmen & Hausverwaltungen. Kostenlos anfragen!" />
        <meta name="keywords" content="gebäude reinigung berlin, büroreinigung berlin, hausreinigung berlin, reinigungsservice berlin, reinigungsfirma berlin, gewerbliche reinigung berlin, fensterreinigung berlin, treppenhausreinigung berlin" />
        <meta name="robots" content="index, follow" />
        <meta name="language" content="German" />
        <meta name="revisit-after" content="7 days" />
        <meta name="author" content="ReinigungsProfi Berlin" />

        {/* Open Graph / Facebook */}
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://www.reinigungsprofi-berlin.de/" />
        <meta property="og:title" content="Gebäude Reinigung Berlin | ReinigungsProfi Berlin" />
        <meta property="og:description" content="Professionelle Gebäude Reinigung in Berlin. Spezialisiert auf Büroreinigung, Hausreinigung und Fensterreinigung. Kostenlose Beratung!" />
        <meta property="og:image" content="https://www.reinigungsprofi-berlin.de/assets/og-image.jpg" />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta property="og:locale" content="de_DE" />
        <meta property="og:site_name" content="ReinigungsProfi Berlin" />

        {/* Twitter */}
        <meta property="twitter:card" content="summary_large_image" />
        <meta property="twitter:url" content="https://www.reinigungsprofi-berlin.de/" />
        <meta property="twitter:title" content="Gebäude Reinigung Berlin | ReinigungsProfi Berlin" />
        <meta property="twitter:description" content="Professionelle Gebäude Reinigung in Berlin. Büroreinigung, Hausreinigung, Fensterreinigung. Kostenlose Beratung!" />
        <meta property="twitter:image" content="https://www.reinigungsprofi-berlin.de/assets/og-image.jpg" />

        {/* Local SEO */}
        <meta name="geo.region" content="DE-BE" />
        <meta name="geo.placename" content="Berlin" />
        <meta name="geo.position" content="52.5200;13.4050" />
        <meta name="ICBM" content="52.5200, 13.4050" />

        {/* Technical Meta Tags */}
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta httpEquiv="Content-Type" content="text/html; charset=utf-8" />
        <meta name="format-detection" content="telephone=yes" />
        <link rel="canonical" href="https://www.reinigungsprofi-berlin.de/" />

        {/* Favicon */}
        <link rel="icon" href="/favicon.ico" />
        <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />
        <link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png" />
        <link rel="icon" type="image/png" sizes="16x16" href="/favicon-16x16.png" />

        {/* Preload critical resources */}
        <link rel="preload" href="/assets/1.jpg" as="image" />
        <link rel="dns-prefetch" href="//fonts.googleapis.com" />

        {/* Structured Data */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbData) }}
        />

        {/* Additional Local Business Schema */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "WebPage",
              "name": "Gebäude Reinigung Berlin - ReinigungsProfi Berlin",
              "description": "Professionelle Gebäude Reinigung in Berlin. Spezialisiert auf Büroreinigung, Hausreinigung und Fensterreinigung für Unternehmen und Hausverwaltungen.",
              "url": "https://www.reinigungsprofi-berlin.de/",
              "mainEntity": {
                "@type": "LocalBusiness",
                "name": "ReinigungsProfi Berlin",
                "address": {
                  "@type": "PostalAddress",
                  "addressLocality": "Berlin",
                  "addressCountry": "DE"
                },
                "telephone": "+4930123456789"
              },
              "breadcrumb": {
                "@type": "BreadcrumbList",
                "itemListElement": [
                  {
                    "@type": "ListItem",
                    "position": 1,
                    "name": "Gebäude Reinigung Berlin",
                    "item": "https://www.reinigungsprofi-berlin.de/"
                  }
                ]
              }
            })
          }}
        />
      </Head>

      <div className="min-h-screen bg-section-primary text-primary">
        <CookieBanner />
        
        {/* Semantic HTML Structure */}
        <header role="banner">
          <Navigation />
        </header>

        <main role="main">
          {/* H1 is in Hero component */}
          <Hero />
          
          <section aria-labelledby="services-heading">
            <Services />
          </section>
          
          <section aria-labelledby="about-heading">
            <WhyChooseUs />
          </section>
          
          <section aria-labelledby="objecttypes-heading">
            <ObjectTypes />
          </section>
          
          <section aria-labelledby="contact-heading">
            <Contact />
          </section>
        </main>

        <footer role="contentinfo">
          <Footer />
        </footer>
      </div>
    </>
  );
};

export default HomePage;