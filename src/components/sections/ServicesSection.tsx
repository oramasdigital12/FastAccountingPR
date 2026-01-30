/**
 * SERVICES SECTION - Sección de Servicios/Productos
 * Muestra los servicios o productos principales
 */

interface ServicesSectionProps {
  config: any;
  theme: any;
  onCTAClick: (action: string) => void;
}

export default function ServicesSection({ config, theme, onCTAClick }: ServicesSectionProps) {
  if (!config || !config.items) return null;
  
  const handleCTAClick = (action: string) => {
    if (!action) return;
    if (action.startsWith('openModal')) {
      const context = action.split(':')[1] || '';
      onCTAClick(`${context} service`);
    }
  };

  return (
    <section
      id={config.id || 'servicios'}
      style={{
        padding: 'clamp(3rem, 8vw, 5rem) clamp(1rem, 3vw, 2rem)',
        background: theme.colors.background
      }}
    >
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: 'clamp(2.5rem, 6vw, 4rem)' }}>
          {config.badge?.enabled && (
            <span
              style={{
                display: 'inline-block',
                background: `linear-gradient(135deg, ${theme.colors.primary} 0%, ${theme.colors.secondary} 100%)`,
                color: '#fff',
                borderRadius: '30px',
                padding: '0.5rem 1.25rem',
                marginBottom: '1rem',
                fontSize: 'clamp(0.8rem, 2vw, 0.9rem)',
                fontWeight: '600'
              }}
            >
              {config.badge.text}
            </span>
          )}

          <h2
            style={{
              fontSize: 'clamp(1.75rem, 5vw, 2.5rem)',
              fontWeight: '800',
              color: theme.colors.text,
              marginBottom: '1rem',
              padding: '0 0.5rem',
              fontFamily: theme.fonts.heading
            }}
          >
            {config.title}{' '}
            {config.subtitle && (
              <span
                style={{
                  background: `linear-gradient(135deg, ${theme.colors.primary} 0%, ${theme.colors.accent || theme.colors.secondary} 100%)`,
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text'
                }}
              >
                {config.subtitle}
              </span>
            )}
          </h2>

          {config.description && (
            <p
              style={{
                fontSize: 'clamp(1rem, 2.5vw, 1.1rem)',
                color: theme.colors.textSecondary,
                maxWidth: '600px',
                margin: '0 auto',
                padding: '0 1rem',
                lineHeight: '1.6'
              }}
            >
              {config.description}
            </p>
          )}
        </div>

        {/* Services Grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: `repeat(auto-fit, minmax(280px, 1fr))`,
            gap: 'clamp(1.5rem, 3vw, 2rem)'
          }}
        >
          {config.items.map((service: any, index: number) => (
            <div
              key={service.id || index}
              style={{
                background: '#fff',
                borderRadius: '20px',
                padding: '2rem',
                boxShadow: '0 4px 20px rgba(0, 0, 0, 0.08)',
                transition: 'transform 0.3s, box-shadow 0.3s',
                cursor: service.cta ? 'pointer' : 'default',
                border: `1px solid ${theme.colors.primary}15`,
                position: 'relative'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-8px)';
                e.currentTarget.style.boxShadow = `0 12px 32px ${theme.colors.primary}25`;
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.08)';
              }}
              onClick={() => service.cta?.action && handleCTAClick(service.cta.action)}
            >
              {/* Badge */}
              {service.badge && (
                <div
                  style={{
                    position: 'absolute',
                    top: '1rem',
                    right: '1rem',
                    background: theme.colors.accent || theme.colors.secondary,
                    color: '#fff',
                    padding: '0.25rem 0.75rem',
                    borderRadius: '20px',
                    fontSize: '0.75rem',
                    fontWeight: '600'
                  }}
                >
                  {service.badge}
                </div>
              )}

              {/* Icono */}
              <div
                style={{
                  width: '70px',
                  height: '70px',
                  borderRadius: '20px',
                  background: `linear-gradient(135deg, ${theme.colors.primary} 0%, ${theme.colors.secondary} 100%)`,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginBottom: '1.5rem',
                  boxShadow: `0 4px 16px ${theme.colors.primary}30`,
                  fontSize: '2rem'
                }}
              >
                {service.icon}
              </div>

              {/* Título */}
              <h3
                style={{
                  fontSize: '1.5rem',
                  fontWeight: '700',
                  color: theme.colors.text,
                  marginBottom: '1rem',
                  fontFamily: theme.fonts.heading
                }}
              >
                {service.title}
              </h3>

              {/* Descripción */}
              <p
                style={{
                  color: theme.colors.textSecondary,
                  lineHeight: '1.6',
                  marginBottom: '1.5rem'
                }}
              >
                {service.description}
              </p>

              {/* Features */}
              {service.features && service.features.length > 0 && (
                <ul style={{ listStyle: 'none', padding: 0, margin: '0 0 1.5rem 0' }}>
                  {service.features.map((feature: string, index: number) => (
                    <li
                      key={index}
                      style={{
                        marginBottom: '0.75rem',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.5rem',
                        color: theme.colors.primary
                      }}
                    >
                      ✓ <span style={{ color: theme.colors.textSecondary }}>{feature}</span>
                    </li>
                  ))}
                </ul>
              )}

              {/* CTA Button - Solo si existe */}
              {service.cta && service.cta.text && (
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    if (service.cta?.action) {
                      handleCTAClick(service.cta.action);
                    }
                  }}
                  style={{
                    width: '100%',
                    background: `linear-gradient(135deg, ${theme.colors.primary} 0%, ${theme.colors.secondary} 100%)`,
                    color: '#fff',
                    border: 'none',
                    borderRadius: '12px',
                    padding: '1rem 1.5rem',
                    fontWeight: '700',
                    fontSize: '1rem',
                    cursor: 'pointer',
                    transition: 'all 0.3s ease',
                    boxShadow: `0 4px 12px ${theme.colors.primary}30`,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '0.5rem'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = 'translateY(-2px)';
                    e.currentTarget.style.boxShadow = `0 6px 20px ${theme.colors.primary}40`;
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = 'translateY(0)';
                    e.currentTarget.style.boxShadow = `0 4px 12px ${theme.colors.primary}30`;
                  }}
                >
                  <span>{service.cta.text}</span>
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M5 12H19M19 12L12 5M19 12L12 19"
                      stroke="white"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </button>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
