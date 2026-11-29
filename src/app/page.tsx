import type { Metadata } from 'next';
import JsonLd from '@/components/JsonLd';
import ScrollReveal from '@/components/ScrollReveal';
import Hero from '@/components/sections/Hero';
import FeaturedProjects from '@/components/sections/FeaturedProjects';
import AvailabilityCTA from '@/components/sections/AvailabilityCTA';
import Experience from '@/components/sections/Experience';
import TechStack from '@/components/sections/TechStack';
import AboutPreview from '@/components/sections/AboutPreview';
import Contact from '@/components/sections/Contact';
import { pageAlternates, siteDescription, siteName, siteUrl, socialLinks } from '@/lib/site';

export const metadata: Metadata = {
  alternates: pageAlternates('/'),
};

const personJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: siteName,
  jobTitle: 'Full Stack Developer',
  description: siteDescription,
  url: siteUrl,
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Yangon',
    addressCountry: 'MM',
  },
  sameAs: socialLinks
    .filter((link) => !link.href.startsWith('mailto:'))
    .map((link) => link.href),
  knowsAbout: [
    'React',
    'Next.js',
    'NestJS',
    'PostgreSQL',
    'Laravel',
    'RAG',
    'MCP',
  ],
};

export default function HomePage() {
  return (
    <>
      <JsonLd data={personJsonLd} />
      <ScrollReveal>
        <Hero />
        <FeaturedProjects />
        <AvailabilityCTA />
        <Experience />
        <TechStack />
        <AboutPreview />
        <Contact />
      </ScrollReveal>
    </>
  );
}
