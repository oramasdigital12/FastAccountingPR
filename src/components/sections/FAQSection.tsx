/**
 * FAQ SECTION - Sección de Preguntas Frecuentes
 * Responde las dudas más comunes de los usuarios
 */

import { useState } from 'react';

interface FAQSectionProps {
  config: any;
  theme: any;
}

export default function FAQSection({ config, theme }: FAQSectionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section
      id={config.id || 'faq'}
      style={{
        padding: 'clamp(3rem, 8vw, 5rem) clamp(1rem, 3vw, 2rem)',
        background: theme.colors.surface
      }}
    >
      <div style={{ maxWidth: '900px', margin: '0 auto' }}>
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

        {/* FAQ Accordion */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {config.items.map((faq: any, index: number) => {
            const isOpen = openIndex === index;

            return (
              <div
                key={faq.id || index}
                style={{
                  background: '#fff',
                  borderRadius: '16px',
                  overflow: 'hidden',
                  border: `2px solid ${isOpen ? theme.colors.primary : 'transparent'}`,
                  boxShadow: isOpen
                    ? `0 8px 24px ${theme.colors.primary}20`
                    : '0 2px 8px rgba(0, 0, 0, 0.05)',
                  transition: 'all 0.3s ease'
                }}
              >
                {/* Question Button */}
                <button
                  onClick={() => toggleFAQ(index)}
                  style={{
                    width: '100%',
                    padding: '1.5rem',
                    background: 'transparent',
                    border: 'none',
                    cursor: 'pointer',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    gap: '1rem',
                    textAlign: 'left',
                    fontFamily: theme.fonts.heading
                  }}
                >
                  <span
                    style={{
                      fontSize: '1.1rem',
                      fontWeight: '700',
                      color: isOpen ? theme.colors.primary : theme.colors.text,
                      flex: 1
                    }}
                  >
                    {faq.question}
                  </span>
                  
                  {/* Icon */}
                  <div
                    style={{
                      width: '32px',
                      height: '32px',
                      borderRadius: '50%',
                      background: isOpen
                        ? `linear-gradient(135deg, ${theme.colors.primary} 0%, ${theme.colors.secondary} 100%)`
                        : theme.colors.surface,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      transition: 'transform 0.3s ease',
                      transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                      flexShrink: 0
                    }}
                  >
                    <svg
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M19 9L12 16L5 9"
                        stroke={isOpen ? '#fff' : theme.colors.text}
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </div>
                </button>

                {/* Answer */}
                <div
                  style={{
                    maxHeight: isOpen ? '500px' : '0',
                    overflow: 'hidden',
                    transition: 'max-height 0.3s ease'
                  }}
                >
                  <div
                    style={{
                      padding: '0 1.5rem 1.5rem 1.5rem',
                      color: theme.colors.textSecondary,
                      lineHeight: '1.7',
                      fontSize: '0.95rem'
                    }}
                  >
                    {faq.answer}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* CTA adicional opcional */}
        <div style={{ textAlign: 'center', marginTop: '3rem' }}>
          <p
            style={{
              color: theme.colors.textSecondary,
              marginBottom: '1rem',
              fontSize: '1rem'
            }}
          >
            ¿No encontraste lo que buscabas?
          </p>
          <a
            href="#contacto"
            style={{
              color: theme.colors.primary,
              fontWeight: '600',
              textDecoration: 'none',
              fontSize: '1.1rem',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.5rem',
              transition: 'color 0.2s'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.color = theme.colors.secondary;
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.color = theme.colors.primary;
            }}
          >
            Contáctanos directamente
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M5 12H19M19 12L12 5M19 12L12 19"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}
