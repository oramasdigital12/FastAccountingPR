/**
 * HEADER SECTION - Navbar Superior
 * Barra de navegación con logo, links y CTA
 */

import { useState, useEffect } from 'react';

interface HeaderSectionProps {
  config: any;
  theme: any;
  business: any;
  onCTAClick: (action: string) => void;
}

export default function HeaderSection({ config, theme, business, onCTAClick }: HeaderSectionProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (href: string) => {
    if (href.startsWith('#')) {
      const element = document.querySelector(href);
      element?.scrollIntoView({ behavior: 'smooth' });
      setIsMobileMenuOpen(false);
    }
  };

  const handleCTAClick = () => {
    const { action, href } = config.cta;
    
    // Modal
    if (action === 'openModal' || action?.startsWith('openModal:')) {
      onCTAClick('header CTA');
    }
    // Llamar por teléfono
    else if (action === 'call' || href?.startsWith('tel:')) {
      window.location.href = href || `tel:${business.phone}`;
    }
    // WhatsApp
    else if (href?.startsWith('https://wa.me') || href?.startsWith('wa.me')) {
      window.location.href = href.startsWith('https://') ? href : `https://${href}`;
    }
    // Enlaces externos
    else if (href) {
      window.location.href = href;
    }
    // Default: abrir modal
    else {
      onCTAClick('header CTA');
    }
  };

  // Soportar múltiples formatos de redes sociales
  const getSocialLinks = () => {
    // Formato nuevo: header.social.links (array)
    if (config.social?.enabled && config.social?.links) {
      return config.social.links;
    }
    // Formato antiguo: business.social (objeto directo)
    if (business.social) {
      const links = [];
      if (business.social.instagram) links.push({ platform: 'instagram', url: business.social.instagram });
      if (business.social.facebook) links.push({ platform: 'facebook', url: business.social.facebook });
      if (business.social.whatsapp) links.push({ platform: 'whatsapp', url: business.social.whatsapp });
      return links;
    }
    return [];
  };

  const socialLinks = getSocialLinks();
  const hasSocialLinks = socialLinks.length > 0;

  // Función helper para renderizar iconos de redes sociales
  const renderSocialIcon = (social: any, index: number) => {
    const socialColors: { [key: string]: string } = {
      instagram: 'linear-gradient(135deg, #f09433 0%,#e6683c 25%,#dc2743 50%,#cc2366 75%,#bc1888 100%)',
      facebook: '#1877f2',
      linkedin: '#0077b5',
      twitter: '#1da1f2',
      whatsapp: '#25d366',
      youtube: '#ff0000'
    };

    const socialPaths: { [key: string]: string } = {
      instagram: 'M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z',
      facebook: 'M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z',
      linkedin: 'M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z'
    };

    return (
      <a
        key={index}
        href={social.url}
        target="_blank"
        rel="noopener noreferrer"
        style={{
          width: '36px',
          height: '36px',
          borderRadius: '50%',
          background: socialColors[social.platform] || theme.colors.primary,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          transition: 'transform 0.2s',
          textDecoration: 'none'
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.transform = 'scale(1.1)';
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.transform = 'scale(1)';
        }}
      >
        <svg width="18" height="18" viewBox="0 0 24 24" fill="white">
          <path d={socialPaths[social.platform] || socialPaths.facebook} />
        </svg>
      </a>
    );
  };

  return (
    <header
      style={{
        position: config.sticky ? 'sticky' : 'relative',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 1000,
        background: isScrolled || !config.transparent
          ? theme.colors.background
          : config.transparent
          ? 'transparent'
          : theme.colors.background,
        backdropFilter: isScrolled ? 'blur(10px)' : 'none',
        boxShadow: isScrolled ? '0 2px 10px rgba(0, 0, 0, 0.1)' : 'none',
        transition: 'all 0.3s ease',
        fontFamily: theme.fonts.body
      }}
    >
      <div
        style={{
          maxWidth: '1400px',
          margin: '0 auto',
          padding: '1rem 2rem',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '2rem'
        }}
      >
        {/* Logo */}
        <a
          href="#hero"
          onClick={(e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.75rem',
            textDecoration: 'none',
            flexShrink: 0
          }}
        >
          {config.logo?.type === 'image' ? (
            <img
              src={config.logo.src}
              alt={config.logo.alt}
              style={{
                height: '50px',
                width: 'auto',
                objectFit: 'contain'
              }}
            />
          ) : (
            <span
              style={{
                fontSize: '1.5rem',
                fontWeight: '800',
                color: theme.colors.primary,
                fontFamily: theme.fonts.heading
              }}
            >
              {business.name}
            </span>
          )}
        </a>

        {/* Navigation Desktop */}
        {config.navigation.enabled && (
          <nav
            style={{
              display: 'none',
              alignItems: 'center',
              gap: '2rem',
              flex: 1,
              justifyContent: 'center'
            }}
            className="desktop-nav"
          >
            {config.navigation.links.map((link: any, index: number) => (
              <a
                key={index}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(link.href);
                }}
                style={{
                  color: theme.colors.text,
                  textDecoration: 'none',
                  fontWeight: '600',
                  fontSize: '0.95rem',
                  transition: 'color 0.2s',
                  cursor: 'pointer'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.color = theme.colors.primary;
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.color = theme.colors.text;
                }}
              >
                {link.text || link.label}
              </a>
            ))}
          </nav>
        )}

        {/* Social Media Icons Desktop */}
        {hasSocialLinks && (
          <div
            style={{
              display: 'none',
              alignItems: 'center',
              gap: '0.75rem'
            }}
            className="desktop-social"
          >
            {socialLinks.map(renderSocialIcon)}
          </div>
        )}

        {/* Location Button Desktop */}
        {business.location?.mapsUrl && (
          <a
            href={business.location.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            title={business.location.text || "Ver ubicación"}
            style={{
              width: '36px',
              height: '36px',
              borderRadius: '50%',
              background: `linear-gradient(135deg, ${theme.colors.primary} 0%, ${theme.colors.secondary} 100%)`,
              display: 'none',
              alignItems: 'center',
              justifyContent: 'center',
              transition: 'transform 0.2s, box-shadow 0.2s',
              textDecoration: 'none',
              boxShadow: `0 2px 8px ${theme.colors.primary}30`
            }}
            className="desktop-social"
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'scale(1.1)';
              e.currentTarget.style.boxShadow = `0 4px 12px ${theme.colors.primary}40`;
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'scale(1)';
              e.currentTarget.style.boxShadow = `0 2px 8px ${theme.colors.primary}30`;
            }}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="white">
              <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/>
            </svg>
          </a>
        )}

        {/* CTA Button Desktop */}
        {config.cta.enabled && (
          <button
            onClick={() => onCTAClick('header CTA')}
            style={{
              display: 'none',
              background: `linear-gradient(135deg, ${theme.colors.primary} 0%, ${theme.colors.secondary} 100%)`,
              color: '#fff',
              border: 'none',
              borderRadius: '12px',
              padding: '0.75rem 1.5rem',
              fontWeight: '700',
              fontSize: '0.95rem',
              cursor: 'pointer',
              transition: 'transform 0.2s, box-shadow 0.2s',
              whiteSpace: 'nowrap',
              boxShadow: `0 4px 12px ${theme.colors.primary}30`
            }}
            className="desktop-cta"
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'translateY(-2px)';
              e.currentTarget.style.boxShadow = `0 6px 20px ${theme.colors.primary}40`;
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.boxShadow = `0 4px 12px ${theme.colors.primary}30`;
            }}
          >
            {config.cta.text}
          </button>
        )}

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '4px',
            background: 'none',
            border: 'none',
            cursor: 'pointer',
            padding: '0.5rem'
          }}
          className="mobile-menu-button"
          aria-label="Toggle menu"
        >
          <span style={{ 
            width: '24px', 
            height: '2px', 
            background: theme.colors.text,
            transition: 'transform 0.3s',
            transform: isMobileMenuOpen ? 'rotate(45deg) translateY(6px)' : 'none'
          }} />
          <span style={{ 
            width: '24px', 
            height: '2px', 
            background: theme.colors.text,
            transition: 'opacity 0.3s',
            opacity: isMobileMenuOpen ? 0 : 1
          }} />
          <span style={{ 
            width: '24px', 
            height: '2px', 
            background: theme.colors.text,
            transition: 'transform 0.3s',
            transform: isMobileMenuOpen ? 'rotate(-45deg) translateY(-6px)' : 'none'
          }} />
        </button>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div
          style={{
            background: theme.colors.background,
            borderTop: `1px solid ${theme.colors.primary}20`,
            padding: '1.5rem 2rem',
            boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1)'
          }}
        >
          {config.navigation.enabled && config.navigation.links.map((link: any, index: number) => (
            <a
              key={index}
              href={link.href}
              onClick={(e) => {
                e.preventDefault();
                handleNavClick(link.href);
              }}
              style={{
                display: 'block',
                padding: '0.75rem 0',
                color: theme.colors.text,
                textDecoration: 'none',
                fontWeight: '600',
                fontSize: '1rem',
                borderBottom: index < config.navigation.links.length - 1 ? `1px solid ${theme.colors.primary}10` : 'none'
              }}
            >
              {link.text || link.label}
            </a>
          ))}

          {/* Social Media Mobile */}
          {hasSocialLinks && (
            <div style={{
              display: 'flex',
              gap: '1rem',
              justifyContent: 'center',
              padding: '1rem 0',
              borderTop: '1px solid rgba(0,0,0,0.1)',
              marginTop: '1rem'
            }}>
              {socialLinks.map((social: any, index: number) => (
                <a
                  key={index}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    width: '40px',
                    height: '40px',
                    borderRadius: '50%',
                    background: 
                      social.platform === 'instagram' ? 'linear-gradient(135deg, #f09433 0%,#e6683c 25%,#dc2743 50%,#cc2366 75%,#bc1888 100%)' :
                      social.platform === 'facebook' ? '#1877f2' :
                      social.platform === 'linkedin' ? '#0077b5' :
                      theme.colors.primary,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center'
                  }}
                >
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="white">
                    <path d={
                      social.platform === 'instagram' ? 'M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z' :
                      social.platform === 'facebook' ? 'M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z' :
                      'M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z'
                    } />
                  </svg>
                </a>
              ))}
            </div>
          )}

          {business.location?.mapsUrl && (
            <a
              href={business.location.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              title={business.location.text || "Ver ubicación"}
              style={{
                width: '40px',
                height: '40px',
                borderRadius: '50%',
                background: `linear-gradient(135deg, ${theme.colors.primary} 0%, ${theme.colors.secondary} 100%)`,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                boxShadow: `0 2px 8px ${theme.colors.primary}30`,
                margin: '1rem auto 0'
              }}
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="white">
                <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/>
              </svg>
            </a>
          )}

          {config.cta.enabled && (
            <button
              onClick={() => {
                handleCTAClick();
                setIsMobileMenuOpen(false);
              }}
              style={{
                background: `linear-gradient(135deg, ${theme.colors.primary} 0%, ${theme.colors.secondary} 100%)`,
                color: '#fff',
                border: 'none',
                borderRadius: '12px',
                padding: '1rem',
                fontWeight: '700',
                fontSize: '1rem',
                cursor: 'pointer',
                marginTop: '0.5rem',
                width: '100%'
              }}
            >
              {config.cta.text}
            </button>
          )}
        </div>
      )}

      {/* Estilos responsivos */}
      <style>{`
        @media (min-width: 768px) {
          .desktop-nav,
          .desktop-social,
          .desktop-cta {
            display: flex !important;
          }
          .mobile-menu-button {
            display: none !important;
          }
        }
      `}</style>
    </header>
  );
}
