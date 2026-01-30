/**
 * GALLERY SECTION - Sección de Galería/Proof
 * Muestra imágenes del negocio, oficina, productos, etc.
 */

interface GallerySectionProps {
  config: any;
  theme: any;
}

export default function GallerySection({ config, theme }: GallerySectionProps) {
  return (
    <section
      style={{
        padding: 'clamp(3rem, 8vw, 5rem) clamp(1rem, 3vw, 2rem)',
        background: theme.colors.background
      }}
    >
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: 'clamp(2rem, 5vw, 3rem)' }}>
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
                margin: '0 auto'
              }}
            >
              {config.description}
            </p>
          )}
        </div>

        {/* Gallery Grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: `repeat(auto-fit, minmax(280px, 1fr))`,
            gap: 'clamp(1rem, 3vw, 1.5rem)'
          }}
        >
          {config.items.map((item: any) => (
            <div
              key={item.id}
              style={{
                borderRadius: '20px',
                overflow: 'hidden',
                boxShadow: '0 4px 20px rgba(0, 0, 0, 0.1)',
                transition: 'transform 0.3s, box-shadow 0.3s',
                cursor: 'pointer',
                position: 'relative',
                aspectRatio: '16/10'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'scale(1.03)';
                e.currentTarget.style.boxShadow = '0 8px 32px rgba(0, 0, 0, 0.15)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'scale(1)';
                e.currentTarget.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.1)';
              }}
            >
              <img
                src={item.src}
                alt={item.alt}
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover'
                }}
              />

              {/* Caption overlay */}
              {item.caption && (
                <div
                  style={{
                    position: 'absolute',
                    bottom: 0,
                    left: 0,
                    right: 0,
                    background: 'linear-gradient(to top, rgba(0,0,0,0.8), transparent)',
                    color: '#fff',
                    padding: '1.5rem 1rem 1rem',
                    fontSize: '0.95rem',
                    fontWeight: '600'
                  }}
                >
                  {item.caption}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
