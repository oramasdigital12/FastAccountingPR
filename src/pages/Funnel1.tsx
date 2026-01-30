import { useState, useEffect } from 'react'
import LeadModal from '../components/LeadModal'
import landingConfig from '../config/landingConfig'

function Funnel1() {
  // Leer configuración desde landingConfig
  const { business, theme, funnel, header } = landingConfig;
  
  const [currentFeedback, setCurrentFeedback] = useState(0);
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Obtener social links - puede estar en business.social o header.social
  const socialLinks = business.social || 
    (header?.social?.enabled && header?.social?.links 
      ? {
          instagram: header.social.links.find((l: any) => l.platform === 'instagram')?.url,
          facebook: header.social.links.find((l: any) => l.platform === 'facebook')?.url,
          twitter: header.social.links.find((l: any) => l.platform === 'twitter')?.url,
          linkedin: header.social.links.find((l: any) => l.platform === 'linkedin')?.url,
        }
      : {});

  // Usar las imágenes del funnel config o fallback
  const images = funnel?.images || [
    { src: '/img/banner1.jpg', alt: business.name },
    { src: '/img/banner3.jpg', alt: business.name }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentFeedback((prev) => (prev === images.length - 1 ? 0 : prev + 1));
    }, 3000);
    return () => clearInterval(timer);
  }, [images.length]);

  // Actualizar título y favicon dinámicamente según el config
  useEffect(() => {
    // Actualizar título del sitio
    document.title = `${business.name} - ${funnel?.title || 'Consulta Gratis'}`;
    
    // Actualizar favicon
    const faviconLink = document.querySelector("link[rel*='icon']") as HTMLLinkElement;
    const logoUrl = funnel?.logo || header?.logo?.src || '/img/logo.jpg';
    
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
  }, [business.name, funnel?.logo, funnel?.title, header?.logo?.src]);

  // Eliminar TODOS los min-height del body y root cuando el funnel esté activo
  useEffect(() => {
    const body = document.body;
    const html = document.documentElement;
    const root = document.getElementById('root');
    const funnelPage = document.querySelector('.funnel-page') as HTMLElement;
    const container = document.querySelector('.funnel-page .container') as HTMLElement;
    const card = document.querySelector('.funnel-page .card') as HTMLElement;
    
    // Guardar estilos originales
    const originalStyles = {
      bodyMinHeight: body.style.minHeight,
      htmlMinHeight: html.style.minHeight,
      rootMinHeight: root?.style.minHeight || '',
    };
    
    // Forzar altura automática y color de fondo OSCURO para el funnel
    const bgColor = '#1a1f2e'; // Color de fondo oscuro del funnel (siempre)
    
    body.style.minHeight = 'auto';
    body.style.height = 'auto';
    body.style.backgroundColor = bgColor;
    body.style.background = bgColor;
    
    html.style.minHeight = 'auto';
    html.style.height = 'auto';
    html.style.backgroundColor = bgColor;
    html.style.background = bgColor;
    
    if (root) {
      root.style.minHeight = 'auto';
      root.style.height = 'auto';
      root.style.backgroundColor = bgColor;
      root.style.background = bgColor;
    }
    if (funnelPage) {
      funnelPage.style.minHeight = 'auto';
      funnelPage.style.height = 'auto';
      funnelPage.style.backgroundColor = bgColor;
      funnelPage.style.background = bgColor;
    }
    if (container) {
      container.style.minHeight = 'auto';
      container.style.height = 'auto';
      container.style.backgroundColor = bgColor;
      container.style.background = bgColor;
    }
    if (card) {
      card.style.minHeight = 'auto';
      card.style.height = 'auto';
    }
    
    // Cleanup: restaurar estilos originales cuando se desmonte
    return () => {
      body.style.minHeight = originalStyles.bodyMinHeight;
      html.style.minHeight = originalStyles.htmlMinHeight;
      if (root) root.style.minHeight = originalStyles.rootMinHeight;
    };
  }, []);

  const openModal = () => setIsModalOpen(true);
  const closeModal = () => setIsModalOpen(false);

  return (
    <div className="funnel-page" style={{ 
      minHeight: 'auto', 
      height: 'auto',
      display: 'block',
      backgroundColor: '#1a1f2e',
      background: '#1a1f2e'
    }}>
      <div className="container" style={{ 
        minHeight: 'auto', 
        height: 'auto',
        paddingBottom: 0,
        marginBottom: 0,
        display: 'block',
        backgroundColor: '#1a1f2e',
        background: '#1a1f2e'
      }}>
        <div className="card" style={{ 
          paddingBottom: 0, 
          marginBottom: 0,
          display: 'block'
        }}>
          
          {/* Banner Carousel */}
          <div className="banner" style={{ margin: 0, padding: 0 }}>
            <div className="feedback-slideshow">
              {images.map((image: any, index: number) => (
                <div
                  key={index}
                  className={`feedback-slide ${currentFeedback === index ? 'active' : ''}`}
                  style={{ height: '100%' }}
                >
                  <img 
                    src={image.src} 
                    alt={image.alt}
                    style={{ 
                      width: '100%', 
                      height: '100%', 
                      objectFit: 'cover',
                      objectPosition: 'center'
                    }}
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Header con Logo */}
          <div className="card-header">
            <div className="header-main">
              <div className="avatar">
                <img 
                  src={funnel?.logo || header?.logo?.src || '/img/logo.jpg'} 
                  alt={business.name}
                  className="avatar-image"
                />
              </div>
            </div>

            <h1 className="title" style={{ 
              color: 'white',
              fontSize: '1.5rem',
              fontWeight: '600',
              margin: '0.5rem 0'
            }}>
              {business.name}
            </h1>
            
            <p className="subtitle" style={{ 
              color: theme.colors.accent || '#d4af37',
              fontSize: '1.1rem',
              fontWeight: '800',
              margin: '0.5rem 0',
              letterSpacing: '0.5px'
            }}>
              {funnel?.title || business.tagline}
            </p>
            
            <p className="description" style={{ 
              color: 'rgba(255, 255, 255, 0.85)',
              fontSize: '0.9rem',
              lineHeight: '1.5',
              margin: '0.75rem 0',
              padding: '0 1rem'
            }}>
              {funnel?.description || `Más de 15 años de experiencia brindando ${business.industry} profesional y representación en casos civiles, penales y familiares.`}
            </p>
          </div>

          {/* Iconos de redes sociales (estilo original) */}
          <div className="social-icons">
            {business.location?.text && (
              <a
                href={business.location.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="social-icon location"
                title="Ubicación"
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="white">
                  <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/>
                </svg>
              </a>
            )}

            <a
              href={business.location?.mapsUrl || '#'}
              target="_blank"
              rel="noopener noreferrer"
              className="social-icon web"
              title="Sitio Web"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="white">
                <path d="M11.99 2C6.47 2 2 6.48 2 12s4.47 10 9.99 10C17.52 22 22 17.52 22 12S17.52 2 11.99 2zm6.93 6h-2.95c-.32-1.25-.78-2.45-1.38-3.56 1.84.63 3.37 1.91 4.33 3.56zM12 4.04c.83 1.2 1.48 2.53 1.91 3.96h-3.82c.43-1.43 1.08-2.76 1.91-3.96zM4.26 14C4.1 13.36 4 12.69 4 12s.1-1.36.26-2h3.38c-.08.66-.14 1.32-.14 2 0 .68.06 1.34.14 2H4.26zm.82 2h2.95c.32 1.25.78 2.45 1.38 3.56-1.84-.63-3.37-1.9-4.33-3.56zm2.95-8H5.08c.96-1.66 2.49-2.93 4.33-3.56C8.81 5.55 8.35 6.75 8.03 8zM12 19.96c-.83-1.2-1.48-2.53-1.91-3.96h3.82c-.43 1.43-1.08 2.76-1.91 3.96zM14.34 14H9.66c-.09-.66-.16-1.32-.16-2 0-.68.07-1.35.16-2h4.68c.09.65.16 1.32.16 2 0 .68-.07 1.34-.16 2zm.25 5.56c.6-1.11 1.06-2.31 1.38-3.56h2.95c-.96 1.65-2.49 2.93-4.33 3.56zM16.36 14c.08-.66.14-1.32.14-2 0-.68-.06-1.34-.14-2h3.38c.16.64.26 1.31.26 2s-.1 1.36-.26 2h-3.38z"/>
              </svg>
            </a>

            {socialLinks?.instagram && (
              <a
                href={socialLinks.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="social-icon instagram"
                title="Instagram"
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="white">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                </svg>
              </a>
            )}

            {socialLinks?.facebook && (
              <a
                href={socialLinks.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="social-icon facebook"
                title="Facebook"
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="white">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                </svg>
              </a>
            )}
          </div>

          {/* Social Proof */}
          <div className="social-proof">
            <p>
              <span style={{ fontSize: '1.2rem' }}>⭐</span>
              {funnel?.socialProof || `Más de 500 clientes satisfechos nos respaldan`}
            </p>
          </div>

          {/* CTA Button */}
          <button 
            onClick={openModal} 
            className="cta-button"
            style={{ marginBottom: '1rem' }}
          >
            <span style={{ marginRight: '8px' }}>💬</span>
            {funnel?.ctaText || 'Hablar con nosotros'}
          </button>
        </div>
      </div>

      {/* Modal fuera del container */}
      <LeadModal
        isOpen={isModalOpen}
        onClose={closeModal}
        context={funnel?.modalContext || `servicios de ${business.industry}`}
        whatsappNumber={business.whatsapp}
      />
    </div>
  );
}

export default Funnel1
