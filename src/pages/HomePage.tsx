import { useEffect } from 'react';
import { HeroSection } from '../components/home/HeroSection';
import {
  AboutBand,
  ClientStoriesBand,
  FaqBand,
  FeaturedPropertiesBand,
  HowWeHelpBand,
  PropertyTypesBand,
  SellWithUsBand,
} from '../components/home/HomeSections';

export function HomePage() {
  useEffect(() => {
    document.title = 'Northlane Realty — Curated Homes & Property Advisory';
  }, []);

  return (
    <>
      <HeroSection />
      <AboutBand />
      <FeaturedPropertiesBand />
      <PropertyTypesBand />
      <HowWeHelpBand />
      <ClientStoriesBand />
      <FaqBand />
      <SellWithUsBand />
    </>
  );
}
