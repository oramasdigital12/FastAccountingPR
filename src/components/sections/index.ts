/**
 * INDEX - Exportación de todos los componentes de secciones
 * Facilita la importación en otros archivos
 */

export { default as HeaderSection } from './HeaderSection';
export { default as HeroSection } from './HeroSection';
export { default as StatsSection } from './StatsSection';
export { default as WhyChooseUsSection } from './WhyChooseUsSection';
export { default as ServicesSection } from './ServicesSection';
export { default as TestimonialsSection } from './TestimonialsSection';
export { default as FAQSection } from './FAQSection';
export { default as CTASection } from './CTASection';
export { default as GallerySection } from './GallerySection';
export { default as FooterSection } from './FooterSection';

// Mapeo de nombres de secciones a componentes
export const SECTION_COMPONENTS = {
  header: 'HeaderSection',
  hero: 'HeroSection',
  stats: 'StatsSection',
  whyChooseUs: 'WhyChooseUsSection',
  services: 'ServicesSection',
  testimonials: 'TestimonialsSection',
  faq: 'FAQSection',
  ctaIntermediate: 'CTASection',
  ctaFinal: 'CTASection',
  gallery: 'GallerySection',
  footer: 'FooterSection'
} as const;
