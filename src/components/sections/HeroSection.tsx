/**
 * HERO SECTION - Sección Principal (SIMPLIFICADA)
 * Primera impresión de la landing page
 */

interface HeroSectionProps {
  config: any;
  theme: any;
  onCTAClick: (action: string) => void;
}

export default function HeroSection({ config, theme, onCTAClick }: HeroSectionProps) {
  if (!config) return null;

  const handleCTAClick = (action: string) => {
    if (!action) return;
    
    // Scroll interno
    if (action.startsWith('#') || action.startsWith('scroll:')) {
      const target = action.replace('scroll:', '');
      document.querySelector(target)?.scrollIntoView({ behavior: 'smooth' });
    } 
    // Modal
    else if (action === 'openModal' || action.startsWith('openModal:')) {
      onCTAClick(action);
    }
    // Enlaces externos (tel:, mailto:, https:, http:)
    else if (action.startsWith('tel:') || action.startsWith('mailto:') || 
             action.startsWith('http:') || action.startsWith('https:') ||
             action.startsWith('wa.me')) {
      window.location.href = action.startsWith('wa.me') ? `https://${action}` : action;
    }
    // Llamar por teléfono (action="call")
    else if (action === 'call') {
      // Buscar el href en el CTA
      const cta = config.cta?.find((c: any) => c.action === 'call') || 
                  (config.cta?.primary?.action === 'call' ? config.cta.primary : null) ||
                  (config.cta?.secondary?.action === 'call' ? config.cta.secondary : null);
      if (cta?.href) {
        window.location.href = cta.href;
      }
    }
  };

  // Obtener CTAs de forma segura - soportar AMBOS formatos
  let cta1, cta2;
  
  if (Array.isArray(config.cta)) {
    // Formato array (contabilidad)
    cta1 = config.cta[0];
    cta2 = config.cta[1];
  } else if (config.cta?.primary || config.cta?.secondary) {
    // Formato objeto (gym, restaurante, abogado)
    cta1 = config.cta.primary;
    cta2 = config.cta.secondary;
  }

  // Obtener título de forma segura (soporta string o objeto)
  const titleText = typeof config.title === 'string' 
    ? config.title 
    : (config.title?.main || 'Título Principal');
  const titleHighlight = typeof config.title === 'object' ? config.title?.highlight : null;

  // Procesar imagen de fondo si existe
  const hasBackgroundImage = config.background?.type === 'image' && config.background?.image?.src;
  const backgroundGradient = config.background?.gradient || 
    `linear-gradient(135deg, ${theme.colors.primary}dd 0%, ${theme.colors.secondary}dd 100%)`;

  return (
    <section
      style={{
        position: 'relative',
        overflow: 'hidden',
        minHeight: '85vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center'
      }}
    >
      {/* Background Image */}
      {hasBackgroundImage && (
        <div style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          backgroundImage: `url(${config.background.image.src})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          zIndex: 0
        }} />
      )}
      
      {/* Overlay Gradient - MÁS OSCURO para mejor legibilidad */}
      <div style={{
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        background: hasBackgroundImage 
          ? `linear-gradient(135deg, ${theme.colors.primary}f0 0%, ${theme.colors.secondary}e8 100%)`
          : backgroundGradient,
        zIndex: 1
      }} />

      {/* Contenido */}
      <div style={{
        maxWidth: '900px',
        margin: '0 auto',
        position: 'relative',
        zIndex: 2,
        padding: '4rem 1.5rem',
        textAlign: 'center',
        color: '#fff'
      }}>
        {/* Título */}
        <h1 style={{
          fontSize: 'clamp(2rem, 5vw, 3.5rem)',
          fontWeight: '800',
          marginBottom: '1.5rem',
          lineHeight: '1.2',
          fontFamily: theme.fonts?.heading || 'inherit'
        }}>
          {titleText}
          {titleHighlight && (
            <>
              {' '}
              <span style={{
                color: theme.colors?.accent || '#00897b'
              }}>
                {titleHighlight}
              </span>
            </>
          )}
        </h1>

        {/* Subtítulo */}
        {config.subtitle && (
          <p style={{
            fontSize: 'clamp(1rem, 2.5vw, 1.25rem)',
            opacity: 0.95,
            maxWidth: '700px',
            margin: '0 auto 2.5rem',
            lineHeight: '1.6',
            fontFamily: theme.fonts?.body || 'inherit'
          }}>
            {config.subtitle}
          </p>
        )}

        {/* CTAs */}
        <div style={{
          display: 'flex',
          gap: '1rem',
          justifyContent: 'center',
          flexWrap: 'wrap',
          marginBottom: '2rem'
        }}>
          {/* CTA 1 */}
          {cta1 && (
            <a
              href={cta1.href || '#'}
              onClick={(e) => {
                if (cta1.action) {
                  e.preventDefault();
                  handleCTAClick(cta1.action);
                } else if (cta1.href?.startsWith('#')) {
                  e.preventDefault();
                  handleCTAClick(cta1.href);
                }
              }}
              style={{
                background: theme.colors.accent || '#FF6B35',
                color: '#fff',
                border: 'none',
                borderRadius: '50px',
                padding: '1.1rem 2.5rem',
                fontWeight: '700',
                fontSize: '1.1rem',
                cursor: 'pointer',
                boxShadow: '0 8px 30px rgba(0, 0, 0, 0.25)',
                transition: 'all 0.3s ease',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.75rem',
                textDecoration: 'none',
                fontFamily: theme.fonts?.body || 'inherit'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-3px) scale(1.02)';
                e.currentTarget.style.boxShadow = '0 12px 40px rgba(0, 0, 0, 0.35)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0) scale(1)';
                e.currentTarget.style.boxShadow = '0 8px 30px rgba(0, 0, 0, 0.25)';
              }}
            >
              {cta1.icon && <span style={{ fontSize: '1.3rem' }}>{cta1.icon}</span>}
              <span>{cta1.text}</span>
            </a>
          )}

          {/* CTA 2 */}
          {cta2 && (
            <a
              href={cta2.href || '#'}
              onClick={(e) => {
                if (cta2.action) {
                  e.preventDefault();
                  handleCTAClick(cta2.action);
                } else if (cta2.href?.startsWith('#')) {
                  e.preventDefault();
                  handleCTAClick(cta2.href);
                }
              }}
              style={{
                background: 'rgba(255, 255, 255, 0.15)',
                color: '#fff',
                border: '2px solid rgba(255, 255, 255, 0.8)',
                borderRadius: '50px',
                padding: '1.1rem 2.5rem',
                fontWeight: '700',
                fontSize: '1.1rem',
                cursor: 'pointer',
                backdropFilter: 'blur(15px)',
                transition: 'all 0.3s ease',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.75rem',
                textDecoration: 'none',
                fontFamily: theme.fonts?.body || 'inherit'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = 'rgba(255, 255, 255, 0.95)';
                e.currentTarget.style.color = theme.colors.primary;
                e.currentTarget.style.transform = 'translateY(-3px) scale(1.02)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = 'rgba(255, 255, 255, 0.15)';
                e.currentTarget.style.color = '#fff';
                e.currentTarget.style.transform = 'translateY(0) scale(1)';
              }}
            >
              {cta2.icon && <span style={{ fontSize: '1.3rem' }}>{cta2.icon}</span>}
              <span>{cta2.text}</span>
            </a>
          )}
        </div>

        {/* Features (checkmarks) */}
        {config.features && config.features.length > 0 && (
          <div style={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: '1rem',
            justifyContent: 'center',
            maxWidth: '600px',
            margin: '0 auto',
            fontSize: '0.95rem'
          }}>
            {config.features.map((feature: any, index: number) => (
              <div key={index} style={{
                background: 'rgba(255, 255, 255, 0.15)',
                padding: '0.5rem 1rem',
                borderRadius: '20px',
                backdropFilter: 'blur(10px)'
              }}>
                {typeof feature === 'string' 
                  ? feature 
                  : (
                    <>
                      {feature.icon && <span style={{ marginRight: '0.5rem' }}>{feature.icon}</span>}
                      {feature.text}
                    </>
                  )
                }
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
