
import { useEffect } from 'react';
import Header from '../../components/feature/Header';
import FloatingBubbles from '../../components/feature/FloatingBubbles';
import HeroSection from './components/HeroSection';
import AboutSection from './components/AboutSection';
import ServicesSection from './components/ServicesSection';
import PortfolioSection from './components/PortfolioSection';
import ContactSection from './components/ContactSection';
import TrustBadges from '../../components/feature/TrustBadges';
import Footer from '../../components/feature/Footer';
import SchemaJsonLd from '../../components/feature/SchemaJsonLd';

export default function Home() {
  // Person/Professional Schema
  const personSchema = {
    "@context": "https://schema.org",
    "@type": "Person",
    "name": "Cyrus Wilburn",
    "jobTitle": "Web Developer",
    "description": "Professional web developer specializing in high-converting websites that drive real business results.",
    "url": import.meta.env.VITE_SITE_URL || "https://cyruswilburn.dev",
    "email": "c.wilburn@cyruswilburn.dev",
    "telephone": "+1-270-801-9780",
    "address": {
      "@type": "PostalAddress",
      "addressLocality": "Houston",
      "addressRegion": "Texas",
      "addressCountry": "US"
    },
    "sameAs": [
      import.meta.env.VITE_SITE_URL || "https://cyruswilburn.dev"
    ],
    "knowsAbout": [
      "Web Development",
      "Frontend Development",
      "React",
      "TypeScript",
      "E-commerce Development",
      "SEO Optimization",
      "Conversion Optimization"
    ],
    "alumniOf": {
      "@type": "Organization",
      "name": "Certified Web Developer"
    },
    "hasCredential": {
      "@type": "EducationalOccupationalCredential",
      "name": "Professional Web Development Certification"
    }
  };

  // Professional Service Schema
  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "name": "Cyrus Wilburn Web Development",
    "description": "Professional web development services specializing in high-converting websites, e-commerce solutions, and conversion optimization.",
    "foundingDate": "2020",
    "provider": {
      "@type": "Person",
      "name": "Cyrus Wilburn"
    },
    "areaServed": {
      "@type": "Country",
      "name": "United States"
    },
    "serviceType": "Web Development",
    "url": import.meta.env.VITE_SITE_URL || "https://cyruswilburn.dev",
    "aggregateRating": {
      "@type": "AggregateRating",
      "ratingValue": "5.0",
      "reviewCount": "100",
      "bestRating": "5",
      "worstRating": "1"
    },
    "priceRange": "$150-$1500+",
    "paymentAccepted": "Credit Card, PayPal, Bank Transfer",
    "currenciesAccepted": "USD"
  };

  // Website Schema
  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "name": "Cyrus Wilburn - Web Developer",
    "description": "Professional web developer specializing in high-converting websites that drive real business results.",
    "url": import.meta.env.VITE_SITE_URL || "https://cyruswilburn.dev",
    "author": {
      "@type": "Person",
      "name": "Cyrus Wilburn"
    },
    "inLanguage": "en-US",
    "copyrightYear": "2024",
    "dateModified": new Date().toISOString().split('T')[0]
  };

  // Organization Schema for business credibility
  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "name": "Cyrus Wilburn Web Development",
    "url": import.meta.env.VITE_SITE_URL || "https://cyruswilburn.dev",
    "logo": `${import.meta.env.VITE_SITE_URL || "https://cyruswilburn.dev"}/logo.png`,
    "foundingDate": "2020",
    "founder": {
      "@type": "Person",
      "name": "Cyrus Wilburn"
    },
    "address": {
      "@type": "PostalAddress",
      "addressLocality": "Houston",
      "addressRegion": "Texas",
      "addressCountry": "US"
    },
    "contactPoint": {
      "@type": "ContactPoint",
      "telephone": "+1-270-801-9780",
      "contactType": "customer service",
      "email": "c.wilburn@cyruswilburn.dev",
      "availableLanguage": "English"
    }
  };

  useEffect(() => {
    // Set page title and meta description
    document.title = "Cyrus Wilburn - Web Developer | Building Websites That Drive Results";
    
    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute('content', 'Cyrus Wilburn is a professional web developer specializing in high-converting websites that drive real business results. Custom web development, e-commerce solutions, and conversion optimization.');
    }
  }, []);

  return (
    <>
      <SchemaJsonLd data={personSchema} />
      <SchemaJsonLd data={serviceSchema} />
      <SchemaJsonLd data={websiteSchema} />
      <SchemaJsonLd data={organizationSchema} />
      
      <div className="min-h-screen bg-white relative">
        <FloatingBubbles />
        <Header />
        <main className="relative z-10 pt-16">
          <HeroSection />
          <AboutSection />
          <ServicesSection />
          <PortfolioSection />
          <ContactSection />
          <TrustBadges />
        </main>
        <Footer />
      </div>
    </>
  );
}
