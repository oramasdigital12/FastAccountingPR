/**
 * CONFIGURACIÓN MAESTRA DE LA LANDING PAGE
 * 
 * Este archivo controla TODO el contenido, diseño y comportamiento de la landing page.
 * Para crear una nueva landing page para otro nicho, solo necesitas cambiar esta configuración.
 */

export interface LandingConfig {
  // Información del negocio
  business: {
    name: string;
    tagline: string;
    industry: string;
    phone: string;
    email: string;
    whatsapp: string;
    location: {
      text: string;
      mapsUrl: string;
    };
    social: {
      instagram?: string;
      facebook?: string;
      twitter?: string;
      linkedin?: string;
      youtube?: string;
      tiktok?: string;
    };
  };

  // Tema y colores
  theme: {
    colors: {
      primary: string;
      secondary: string;
      accent: string;
      background: string;
      surface: string;
      text: string;
      textSecondary: string;
      success: string;
      warning: string;
      error: string;
    };
    fonts: {
      heading: string;
      body: string;
    };
  };

  // Control de secciones - Orden y visibilidad
  sections: {
    order: string[];
    visibility: {
      [key: string]: boolean;
    };
  };

  // Configuraciones de cada sección
  header: any;
  hero: any;
  stats: any;
  whyChooseUs: any;
  features: any;
  services: any;
  howItWorks: any;
  pricing: any;
  testimonials: any;
  caseStudies: any;
  gallery: any;
  team: any;
  faq: any;
  ctaIntermediate: any;
  ctaFinal: any;
  newsletter: any;
  contactForm: any;
  map: any;
  partners: any;
  footer: any;
  funnel?: any;  // Configuración del funnel (opcional)
}

// ============================================================================
// CONFIGURACIÓN PARA ABOGADOS (EJEMPLO)
// ============================================================================

const landingConfig: LandingConfig = {
  // ==================== INFORMACIÓN DEL NEGOCIO ====================
  business: {
    name: "Legal Partners",
    tagline: "Expertos en Servicios Legales",
    industry: "abogados",
    phone: "7879990000",
    email: "contacto@legalpartners.com",
    whatsapp: "7879990000",
    location: {
      text: "San Juan, PR",
      mapsUrl: "https://maps.app.goo.gl/RdWtajo13S1nbTvs6"
    },
    social: {
      instagram: "https://www.instagram.com/legalpartnerspr",
      facebook: "https://www.facebook.com/legalpartnerspr"
    }
  },

  // ==================== TEMA Y COLORES ====================
  theme: {
    colors: {
      primary: "#1a365d",      // Azul marino profesional
      secondary: "#2c5282",    // Azul claro
      accent: "#d4af37",       // Dorado elegante
      background: "#ffffff",   // Blanco
      surface: "#f8f9fa",      // Gris muy claro
      text: "#1a1a1a",         // Negro suave
      textSecondary: "#666666", // Gris medio
      success: "#10b981",      // Verde
      warning: "#f59e0b",      // Naranja
      error: "#ef4444"         // Rojo
    },
    fonts: {
      heading: "'Inter', -apple-system, BlinkMacSystemFont, sans-serif",
      body: "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif"
    }
  },

  // ==================== ORDEN Y VISIBILIDAD DE SECCIONES ====================
  sections: {
    // Define el orden en que aparecen las secciones
    order: [
      "header",
      "hero",
      "stats",
      "whyChooseUs",
      "services",
      "features",
      "howItWorks",
      "testimonials",
      "caseStudies",
      "gallery",
      "ctaIntermediate",
      "team",
      "pricing",
      "faq",
      "newsletter",
      "contactForm",
      "map",
      "partners",
      "ctaFinal",
      "footer"
    ],
    
    // Controla qué secciones están visibles (true) o ocultas (false)
    visibility: {
      header: true,
      hero: true,
      stats: true,
      whyChooseUs: true,
      features: false,          // Deshabilitado - útil para productos/SaaS
      services: true,
      howItWorks: false,        // Deshabilitado - útil para procesos/servicios
      testimonials: true,
      caseStudies: false,       // Deshabilitado - útil para B2B
      gallery: true,
      ctaIntermediate: false,   // Deshabilitado - CTA adicional entre secciones
      team: false,              // Deshabilitado - útil para mostrar equipo
      pricing: false,           // Deshabilitado - útil para planes/precios
      faq: true,
      newsletter: false,        // Deshabilitado - suscripción a newsletter
      contactForm: false,       // Deshabilitado - formulario de contacto
      map: false,               // Deshabilitado - mapa de ubicación
      partners: false,          // Deshabilitado - logos de clientes/partners
      ctaFinal: true,
      footer: true
    }
  },

  // ==================== HEADER / NAVBAR ====================
  header: {
    logo: {
      type: "image", // "image" o "text"
      src: "/img/logo.png",
      alt: "Legal Partners"
    },
    navigation: {
      enabled: true,
      links: [
        { text: "Inicio", href: "#hero" },
        { text: "Servicios", href: "#services" },
        { text: "Testimonios", href: "#testimonials" },
        { text: "FAQ", href: "#faq" }
      ]
    },
    cta: {
      enabled: true,
      text: "Consulta Gratis",
      action: "openModal"
    },
    sticky: true,
    transparent: false
  },

  // ==================== HERO SECTION ====================
  hero: {
    layout: "centered", // "centered", "split", "fullscreen"
    badge: {
      enabled: true,
      icon: "⚖️",
      text: "Expertos en Servicios Legales"
    },
    title: {
      main: "Defendemos tus Derechos",
      highlight: "Con Profesionalismo y Experiencia",
      highlightColor: "gradient" // "gradient", "accent", "primary"
    },
    subtitle: "Más de 15 años de experiencia brindando asesoría legal profesional y representación en casos civiles, penales y familiares.",
    description: null, // Descripción adicional opcional
    image: {
      enabled: false,
      src: "/img/hero-image.jpg",
      alt: "Legal Partners"
    },
    cta: {
      primary: {
        text: "Hablar con nosotros",
        icon: "💬",
        action: "openModal",
        style: "solid" // "solid", "outline", "ghost"
      },
      secondary: {
        text: "Ver Servicios",
        icon: null,
        action: "scroll:#servicios",
        style: "outline"
      }
    },
    background: {
      type: "image",
      gradient: "linear-gradient(135deg, rgba(26, 54, 93, 0.92) 0%, rgba(44, 82, 130, 0.88) 100%)",
      image: {
        src: "/img/banner1.jpg",
        alt: "Legal Partners - Servicios Legales"
      },
      video: null,
      overlay: 0.5
    },
    socialProof: {
      enabled: true,
      text: "Más de 500 clientes satisfechos nos respaldan",
      icon: "⭐"
    }
  },

  // ==================== STATS / NÚMEROS ====================
  stats: {
    title: null, // Título opcional
    subtitle: null,
    layout: "horizontal", // "horizontal", "grid"
    items: [
      {
        value: "15+",
        label: "Años de Experiencia",
        icon: "📅",
        description: null
      },
      {
        value: "500+",
        label: "Clientes Satisfechos",
        icon: "👥",
        description: null
      },
      {
        value: "100%",
        label: "Compromiso y Profesionalismo",
        icon: "⭐",
        description: null
      }
    ],
    background: "light" // "light", "dark", "gradient", "transparent"
  },

  // ==================== POR QUÉ ELEGIRNOS ====================
  whyChooseUs: {
    badge: {
      enabled: true,
      text: "¿Por qué elegirnos?"
    },
    title: "La Mejor Opción Legal",
    subtitle: "para Resolver tu Caso",
    description: "Combinamos experiencia, profesionalismo y compromiso para ofrecerte el mejor servicio legal en Puerto Rico.",
    layout: "grid", // "grid", "cards", "list"
    items: [
      {
        icon: "🏆",
        title: "Experiencia Comprobada",
        description: "Más de 15 años ganando casos complejos para nuestros clientes."
      },
      {
        icon: "⚡",
        title: "Respuesta Rápida",
        description: "Atendemos tu caso con urgencia y eficiencia. Primera consulta gratis."
      },
      {
        icon: "🤝",
        title: "Atención Personalizada",
        description: "Cada caso es único. Te acompañamos paso a paso en todo el proceso."
      },
      {
        icon: "💼",
        title: "Equipo Especializado",
        description: "Abogados expertos en derecho civil, penal y familiar."
      },
      {
        icon: "🎯",
        title: "Resultados Garantizados",
        description: "Trabajamos hasta conseguir el mejor resultado para tu caso."
      },
      {
        icon: "💬",
        title: "Comunicación Constante",
        description: "Te mantenemos informado en cada etapa de tu proceso legal."
      }
    ],
    image: {
      enabled: false,
      src: "/img/why-choose-us.jpg",
      position: "right" // "left", "right"
    }
  },

  // ==================== FEATURES / CARACTERÍSTICAS ====================
  features: {
    badge: {
      enabled: true,
      text: "Características"
    },
    title: "Todo lo que Necesitas",
    subtitle: "en un Solo Lugar",
    description: null,
    layout: "cards", // "cards", "list", "grid"
    items: [
      {
        icon: "🔒",
        title: "Confidencialidad Total",
        description: "Tu información está protegida bajo secreto profesional."
      },
      {
        icon: "📱",
        title: "Consultas Remotas",
        description: "Te atendemos por videollamada si no puedes visitarnos."
      },
      {
        icon: "📄",
        title: "Documentación Digital",
        description: "Accede a todos tus documentos legales online."
      }
    ]
  },

  // ==================== SERVICIOS / PRODUCTOS ====================
  services: {
    id: "servicios",
    badge: {
      enabled: true,
      text: "Nuestros Servicios"
    },
    title: "Asesoría Legal Profesional",
    subtitle: "Especializados en",
    description: "Servicios legales diseñados para proteger tus derechos y resolver tus casos con éxito.",
    layout: "cards", // "cards", "grid", "list"
    columns: 3, // 2, 3, 4
    items: [
      {
        id: "civil",
        icon: "📄",
        iconColor: "primary",
        image: null,
        title: "Derecho Civil",
        description: "Asesoría especializada en contratos, propiedades, disputas comerciales y más.",
        features: [
          "Contratos y acuerdos",
          "Derecho inmobiliario",
          "Disputas comerciales",
          "Herencias y sucesiones"
        ],
        price: null,
        badge: null,
        cta: {
          text: "Más información",
          action: "openModal:civil"
        }
      },
      {
        id: "penal",
        icon: "⚖️",
        iconColor: "primary",
        image: null,
        title: "Derecho Penal",
        description: "Defensa experta en casos criminales. Protegemos tus derechos con experiencia y dedicación.",
        features: [
          "Defensa criminal",
          "Apelaciones",
          "Representación en corte",
          "Recursos legales"
        ],
        price: null,
        badge: "Popular",
        cta: {
          text: "Más información",
          action: "openModal:penal"
        }
      },
      {
        id: "familiar",
        icon: "👨‍👩‍👧",
        iconColor: "primary",
        image: null,
        title: "Derecho Familiar",
        description: "Asesoría sensible y profesional en divorcios, custodia, pensión alimentaria y más.",
        features: [
          "Divorcios y separaciones",
          "Custodia de menores",
          "Pensión alimentaria",
          "Adopciones"
        ],
        price: null,
        badge: null,
        cta: {
          text: "Más información",
          action: "openModal:familiar"
        }
      }
    ]
  },

  // ==================== CÓMO FUNCIONA ====================
  howItWorks: {
    badge: {
      enabled: true,
      text: "Proceso"
    },
    title: "Cómo Trabajamos",
    subtitle: "Paso a Paso",
    description: "Nuestro proceso está diseñado para brindarte la mejor experiencia legal.",
    layout: "timeline", // "timeline", "steps", "cards"
    items: [
      {
        step: 1,
        icon: "📞",
        title: "Contacto Inicial",
        description: "Agenda tu primera consulta gratuita por teléfono o WhatsApp."
      },
      {
        step: 2,
        icon: "📋",
        title: "Evaluación del Caso",
        description: "Analizamos tu situación y te explicamos las opciones disponibles."
      },
      {
        step: 3,
        icon: "✍️",
        title: "Estrategia Legal",
        description: "Desarrollamos un plan de acción personalizado para tu caso."
      },
      {
        step: 4,
        icon: "⚖️",
        title: "Representación",
        description: "Te representamos y defendemos tus intereses hasta conseguir resultados."
      }
    ]
  },

  // ==================== PRICING / PLANES ====================
  pricing: {
    badge: {
      enabled: true,
      text: "Planes"
    },
    title: "Planes y Precios",
    subtitle: "Transparentes y Accesibles",
    description: "Elige el plan que mejor se adapte a tus necesidades.",
    billingPeriod: "month", // "month", "year", "one-time"
    items: [
      {
        id: "basico",
        name: "Básico",
        description: "Ideal para consultas simples",
        price: "$99",
        period: "/consulta",
        featured: false,
        features: [
          "Consulta de 1 hora",
          "Revisión de documentos",
          "Asesoría básica",
          "Seguimiento por email"
        ],
        cta: {
          text: "Seleccionar",
          action: "openModal:basico"
        }
      },
      {
        id: "profesional",
        name: "Profesional",
        description: "Para casos complejos",
        price: "$299",
        period: "/mes",
        featured: true,
        features: [
          "Todo lo del plan Básico",
          "Representación en corte",
          "Documentación completa",
          "Atención prioritaria",
          "Seguimiento constante"
        ],
        cta: {
          text: "Más Popular",
          action: "openModal:profesional"
        }
      },
      {
        id: "premium",
        name: "Premium",
        description: "Servicio completo dedicado",
        price: "$599",
        period: "/mes",
        featured: false,
        features: [
          "Todo lo del plan Profesional",
          "Abogado dedicado 24/7",
          "Representación ilimitada",
          "Consultas sin cargo adicional",
          "Servicio VIP"
        ],
        cta: {
          text: "Contactar",
          action: "openModal:premium"
        }
      }
    ]
  },

  // ==================== TESTIMONIOS ====================
  testimonials: {
    badge: {
      enabled: true,
      text: "Testimonios"
    },
    title: "Lo que Dicen Nuestros",
    subtitle: "Clientes",
    description: null,
    layout: "cards", // "cards", "carousel", "grid"
    items: [
      {
        id: 1,
        name: "María Rodríguez",
        role: "Cliente",
        location: "San Juan, PR",
        avatar: "M",
        image: null,
        rating: 5,
        text: "Excelente servicio legal! Me ayudaron a resolver mi caso de divorcio con profesionalismo y empatía. Siempre respondieron mis dudas rápidamente.",
        date: "Enero 2026"
      },
      {
        id: 2,
        name: "Carlos Méndez",
        role: "Cliente",
        location: "Ponce, PR",
        avatar: "C",
        image: null,
        rating: 5,
        text: "Me representaron en un caso penal complicado y lograron el mejor resultado posible. Su experiencia y dedicación marcaron la diferencia.",
        date: "Diciembre 2025"
      },
      {
        id: 3,
        name: "Ana Santiago",
        role: "Cliente",
        location: "Bayamón, PR",
        avatar: "A",
        image: null,
        rating: 5,
        text: "Gracias a ellos pude resolver un caso de propiedad que llevaba años sin solución. Su conocimiento del derecho civil es impresionante.",
        date: "Noviembre 2025"
      }
    ]
  },

  // ==================== CASOS DE ÉXITO ====================
  caseStudies: {
    badge: {
      enabled: true,
      text: "Casos de Éxito"
    },
    title: "Resultados Reales",
    subtitle: "para Clientes Reales",
    description: "Conoce algunos de los casos que hemos ganado para nuestros clientes.",
    layout: "cards", // "cards", "detailed"
    items: [
      {
        id: 1,
        title: "Caso de Derecho Civil Complejo",
        category: "Derecho Civil",
        image: "/img/case-1.jpg",
        client: "Empresa Confidencial",
        challenge: "Disputa contractual millonaria con riesgo de quiebra.",
        solution: "Estrategia legal integral con negociación y litigio.",
        results: [
          "Acuerdo favorable en 6 meses",
          "Ahorro de $2M para el cliente",
          "Relación comercial restaurada"
        ],
        testimonial: {
          text: "Su estrategia salvó nuestra empresa.",
          author: "CEO, Empresa Local"
        }
      }
    ]
  },

  // ==================== GALERÍA ====================
  gallery: {
    badge: {
      enabled: false,
      text: "Galería"
    },
    title: "Nuestro Bufete",
    subtitle: "Legal",
    description: null,
    layout: "grid", // "grid", "masonry", "carousel"
    columns: 2, // 2, 3, 4
    items: [
      {
        id: 1,
        src: "/img/banner1.jpg",
        alt: "Oficina Legal - Sala de Consultas",
        caption: "Sala de Consultas Profesional"
      },
      {
        id: 2,
        src: "/img/banner3.jpg",
        alt: "Oficina Legal - Sala de Reuniones",
        caption: "Ambiente Profesional y Acogedor"
      }
    ]
  },

  // ==================== EQUIPO ====================
  team: {
    badge: {
      enabled: true,
      text: "Nuestro Equipo"
    },
    title: "Conoce a Nuestros",
    subtitle: "Abogados",
    description: "Un equipo de profesionales dedicados a defender tus derechos.",
    layout: "cards", // "cards", "grid"
    items: [
      {
        id: 1,
        name: "Lcda. María González",
        role: "Directora Legal",
        specialization: "Derecho Civil",
        image: null,
        avatar: "MG",
        bio: "15+ años de experiencia en derecho civil y comercial.",
        social: {
          email: "maria@legalpartners.com"
        }
      },
      {
        id: 2,
        name: "Lcdo. José Martínez",
        role: "Abogado Senior",
        specialization: "Derecho Penal",
        image: null,
        avatar: "JM",
        bio: "Experto en defensa criminal con 100+ casos ganados.",
        social: {
          linkedin: "#",
          email: "jose@legalpartners.com"
        }
      },
      {
        id: 3,
        name: "Lcda. Carmen Rivera",
        role: "Abogada Asociada",
        specialization: "Derecho Familiar",
        image: null,
        avatar: "CR",
        bio: "Especialista en casos de familia con enfoque empático.",
        social: {
          email: "carmen@legalpartners.com"
        }
      }
    ]
  },

  // ==================== FAQ ====================
  faq: {
    id: "faq",
    badge: {
      enabled: true,
      text: "FAQ"
    },
    title: "Preguntas",
    subtitle: "Frecuentes",
    description: "Resolvemos tus dudas más comunes sobre nuestros servicios legales.",
    layout: "accordion", // "accordion", "grid", "tabs"
    categories: null, // Para organizar por categorías
    items: [
      {
        id: 1,
        category: "General",
        question: "¿Cuánto cuesta una consulta legal?",
        answer: "La primera consulta es completamente gratuita y sin compromiso. Durante esta sesión evaluamos tu caso y te explicamos las opciones disponibles. Los costos de representación varían según la complejidad del caso."
      },
      {
        id: 2,
        category: "General",
        question: "¿Qué áreas del derecho cubren?",
        answer: "Nos especializamos en tres áreas principales: Derecho Civil (contratos, propiedades, disputas), Derecho Penal (defensa criminal, apelaciones) y Derecho Familiar (divorcios, custodia, pensión alimentaria)."
      },
      {
        id: 3,
        category: "Proceso",
        question: "¿Cuánto tiempo toma resolver un caso?",
        answer: "El tiempo varía según la complejidad del caso. Casos simples pueden resolverse en semanas, mientras que casos complejos pueden tomar meses. Te mantendremos informado del progreso en todo momento."
      },
      {
        id: 4,
        category: "Proceso",
        question: "¿Puedo tener consultas remotas?",
        answer: "Sí, ofrecemos consultas por videollamada para tu comodidad. También puedes visitarnos en nuestra oficina en San Juan."
      },
      {
        id: 5,
        category: "Costos",
        question: "¿Ofrecen planes de pago?",
        answer: "Sí, entendemos que los servicios legales pueden ser costosos. Ofrecemos planes de pago flexibles adaptados a tu situación económica."
      },
      {
        id: 6,
        category: "Contacto",
        question: "¿Cómo puedo contactarlos?",
        answer: "Puedes contactarnos por teléfono al (787) 999-0000, por WhatsApp, email o mediante el formulario de contacto en esta página. Respondemos en menos de 24 horas."
      }
    ]
  },

  // ==================== CTA INTERMEDIO ====================
  ctaIntermediate: {
    id: "cta-intermedio",
    style: "banner", // "banner", "card", "split"
    background: {
      type: "gradient",
      gradient: "linear-gradient(135deg, #1a365d 0%, #2c5282 100%)",
      image: null,
      overlay: 0.8
    },
    badge: null,
    title: "¿Listo para Resolver tu Caso?",
    subtitle: "No Esperes Más",
    description: "Agenda una consulta gratuita hoy mismo y descubre cómo podemos ayudarte.",
    cta: {
      text: "Contactar Ahora",
      icon: "📞",
      action: "openModal",
      style: "solid"
    },
    features: [
      "Primera consulta gratis",
      "Respuesta en 24h",
      "Atención personalizada"
    ]
  },

  // ==================== CTA FINAL ====================
  ctaFinal: {
    id: "cta-final",
    style: "banner", // "banner", "card", "centered"
    background: {
      type: "gradient",
      gradient: "linear-gradient(135deg, #1a365d 0%, #2c5282 100%)",
      image: null,
      overlay: 0.8
    },
    badge: null,
    title: "¿Necesitas Asesoría Legal?",
    subtitle: "Estamos Aquí para Ayudarte",
    description: "Contáctanos hoy y descubre cómo podemos ayudarte a resolver tu caso legal con experiencia y profesionalismo.",
    cta: {
      primary: {
        text: "Contáctanos por WhatsApp",
        icon: "💬",
        action: "openModal",
        style: "solid"
      },
      secondary: {
        text: "Llamar Ahora",
        icon: "📞",
        action: "call",
        style: "outline"
      }
    },
    trustBadges: [
      {
        icon: "⭐",
        text: "5.0 Calificación"
      },
      {
        icon: "🏆",
        text: "15+ Años"
      },
      {
        icon: "👥",
        text: "500+ Clientes"
      }
    ]
  },

  // ==================== NEWSLETTER ====================
  newsletter: {
    style: "embedded", // "embedded", "popup", "banner"
    background: "surface",
    badge: null,
    title: "Mantente Informado",
    subtitle: "Suscríbete a Nuestro Boletín",
    description: "Recibe consejos legales, actualizaciones y noticias importantes directamente en tu email.",
    placeholder: "Tu correo electrónico",
    buttonText: "Suscribirse",
    privacy: "No compartimos tu información. Puedes cancelar en cualquier momento.",
    benefits: [
      "Consejos legales gratuitos",
      "Actualizaciones mensuales",
      "Acceso a recursos exclusivos"
    ]
  },

  // ==================== FORMULARIO DE CONTACTO ====================
  contactForm: {
    id: "contacto",
    badge: {
      enabled: true,
      text: "Contacto"
    },
    title: "Contáctanos",
    subtitle: "Directamente",
    description: "Llena el formulario y te responderemos en menos de 24 horas.",
    fields: [
      {
        name: "name",
        type: "text",
        label: "Nombre Completo",
        placeholder: "Juan Pérez",
        required: true
      },
      {
        name: "email",
        type: "email",
        label: "Correo Electrónico",
        placeholder: "juan@ejemplo.com",
        required: true
      },
      {
        name: "phone",
        type: "tel",
        label: "Teléfono",
        placeholder: "(787) 123-4567",
        required: true
      },
      {
        name: "service",
        type: "select",
        label: "Tipo de Servicio",
        placeholder: "Selecciona un servicio",
        required: true,
        options: [
          "Derecho Civil",
          "Derecho Penal",
          "Derecho Familiar",
          "Otro"
        ]
      },
      {
        name: "message",
        type: "textarea",
        label: "Mensaje",
        placeholder: "Cuéntanos sobre tu caso...",
        required: true,
        rows: 5
      }
    ],
    buttonText: "Enviar Mensaje",
    successMessage: "¡Gracias! Te responderemos pronto.",
    contactInfo: {
      enabled: true,
      items: [
        {
          icon: "📞",
          label: "Teléfono",
          value: "(787) 999-0000",
          link: "tel:7879990000"
        },
        {
          icon: "📧",
          label: "Email",
          value: "contacto@legalpartners.com",
          link: "mailto:contacto@legalpartners.com"
        },
        {
          icon: "📍",
          label: "Ubicación",
          value: "San Juan, PR",
          link: "https://maps.app.goo.gl/RdWtajo13S1nbTvs6"
        },
        {
          icon: "🕐",
          label: "Horario",
          value: "Lun-Vie: 9AM - 6PM",
          link: null
        }
      ]
    }
  },

  // ==================== MAPA ====================
  map: {
    title: "Visítanos",
    subtitle: "en Nuestra Oficina",
    description: "Estamos ubicados en el corazón de San Juan.",
    embedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3785.294!2d-66.1057!3d18.4655!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTjCsDI3JzU1LjgiTiA2NsKwMDYnMjAuNSJX!5e0!3m2!1sen!2spr!4v1234567890",
    height: "400px",
    showAddress: true,
    address: {
      street: "123 Calle Principal",
      city: "San Juan",
      state: "PR",
      zip: "00901"
    }
  },

  // ==================== PARTNERS / CLIENTES ====================
  partners: {
    badge: {
      enabled: true,
      text: "Confían en Nosotros"
    },
    title: "Clientes y Partners",
    subtitle: null,
    description: "Empresas e instituciones que confían en nuestros servicios legales.",
    layout: "carousel", // "carousel", "grid"
    items: [
      {
        id: 1,
        name: "Empresa 1",
        logo: "/img/partners/logo1.png",
        url: null
      },
      {
        id: 2,
        name: "Empresa 2",
        logo: "/img/partners/logo2.png",
        url: null
      }
      // Añadir más según necesites
    ]
  },

  // ==================== FOOTER ====================
  footer: {
    logo: {
      type: "image",
      src: "/img/ISOTIPO VERS BLANCO.png",
      alt: "Legal Partners"
    },
    tagline: "Expertos en servicios legales | San Juan, Puerto Rico",
    description: null,
    sections: [
      {
        title: "Servicios",
        links: [
          { text: "Derecho Civil", href: "#servicios" },
          { text: "Derecho Penal", href: "#servicios" },
          { text: "Derecho Familiar", href: "#servicios" },
          { text: "Consulta Gratuita", href: "#contacto" }
        ]
      },
      {
        title: "Empresa",
        links: [
          { text: "Nosotros", href: "#nosotros" },
          { text: "Equipo", href: "#equipo" },
          { text: "Casos de Éxito", href: "#casos" },
          { text: "Blog", href: "/blog" }
        ]
      },
      {
        title: "Legal",
        links: [
          { text: "Términos y Condiciones", href: "/terminos" },
          { text: "Política de Privacidad", href: "/privacidad" },
          { text: "Aviso Legal", href: "/aviso-legal" }
        ]
      }
    ],
    contact: {
      enabled: true,
      title: "Contacto",
      items: [
        {
          icon: "📧",
          text: "contacto@legalpartners.com",
          href: "mailto:contacto@legalpartners.com"
        },
        {
          icon: "📞",
          text: "(787) 999-0000",
          href: "tel:7879990000"
        }
      ]
    },
    social: {
      enabled: true,
      title: "Síguenos",
      links: [
        { platform: "instagram", url: "https://www.instagram.com/legalpartnerspr", icon: "instagram" },
        { platform: "facebook", url: "https://www.facebook.com/legalpartnerspr", icon: "facebook" }
      ]
    },
    bottom: {
      copyright: "© 2026 Legal Partners. Todos los derechos reservados.",
      links: [
        { text: "Privacidad", href: "/privacidad" },
        { text: "Términos", href: "/terminos" }
      ]
    },
    background: "dark" // "dark", "light", "gradient"
  },

  // ==================== FUNNEL CONFIGURATION ====================
  funnel: {
    title: "Expertos en Servicios Legales",
    description: "Más de 15 años de experiencia brindando asesoría legal profesional y representación en casos civiles, penales y familiares.",
    logo: "/img/logo.png",
    images: [
      { src: "/img/banner1.jpg", alt: "Consulta Legal Profesional" },
      { src: "/img/banner3.jpg", alt: "Oficina Legal Moderna" }
    ],
    socialProof: "Más de 500 clientes satisfechos nos respaldan",
    ctaText: "Solicitar Consulta Gratis",
    modalContext: "consulta legal profesional"
  }
};

export default landingConfig;
