/**
 * STATS SECTION - Sección de Estadísticas
 * Muestra números importantes del negocio
 */

interface StatsSectionProps {
  config: any;
  theme: any;
}

export default function StatsSection({ config, theme }: StatsSectionProps) {
  const getBackgroundColor = () => {
    switch (config.background) {
      case 'dark':
        return theme.colors.primary;
      case 'gradient':
        return `linear-gradient(180deg, ${theme.colors.surface} 0%, ${theme.colors.background} 100%)`;
      case 'transparent':
        return 'transparent';
      default:
        return 'linear-gradient(180deg, #f8f9fa 0%, #ffffff 100%)';
    }
  };

  return (
    <section
      style={{
        padding: 'clamp(2rem, 5vw, 3rem) clamp(1rem, 3vw, 2rem)',
        background: getBackgroundColor(),
        position: 'relative',
        overflow: 'hidden'
      }}
    >
      {/* Patrón decorativo */}
      <div style={{
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        opacity: 0.4,
        backgroundImage: `radial-gradient(circle, ${theme.colors.primary}15 1px, transparent 1px)`,
        backgroundSize: '30px 30px',
        pointerEvents: 'none'
      }} />

      <div style={{
        maxWidth: '1200px',
        margin: '0 auto',
        position: 'relative',
        zIndex: 1
      }}>
        {/* Título opcional */}
        {config.title && (
          <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
            <h2 style={{
              fontSize: 'clamp(1.75rem, 5vw, 2.5rem)',
              fontWeight: '800',
              color: theme.colors.text,
              fontFamily: theme.fonts.heading
            }}>
              {config.title}
            </h2>
            {config.subtitle && (
              <p style={{
                fontSize: 'clamp(1rem, 2.5vw, 1.1rem)',
                color: theme.colors.textSecondary,
                marginTop: '0.5rem'
              }}>
                {config.subtitle}
              </p>
            )}
          </div>
        )}

        {/* Stats Grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: `repeat(auto-fit, minmax(150px, 1fr))`,
            gap: 'clamp(1.5rem, 4vw, 2rem)',
            textAlign: 'center'
          }}
        >
          {config.items.map((stat: any, index: number) => (
            <div key={index}>
              {stat.icon && (
                <div style={{
                  fontSize: '2.5rem',
                  marginBottom: '0.5rem'
                }}>
                  {stat.icon}
                </div>
              )}
              <div
                style={{
                  fontSize: 'clamp(2.5rem, 6vw, 3rem)',
                  fontWeight: '800',
                  background: `linear-gradient(135deg, ${theme.colors.primary} 0%, ${theme.colors.accent || theme.colors.secondary} 100%)`,
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                  marginBottom: '0.5rem',
                  fontFamily: theme.fonts.heading
                }}
              >
                {stat.value}
              </div>
              <p
                style={{
                  color: theme.colors.textSecondary,
                  fontWeight: '600',
                  margin: 0,
                  fontSize: 'clamp(0.9rem, 2vw, 1rem)'
                }}
              >
                {stat.label}
              </p>
              {stat.description && (
                <p style={{
                  color: theme.colors.textSecondary,
                  fontSize: '0.85rem',
                  marginTop: '0.25rem'
                }}>
                  {stat.description}
                </p>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
