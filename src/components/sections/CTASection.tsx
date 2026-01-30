/**
 * CTA SECTION - Sección de Llamada a la Acción
 * Puede usarse como CTA intermedio o final
 */

interface CTASectionProps {
  config: any;
  theme: any;
  onCTAClick: (action: string) => void;
  variant?: 'intermediate' | 'final';
}

export default function CTASection({ config, theme, onCTAClick, variant = 'final' }: CTASectionProps) {
  const handleCTAClick = (action: string, href?: string) => {
    if (!action && !href) return;
    
    // Modal
    if (action === 'openModal' || action?.startsWith('openModal:')) {
      onCTAClick(action);
    }
    // Llamar por teléfono
    else if (action === 'call' || href?.startsWith('tel:')) {
      window.location.href = href || `tel:${config.phone || theme.business?.phone}`;
    }
    // WhatsApp
    else if (href?.startsWith('https://wa.me') || href?.startsWith('wa.me')) {
      window.location.href = href.startsWith('https://') ? href : `https://${href}`;
    }
    // Scroll a sección
    else if (href?.startsWith('#')) {
      document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
    }
    // Enlaces externos
    else if (href) {
      window.location.href = href;
    }
  };

  return (
    <section
      id={config.id}
      style={{
        padding: 'clamp(3rem, 8vw, 5rem) clamp(1rem, 3vw, 2rem)',
        background: config.background?.gradient || `linear-gradient(135deg, ${theme.colors.primary} 0%, ${theme.colors.secondary} 100%)`,
        color: '#fff',
        textAlign: 'center',
        position: 'relative',
        overflow: 'hidden'
      }}
    >
      {/* Elementos decorativos */}
      <div
        style={{
          position: 'absolute',
          top: '-50px',
          left: '-50px',
          width: '200px',
          height: '200px',
          borderRadius: '50%',
          background: 'rgba(255, 255, 255, 0.1)',
          filter: 'blur(60px)',
          pointerEvents: 'none'
        }}
      />
      <div
        style={{
          position: 'absolute',
          bottom: '-30px',
          right: '-30px',
          width: '250px',
          height: '250px',
          borderRadius: '50%',
          background: 'rgba(255, 255, 255, 0.08)',
          filter: 'blur(70px)',
          pointerEvents: 'none'
        }}
      />

      <div style={{ maxWidth: '800px', margin: '0 auto', position: 'relative', zIndex: 1 }}>
        {/* Badge opcional */}
        {config.badge && (
          <div
            style={{
              display: 'inline-block',
              background: 'rgba(255, 255, 255, 0.2)',
              borderRadius: '30px',
              padding: '0.5rem 1rem',
              marginBottom: '1rem',
              fontSize: '0.85rem',
              fontWeight: '600',
              backdropFilter: 'blur(10px)'
            }}
          >
            {config.badge}
          </div>
        )}

        {/* Título */}
        <h2
          style={{
            fontSize: 'clamp(1.75rem, 6vw, 2.8rem)',
            fontWeight: '800',
            marginBottom: 'clamp(1rem, 3vw, 1.5rem)',
            lineHeight: '1.2',
            padding: '0 0.5rem',
            fontFamily: theme.fonts.heading
          }}
        >
          {config.title}
        </h2>

        {/* Subtítulo */}
        {config.subtitle && (
          <h3
            style={{
              fontSize: 'clamp(1.2rem, 4vw, 1.8rem)',
              fontWeight: '600',
              marginBottom: '1rem',
              opacity: 0.9
            }}
          >
            {config.subtitle}
          </h3>
        )}

        {/* Descripción */}
        {config.description && (
          <p
            style={{
              fontSize: 'clamp(1rem, 3vw, 1.2rem)',
              marginBottom: 'clamp(2rem, 5vw, 2.5rem)',
              opacity: 0.95,
              padding: '0 1rem',
              lineHeight: '1.6'
            }}
          >
            {config.description}
          </p>
        )}

        {/* Features en lista (opcional) */}
        {config.features && config.features.length > 0 && (
          <div
            style={{
              display: 'flex',
              gap: '1.5rem',
              justifyContent: 'center',
              flexWrap: 'wrap',
              marginBottom: '2rem',
              fontSize: '0.95rem'
            }}
          >
            {config.features.map((feature: string, index: number) => (
              <div
                key={index}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.5rem'
                }}
              >
                <span style={{ fontSize: '1.2rem' }}>✓</span>
                <span>{feature}</span>
              </div>
            ))}
          </div>
        )}

        {/* CTAs */}
        <div
          style={{
            display: 'flex',
            gap: '1rem',
            justifyContent: 'center',
            flexWrap: 'wrap'
          }}
        >
          {/* Primary CTA */}
          {config.cta?.primary ? (
            <button
              onClick={() => handleCTAClick(config.cta.primary.action, config.cta.primary.href)}
              style={{
                background: '#fff',
                color: theme.colors.primary,
                border: 'none',
                borderRadius: '12px',
                padding: 'clamp(1.2rem, 3vw, 1.5rem) clamp(2rem, 5vw, 3rem)',
                fontWeight: '700',
                fontSize: 'clamp(1rem, 2.5vw, 1.2rem)',
                cursor: 'pointer',
                boxShadow: '0 8px 24px rgba(0, 0, 0, 0.15)',
                transition: 'transform 0.2s, box-shadow 0.2s',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.75rem',
                maxWidth: '100%',
                justifyContent: 'center'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-3px) scale(1.05)';
                e.currentTarget.style.boxShadow = '0 12px 32px rgba(0, 0, 0, 0.2)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0) scale(1)';
                e.currentTarget.style.boxShadow = '0 8px 24px rgba(0, 0, 0, 0.15)';
              }}
            >
              {config.cta.primary.icon && <span style={{ fontSize: '1.5rem' }}>{config.cta.primary.icon}</span>}
              <span>{config.cta.primary.text}</span>
            </button>
          ) : (
            // Simple CTA (para versión intermedia)
            <button
              onClick={() => handleCTAClick(config.cta.action)}
              style={{
                background: '#fff',
                color: theme.colors.primary,
                border: 'none',
                borderRadius: '12px',
                padding: 'clamp(1.2rem, 3vw, 1.5rem) clamp(2rem, 5vw, 3rem)',
                fontWeight: '700',
                fontSize: 'clamp(1rem, 2.5vw, 1.2rem)',
                cursor: 'pointer',
                boxShadow: '0 8px 24px rgba(0, 0, 0, 0.15)',
                transition: 'transform 0.2s, box-shadow 0.2s',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.75rem',
                maxWidth: '100%',
                justifyContent: 'center'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-3px) scale(1.05)';
                e.currentTarget.style.boxShadow = '0 12px 32px rgba(0, 0, 0, 0.2)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0) scale(1)';
                e.currentTarget.style.boxShadow = '0 8px 24px rgba(0, 0, 0, 0.15)';
              }}
            >
              {config.cta.icon && <span style={{ fontSize: '1.5rem' }}>{config.cta.icon}</span>}
              <span>{config.cta.text}</span>
            </button>
          )}

          {/* Secondary CTA (opcional) */}
          {config.cta?.secondary && (
            <button
              onClick={() => handleCTAClick(config.cta.secondary.action, config.cta.secondary.href)}
              style={{
                background: 'rgba(255, 255, 255, 0.2)',
                color: '#fff',
                border: '2px solid rgba(255, 255, 255, 0.5)',
                borderRadius: '12px',
                padding: 'clamp(1.2rem, 3vw, 1.5rem) clamp(2rem, 5vw, 3rem)',
                fontWeight: '700',
                fontSize: 'clamp(1rem, 2.5vw, 1.2rem)',
                cursor: 'pointer',
                backdropFilter: 'blur(10px)',
                transition: 'all 0.2s',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.75rem',
                maxWidth: '100%',
                justifyContent: 'center'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = 'rgba(255, 255, 255, 0.3)';
                e.currentTarget.style.borderColor = '#fff';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = 'rgba(255, 255, 255, 0.2)';
                e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.5)';
              }}
            >
              {config.cta.secondary.icon && <span style={{ fontSize: '1.5rem' }}>{config.cta.secondary.icon}</span>}
              <span>{config.cta.secondary.text}</span>
            </button>
          )}
        </div>

        {/* Trust Badges (opcional) */}
        {config.trustBadges && config.trustBadges.length > 0 && (
          <div
            style={{
              display: 'flex',
              gap: '2rem',
              justifyContent: 'center',
              flexWrap: 'wrap',
              marginTop: '3rem',
              paddingTop: '2rem',
              borderTop: '1px solid rgba(255, 255, 255, 0.2)'
            }}
          >
            {config.trustBadges.map((badge: any, index: number) => (
              <div
                key={index}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.5rem',
                  fontSize: '0.9rem'
                }}
              >
                <span style={{ fontSize: '1.5rem' }}>{badge.icon}</span>
                <span>{badge.text}</span>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
