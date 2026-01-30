/**
 * TESTIMONIALS SECTION - Sección de Testimonios
 * Muestra opiniones de clientes satisfechos
 */

interface TestimonialsSectionProps {
  config: any;
  theme: any;
}

export default function TestimonialsSection({ config, theme }: TestimonialsSectionProps) {
  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <span key={i} style={{ color: i < rating ? '#FFD700' : '#e0e0e0' }}>
        ⭐
      </span>
    ));
  };

  return (
    <section
      style={{
        padding: 'clamp(3rem, 8vw, 5rem) clamp(1rem, 3vw, 2rem)',
        background: 'linear-gradient(180deg, #ffffff 0%, #f8f9fa 50%, #ffffff 100%)',
        position: 'relative',
        overflow: 'hidden'
      }}
    >
      {/* Ondas decorativas */}
      <svg
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100px',
          opacity: 0.05
        }}
        preserveAspectRatio="none"
        viewBox="0 0 1200 100"
      >
        <path
          d="M0,30 Q300,60 600,30 T1200,30 L1200,0 L0,0 Z"
          fill={theme.colors.primary}
        />
      </svg>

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
        </div>

        {/* Testimonials Grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: 'clamp(1.5rem, 3vw, 2rem)'
          }}
        >
          {config.items.map((testimonial: any, index: number) => (
            <div
              key={testimonial.id || index}
              style={{
                background: '#fff',
                borderRadius: '20px',
                padding: '2rem',
                boxShadow: '0 4px 20px rgba(0, 0, 0, 0.08)',
                transition: 'transform 0.3s',
                cursor: 'pointer'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-5px)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
              }}
            >
              {/* Rating */}
              {testimonial.rating && (
                <div style={{ marginBottom: '1rem', fontSize: '1.2rem' }}>
                  {renderStars(testimonial.rating)}
                </div>
              )}

              {/* Text */}
              <p
                style={{
                  color: theme.colors.textSecondary,
                  fontStyle: 'italic',
                  marginBottom: '1.5rem',
                  lineHeight: '1.6',
                  fontSize: '0.95rem'
                }}
              >
                "{testimonial.text}"
              </p>

              {/* Author Info */}
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '1rem'
                }}
              >
                {/* Avatar / Image */}
                {testimonial.image ? (
                  <img
                    src={testimonial.image}
                    alt={testimonial.name}
                    style={{
                      width: '50px',
                      height: '50px',
                      borderRadius: '50%',
                      objectFit: 'cover',
                      flexShrink: 0
                    }}
                    onError={(e) => {
                      // Fallback si la imagen no carga
                      e.currentTarget.style.display = 'none';
                      const fallback = e.currentTarget.nextElementSibling as HTMLElement;
                      if (fallback) fallback.style.display = 'flex';
                    }}
                  />
                ) : null}
                {/* Fallback Avatar con iniciales */}
                <div
                  style={{
                    width: '50px',
                    height: '50px',
                    borderRadius: '50%',
                    background: `linear-gradient(135deg, ${theme.colors.primary} 0%, ${theme.colors.secondary} 100%)`,
                    display: testimonial.image ? 'none' : 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: '#fff',
                    fontWeight: '700',
                    fontSize: '1.2rem',
                    flexShrink: 0
                  }}
                >
                  {testimonial.avatar || testimonial.name?.charAt(0) || '?'}
                </div>

                {/* Info */}
                <div style={{ flex: 1 }}>
                  <div style={{ fontWeight: '600', color: theme.colors.text }}>
                    {testimonial.name}
                  </div>
                  {testimonial.role && (
                    <div style={{ fontSize: '0.85rem', color: theme.colors.textSecondary }}>
                      {testimonial.role}
                    </div>
                  )}
                  {testimonial.location && (
                    <div style={{ fontSize: '0.85rem', color: theme.colors.textSecondary }}>
                      {testimonial.location}
                    </div>
                  )}
                </div>
              </div>

              {/* Date */}
              {testimonial.date && (
                <div
                  style={{
                    marginTop: '1rem',
                    paddingTop: '1rem',
                    borderTop: '1px solid #f0f0f0',
                    fontSize: '0.8rem',
                    color: theme.colors.textSecondary
                  }}
                >
                  {testimonial.date}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
