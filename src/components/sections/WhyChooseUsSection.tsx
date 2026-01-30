/**
 * WHY CHOOSE US SECTION - Sección "Por Qué Elegirnos"
 * Muestra las ventajas y diferenciadores del negocio
 */

interface WhyChooseUsSectionProps {
  config: any;
  theme: any;
}

export default function WhyChooseUsSection({ config, theme }: WhyChooseUsSectionProps) {
  if (!config) return null;
  
  // Soportar tanto 'items' como 'reasons'
  const itemsList = config.items || config.reasons || [];
  
  return (
    <section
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
            {config.title}
          </h2>

          {config.subtitle && (
            <p
              style={{
                fontSize: 'clamp(1rem, 2.5vw, 1.1rem)',
                color: theme.colors.textSecondary,
                maxWidth: '700px',
                margin: '0 auto 1rem',
                padding: '0 1rem',
                lineHeight: '1.6'
              }}
            >
              {config.subtitle}
            </p>
          )}

          {config.description && (
            <p
              style={{
                fontSize: 'clamp(1rem, 2.5vw, 1.1rem)',
                color: theme.colors.textSecondary,
                maxWidth: '700px',
                margin: '0 auto',
                padding: '0 1rem',
                lineHeight: '1.6'
              }}
            >
              {config.description}
            </p>
          )}
        </div>

        {/* Grid de ventajas */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: 'clamp(1.5rem, 3vw, 2rem)'
          }}
        >
          {itemsList.map((item: any, index: number) => (
            <div
              key={index}
              style={{
                background: '#fff',
                borderRadius: '20px',
                padding: '2rem',
                boxShadow: '0 4px 20px rgba(0, 0, 0, 0.08)',
                transition: 'transform 0.3s, box-shadow 0.3s',
                cursor: 'pointer',
                border: `1px solid ${theme.colors.primary}15`
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-8px)';
                e.currentTarget.style.boxShadow = `0 12px 32px ${theme.colors.primary}25`;
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.08)';
              }}
            >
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
                {item.icon}
              </div>

              {/* Título */}
              <h3
                style={{
                  fontSize: '1.25rem',
                  fontWeight: '700',
                  color: theme.colors.text,
                  marginBottom: '0.75rem',
                  fontFamily: theme.fonts.heading
                }}
              >
                {item.title}
              </h3>

              {/* Descripción */}
              <p
                style={{
                  color: theme.colors.textSecondary,
                  lineHeight: '1.6',
                  margin: 0,
                  fontSize: '0.95rem'
                }}
              >
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
