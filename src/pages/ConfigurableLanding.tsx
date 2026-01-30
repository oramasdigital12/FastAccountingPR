/**
 * CONFIGURABLE LANDING PAGE
 * Landing page que se genera dinámicamente desde landingConfig.ts
 * 
 * Para cambiar el contenido, colores, secciones, etc:
 * - Edita: src/config/landingConfig.ts
 * 
 * NO necesitas tocar este archivo ni los componentes de secciones.
 */

import { useState, useEffect } from 'react';
import landingConfig from '../config/landingConfig';
import WhatsAppButton from '../components/WhatsAppButton';
import LeadModal from '../components/LeadModal';

// Importar todos los componentes de secciones
import {
  HeaderSection,
  HeroSection,
  StatsSection,
  WhyChooseUsSection,
  ServicesSection,
  TestimonialsSection,
  FAQSection,
  CTASection,
  GallerySection,
  FooterSection
} from '../components/sections';

// Mapeo de nombres de sección a componentes
const SECTION_COMPONENTS: { [key: string]: any } = {
  header: HeaderSection,
  hero: HeroSection,
  stats: StatsSection,
  whyChooseUs: WhyChooseUsSection,
  services: ServicesSection,
  testimonials: TestimonialsSection,
  faq: FAQSection,
  ctaIntermediate: CTASection,
  ctaFinal: CTASection,
  gallery: GallerySection,
  footer: FooterSection
};

export default function ConfigurableLanding() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalContext, setModalContext] = useState('');

  const { sections, theme, business, header } = landingConfig;

  // Actualizar título y favicon dinámicamente según el config
  useEffect(() => {
    // Actualizar título del sitio
    document.title = business.name || 'Tu Guía Digital';
    
    // Actualizar favicon
    const faviconLink = document.querySelector("link[rel*='icon']") as HTMLLinkElement;
    const logoUrl = header?.logo?.src || '/img/logo.jpg';
    
    if (faviconLink) {
      faviconLink.href = logoUrl;
    } else {
      // Si no existe, crear el link del favicon
      const newFavicon = document.createElement('link');
      newFavicon.rel = 'icon';
      newFavicon.type = 'image/x-icon';
      newFavicon.href = logoUrl;
      document.head.appendChild(newFavicon);
    }
  }, [business.name, header?.logo?.src]);

  // Manejar apertura del modal
  const handleOpenModal = (context: string = 'consulta') => {
    setModalContext(context);
    setIsModalOpen(true);
  };

  // Manejar cierre del modal
  const handleCloseModal = () => {
    setIsModalOpen(false);
    setModalContext('');
  };

  // Aplicar estilos globales del tema
  const globalStyles = `
    * {
      box-sizing: border-box;
      margin: 0;
      padding: 0;
    }
    
    html {
      scroll-behavior: smooth;
      overflow-x: hidden;
      width: 100%;
      max-width: 100vw;
    }
    
    body {
      font-family: ${theme.fonts.body};
      color: ${theme.colors.text};
      background: ${theme.colors.background};
      overflow-x: hidden;
      width: 100%;
      max-width: 100vw;
      margin: 0;
      padding: 0;
      -webkit-font-smoothing: antialiased;
      -moz-osx-font-smoothing: grayscale;
    }
    
    h1, h2, h3, h4, h5, h6 {
      font-family: ${theme.fonts.heading};
    }

    #root {
      width: 100%;
      max-width: 100vw;
      margin: 0;
      padding: 0;
      overflow-x: hidden;
    }
  `;

  return (
    <>
      {/* Estilos globales */}
      <style>{globalStyles}</style>

      {/* Contenedor principal */}
      <div
        style={{
          minHeight: '100vh',
          width: '100%',
          maxWidth: '100vw',
          margin: 0,
          padding: 0,
          background: theme.colors.background,
          paddingBottom: '80px', // Espacio para botón flotante de WhatsApp en mobile
          overflowX: 'hidden',
          position: 'relative'
        }}
      >
        {/* Background Decorativo Global (Opcional) */}
        <div
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            zIndex: 0,
            pointerEvents: 'none',
            overflow: 'hidden',
            opacity: 0.5
          }}
        >
          {/* Círculo decorativo superior derecha */}
          <div
            style={{
              position: 'absolute',
              top: '-10%',
              right: '-5%',
              width: '600px',
              height: '600px',
              borderRadius: '50%',
              background: `radial-gradient(circle, ${theme.colors.primary}15 0%, transparent 70%)`,
              filter: 'blur(40px)'
            }}
          />

          {/* Círculo decorativo medio izquierda */}
          <div
            style={{
              position: 'absolute',
              top: '30%',
              left: '-10%',
              width: '500px',
              height: '500px',
              borderRadius: '50%',
              background: `radial-gradient(circle, ${theme.colors.secondary}10 0%, transparent 70%)`,
              filter: 'blur(50px)'
            }}
          />

          {/* Grid pattern sutil */}
          <svg
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              width: '100%',
              height: '100%',
              opacity: 0.03
            }}
          >
            <defs>
              <pattern
                id="grid"
                width="40"
                height="40"
                patternUnits="userSpaceOnUse"
              >
                <path
                  d="M 40 0 L 0 0 0 40"
                  fill="none"
                  stroke={theme.colors.primary}
                  strokeWidth="0.5"
                />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#grid)" />
          </svg>
        </div>

        {/* Contenido - Renderizar secciones según configuración */}
        <div style={{ position: 'relative', zIndex: 1 }}>
          {sections.order.map((sectionKey: string) => {
            // Si la sección está deshabilitada, no renderizarla
            if (!sections.visibility[sectionKey]) {
              return null;
            }

            // Obtener el componente correspondiente
            const SectionComponent = SECTION_COMPONENTS[sectionKey];

            // Si no existe el componente, skip
            if (!SectionComponent) {
              console.warn(`⚠️ Sección "${sectionKey}" no tiene componente asociado`);
              return null;
            }

            // Obtener la configuración de esta sección
            const sectionConfig = (landingConfig as any)[sectionKey];

            // Props comunes para todos los componentes
            const commonProps = {
              config: sectionConfig,
              theme: theme,
              onCTAClick: handleOpenModal
            };

            // Props especiales según el componente
            let specialProps = {};

            // Header y Footer necesitan la info del negocio
            if (sectionKey === 'header' || sectionKey === 'footer') {
              specialProps = { business };
            }

            // CTA sections necesitan saber su variante
            if (sectionKey === 'ctaIntermediate') {
              specialProps = { variant: 'intermediate' };
            }
            if (sectionKey === 'ctaFinal') {
              specialProps = { variant: 'final' };
            }

            return (
              <div key={sectionKey} id={sectionKey}>
                <SectionComponent
                  {...commonProps}
                  {...specialProps}
                />
              </div>
            );
          })}
        </div>

        {/* Lead Modal Component */}
        <LeadModal
          isOpen={isModalOpen}
          onClose={handleCloseModal}
          context={modalContext}
          whatsappNumber={business.whatsapp}
        />

        {/* WhatsApp Button Component */}
        <WhatsAppButton
          phoneNumber={business.whatsapp}
          message={`Hola! Me gustaría obtener más información sobre ${business.tagline.toLowerCase()}.`}
          onClickOverride={() => handleOpenModal('WhatsApp button')}
        />
      </div>

      {/* Estilos adicionales para animaciones */}
      <style>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }

        @keyframes slideUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes float {
          0%, 100% {
            transform: translateY(0) rotate(0deg);
          }
          50% {
            transform: translateY(-20px) rotate(5deg);
          }
        }

        /* Smooth scrolling para navegación */
        html {
          scroll-padding-top: 80px; /* Altura del header sticky */
        }

        /* Responsive typography */
        @media (max-width: 768px) {
          h1, h2, h3 {
            word-break: break-word;
            hyphens: auto;
          }
        }
      `}</style>
    </>
  );
}
