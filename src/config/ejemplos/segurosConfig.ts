/**
 * CONFIGURACIÓN MAESTRA DE LA LANDING PAGE
 */

export interface LandingConfig {
  business: {
    name: string;
    tagline: string;
    email: string;
    phone: string;
    whatsapp: string;
    address?: string;
    hours?: string;
    industry?: string;
    location?: {
      text: string;
      mapsUrl: string;
    };
    social?: {
      instagram?: string;
      facebook?: string;
      twitter?: string;
      linkedin?: string;
      youtube?: string;
      tiktok?: string;
    };
  };
  theme: {
    colors: {
      primary: string;
      secondary: string;
      accent: string;
      background: string;
      text: string;
      textSecondary: string;
    };
    fonts: {
      heading: string;
      body: string;
    };
  };
  sections: {
    order: string[];
    visibility: {
      [key: string]: boolean;
    };
  };
  header: any;
  hero: any;
  stats?: any;
  whyChooseUs?: any;
  services?: any;
  testimonials?: any;
  faq?: any;
  ctaIntermediate?: any;
  ctaFinal?: any;
  footer: any;
  funnel?: any;
}

/**
 * ========================================
 * CONFIGURACIÓN: FUTUROSEGURO PR
 * Nicho: Seguros de Vida y Anualidades
 * ========================================
 * 
 * Agente de seguros especializado en protección familiar,
 * planificación de retiro y productos de anualidades en Puerto Rico.
 */

const segurosConfig: LandingConfig = {
  // ==================== INFORMACIÓN DEL NEGOCIO ====================
  business: {
    name: "FuturoSeguro PR",
    tagline: "Protegiendo tu familia, Asegurando tu futuro",
    email: "info@futuroseguropr.com",
    phone: "(787) 555-8888",
    whatsapp: "17875558888",
    address: "Ave. Ponce de León 1234, San Juan, PR 00907",
    hours: "Lun-Vie: 9:00 AM - 6:00 PM | Sáb: 9:00 AM - 1:00 PM",
    location: {
      text: "San Juan, Puerto Rico",
      mapsUrl: "https://maps.app.goo.gl/RdWtajo13S1nbTvs6"
    }
  },

  // ==================== TEMA Y COLORES ====================
  theme: {
    colors: {
      primary: "#0a2463",      // Azul navy - Confianza y seguridad
      secondary: "#2a9d8f",    // Verde esmeralda - Crecimiento y estabilidad
      accent: "#f4a261",       // Dorado suave - Prosperidad
      background: "#f8f9fa",   // Gris muy claro
      text: "#1a1a1a",
      textSecondary: "#5a5a5a"
    },
    fonts: {
      heading: "'Poppins', sans-serif",
      body: "'Inter', sans-serif"
    }
  },

  // ==================== HEADER/NAVEGACIÓN ====================
  header: {
    logo: {
      type: "image",
      src: "/img/seguros/logo.png",
      alt: "FuturoSeguro PR Logo"
    },
    navigation: {
      enabled: true,
      links: [
        { text: "Inicio", href: "#hero" },
        { text: "Servicios", href: "#services" },
        { text: "¿Por Qué Nosotros?", href: "#whyChooseUs" },
        { text: "Testimonios", href: "#testimonials" },
        { text: "FAQ", href: "#faq" }
      ]
    },
    cta: {
      enabled: true,
      text: "Consulta Gratis",
      action: "openModal"
    },
    social: {
      enabled: true,
      links: [
        { platform: "instagram", url: "https://instagram.com/futuroseguropr" },
        { platform: "facebook", url: "https://facebook.com/futuroseguropr" }
      ]
    }
  },

  // ==================== HERO SECTION ====================
  hero: {
    badge: {
      enabled: true,
      text: "🛡️ Agentes Licenciados en PR"
    },
    title: {
      main: "Protege a tu Familia,",
      highlight: "Asegura tu Futuro"
    },
    subtitle: "Seguros de vida, anualidades y planificación de retiro diseñados para familias puertorriqueñas. Más de 15 años protegiendo lo que más importa.",
    background: {
      type: "image",
      image: {
        src: "/img/seguros/hero.jpg",
        alt: "Familia protegida con FuturoSeguro PR"
      },
      gradient: "linear-gradient(135deg, rgba(10, 36, 99, 0.92) 0%, rgba(42, 157, 143, 0.85) 100%)"
    },
    cta: [
      {
        text: "Cotización Gratis",
        action: "openModal",
        style: "primary"
      },
      {
        text: "📞 (787) 555-8888",
        href: "tel:7875558888",
        style: "secondary"
      }
    ],
    features: [
      { icon: "✅", text: "Sin compromiso ni costo" },
      { icon: "⚡", text: "Respuesta en 24 horas" },
      { icon: "🏆", text: "Planes desde $25/mes" }
    ]
  },

  // ==================== STATS ====================
  stats: {
    items: [
      {
        value: "15+",
        label: "Años de Experiencia",
        icon: "🏆"
      },
      {
        value: "5,000+",
        label: "Familias Protegidas",
        icon: "👨‍👩‍👧‍👦"
      },
      {
        value: "$50M+",
        label: "En Protección Total",
        icon: "💰"
      },
      {
        value: "98%",
        label: "Satisfacción del Cliente",
        icon: "⭐"
      }
    ]
  },

  // ==================== POR QUÉ ELEGIRNOS ====================
  whyChooseUs: {
    title: "¿Por Qué Elegir FuturoSeguro PR?",
    subtitle: "Somos más que agentes de seguros, somos tus asesores de confianza para el futuro financiero de tu familia",
    reasons: [
      {
        icon: "🛡️",
        title: "Agentes Licenciados y Certificados",
        description: "Equipo con licencias activas del Comisionado de Seguros de PR y certificaciones nacionales."
      },
      {
        icon: "🤝",
        title: "Asesoría Personalizada",
        description: "Analizamos tu situación única y diseñamos soluciones específicas para tus necesidades y presupuesto."
      },
      {
        icon: "💼",
        title: "Múltiples Compañías",
        description: "Representamos a las mejores aseguradoras del mercado para ofrecerte las mejores opciones."
      },
      {
        icon: "📞",
        title: "Servicio Post-Venta Superior",
        description: "Estamos contigo en cada reclamo, renovación y cambio. Respuesta rápida cuando más nos necesitas."
      },
      {
        icon: "💡",
        title: "Educación Financiera",
        description: "Te explicamos todo en términos claros. Sin letra pequeña ni sorpresas desagradables."
      },
      {
        icon: "🎯",
        title: "Enfoque en Puerto Rico",
        description: "Conocemos las necesidades específicas, leyes y retos de las familias puertorriqueñas."
      }
    ]
  },

  // ==================== SERVICIOS ====================
  services: {
    title: "Nuestros Productos",
    subtitle: "Protección Integral para Cada Etapa de tu Vida",
    description: "Soluciones de seguros y anualidades diseñadas para proteger tu familia y asegurar tu retiro.",
    items: [
      {
        id: "vida-termino",
        icon: "🏠",
        title: "Seguro de Vida a Término",
        description: "Protección asequible por un periodo específico (10, 20, 30 años). Ideal para cubrir hipotecas y proteger ingresos familiares.",
        features: [
          "Primas fijas y predecibles",
          "Cobertura desde $100,000 a $5M+",
          "Conversión a permanente disponible",
          "Desde $25/mes (jóvenes saludables)"
        ],
        badge: "Más Popular",
        cta: {
          text: "Cotizar Ahora",
          action: "openModal:vida-termino"
        }
      },
      {
        id: "vida-permanente",
        icon: "💎",
        title: "Seguro de Vida Permanente",
        description: "Cobertura de por vida con acumulación de valor en efectivo. Whole Life, Universal Life e Indexed Universal Life.",
        features: [
          "Cobertura garantizada de por vida",
          "Acumula valor en efectivo",
          "Préstamos contra la póliza",
          "Beneficios de retiro garantizados"
        ],
        cta: {
          text: "Más Información",
          action: "openModal:vida-permanente"
        }
      },
      {
        id: "anualidades",
        icon: "📈",
        title: "Anualidades para el Retiro",
        description: "Productos que garantizan ingresos en el retiro. Fijas, indexadas y variables según tu tolerancia al riesgo.",
        features: [
          "Ingresos garantizados de por vida",
          "Protección contra volatilidad",
          "Crecimiento diferido de impuestos",
          "Opciones de beneficiario"
        ],
        cta: {
          text: "Planificar Retiro",
          action: "openModal:anualidades"
        }
      },
      {
        id: "discapacidad",
        icon: "🩺",
        title: "Seguro de Incapacidad",
        description: "Protege tus ingresos si quedas incapacitado para trabajar por enfermedad o accidente.",
        features: [
          "Reemplazo de 50-70% del ingreso",
          "Periodos de espera flexibles",
          "Beneficios hasta la edad de retiro",
          "Riders de incremento automático"
        ],
        cta: {
          text: "Proteger Ingresos",
          action: "openModal:discapacidad"
        }
      },
      {
        id: "cuidado-largo-plazo",
        icon: "🏥",
        title: "Seguro de Cuidado a Largo Plazo",
        description: "Cobertura para gastos de cuidado en el hogar, facilidad asistida o nursing home en la vejez.",
        features: [
          "Cobertura para home care",
          "Nursing home y assisted living",
          "Inflación protection disponible",
          "Híbridos con seguro de vida"
        ],
        cta: {
          text: "Consultar",
          action: "openModal:cuidado-largo-plazo"
        }
      },
      {
        id: "analisis-gratuito",
        icon: "📊",
        title: "Análisis de Necesidades GRATIS",
        description: "Evaluamos tu situación actual y te mostramos exactamente qué necesitas para proteger a tu familia.",
        features: [
          "Sin costo ni compromiso",
          "Revisión de pólizas actuales",
          "Gap analysis profesional",
          "Recomendaciones personalizadas"
        ],
        cta: {
          text: "Agendar Análisis",
          action: "openModal:analisis"
        }
      }
    ]
  },

  // ==================== TESTIMONIOS ====================
  testimonials: {
    title: "Lo Que Dicen Nuestros Clientes",
    subtitle: "Miles de familias ya protegidas",
    items: [
      {
        id: 1,
        name: "María González",
        role: "Maestra, San Juan",
        rating: 5,
        text: "Cuando mi esposo falleció inesperadamente, el seguro de vida que compramos con FuturoSeguro nos salvó. Pudimos pagar la hipoteca y mis hijos pudieron seguir estudiando. Gracias por guiarnos bien.",
        image: "/img/seguros/testimonial1.jpg"
      },
      {
        id: 2,
        name: "Carlos Ortiz",
        role: "Ingeniero, Bayamón",
        rating: 5,
        text: "Llevaba años posponiendo el seguro de vida. José me explicó todo súper claro, encontró un plan que cabe en mi presupuesto y ahora duermo tranquilo sabiendo que mi familia está protegida.",
        image: "/img/seguros/testimonial2.jpg"
      },
      {
        id: 3,
        name: "Ana Rodríguez",
        role: "Empresaria, Ponce",
        rating: 5,
        text: "Pensé que las anualidades eran complicadas, pero el equipo de FuturoSeguro me guió paso a paso. Ahora tengo un plan sólido para mi retiro y paz mental sobre mi futuro financiero.",
        image: "/img/seguros/testimonial3.jpg"
      },
      {
        id: 4,
        name: "Luis Martínez",
        role: "Contador, Caguas",
        rating: 5,
        text: "Excelente servicio. Compararon varias compañías y me consiguieron la mejor tasa. Profesionales, atentos y siempre disponibles para contestar mis preguntas.",
        image: "/img/seguros/testimonial4.jpg"
      }
    ]
  },

  // ==================== FAQ ====================
  faq: {
    title: "Preguntas",
    subtitle: "Frecuentes",
    items: [
      {
        id: 1,
        question: "¿Cuánto cuesta un seguro de vida?",
        answer: "Depende de tu edad, salud y la cantidad de cobertura. Como ejemplo, una persona saludable de 30 años puede obtener $500,000 en cobertura por $25-40/mes. Para personas de 40-50 años, planes similares rondan $50-100/mes. Ofrecemos cotizaciones gratis sin compromiso."
      },
      {
        id: 2,
        question: "¿Necesito examen médico para calificar?",
        answer: "Depende del producto y monto. Para pólizas de hasta $250,000-$500,000, muchas aseguradoras ofrecen 'simplified issue' sin exámenes físicos. Para montos más altos, típicamente se requiere examen médico básico (sangre, orina, presión). Nosotros coordinamos todo."
      },
      {
        id: 3,
        question: "¿Qué es una anualidad y cómo funciona?",
        answer: "Una anualidad es un contrato con una aseguradora donde haces depósitos (lump sum o pagos) y luego recibes ingresos garantizados por un periodo o de por vida. Es ideal para asegurar que no te quedes sin dinero en el retiro. Hay anualidades fijas (tasa garantizada), indexadas (ligadas a índice de mercado) y variables (inversiones)."
      },
      {
        id: 4,
        question: "¿Puedo cambiar o cancelar mi póliza después?",
        answer: "Sí. Los seguros de vida son contratos flexibles. Puedes aumentar cobertura (sujeto a underwriting), cambiar beneficiarios, agregar riders, convertir a permanente (en term life) o cancelar. Las anualidades tienen períodos de surrender (típicamente 5-10 años) con penalidades si retiras antes."
      },
      {
        id: 5,
        question: "¿Qué pasa si tengo condiciones de salud preexistentes?",
        answer: "Aún puedes calificar, aunque las primas pueden ser más altas. Representamos múltiples aseguradoras y cada una evalúa condiciones diferente. Algunas son más flexibles con diabetes, otras con condiciones cardiacas. Nosotros encontramos la mejor opción para tu situación específica."
      },
      {
        id: 6,
        question: "¿Por qué debería comprar con un agente vs. online?",
        answer: "Un agente representa MÚLTIPLES compañías y puede comparar decenas de opciones para ti. Online típicamente solo ves una compañía. Además, te asesoramos en necesidades, revisamos pólizas existentes, ayudamos con reclamos y ajustes. Es como tener un abogado de seguros de tu lado - sin costo extra."
      },
      {
        id: 7,
        question: "¿Cuánta cobertura de vida necesito?",
        answer: "Regla general: 10-12x tu ingreso anual. Si ganas $50K/año, considera $500K-$600K en cobertura. Esto cubre deudas (hipoteca, autos), reemplazo de ingresos (5-10 años) y gastos futuros (universidad de hijos). Ofrecemos análisis de necesidades GRATIS para calcular tu número exacto."
      },
      {
        id: 8,
        question: "¿Las anualidades son buenas inversiones?",
        answer: "Las anualidades NO son inversiones tradicionales - son productos de PROTECCIÓN de ingresos. Son excelentes si: (1) ya maxeaste 401k/IRA, (2) quieres garantía de no quedarte sin dinero, (3) buscas crecimiento diferido de impuestos. No son ideales para liquidez a corto plazo o si eres muy joven (mejor 401k/Roth primero)."
      }
    ]
  },

  // ==================== CTA INTERMEDIATE ====================
  ctaIntermediate: {
    background: "gradient",
    badge: "Protección desde $25/mes",
    title: "¿Listo para Proteger a tu Familia?",
    subtitle: "Cotización gratis en 2 minutos. Sin compromiso ni visitas de presión.",
    cta: {
      primary: {
        text: "Cotizar Ahora",
        action: "openModal"
      }
    },
    features: [
      "✅ Comparamos 15+ aseguradoras",
      "✅ Planes personalizados",
      "✅ Respuesta en 24 horas"
    ]
  },

  // ==================== CTA FINAL ====================
  ctaFinal: {
    background: "solid",
    title: "Tu Familia Merece Estar Protegida",
    subtitle: "No esperes a que sea demasiado tarde. Agenda tu consulta gratis hoy y asegura el futuro de los que más amas.",
    cta: {
      primary: {
        text: "Hablar con un Agente",
        action: "openModal"
      },
      secondary: {
        text: "Llamar: (787) 555-8888",
        href: "tel:7875558888"
      }
    }
  },

  // ==================== FOOTER ====================
  footer: {
    columns: [
      {
        title: "Productos",
        links: [
          { label: "Seguro de Vida a Término", href: "#servicios" },
          { label: "Seguro de Vida Permanente", href: "#servicios" },
          { label: "Anualidades", href: "#servicios" },
          { label: "Seguro de Incapacidad", href: "#servicios" },
          { label: "Cuidado a Largo Plazo", href: "#servicios" }
        ]
      },
      {
        title: "Recursos",
        links: [
          { label: "Calculadora de Necesidades", href: "/calculadora" },
          { label: "Blog de Educación", href: "/blog" },
          { label: "Guías Gratis", href: "/recursos" },
          { label: "Preguntas Frecuentes", href: "#faq" }
        ]
      },
      {
        title: "Empresa",
        links: [
          { label: "Sobre Nosotros", href: "/sobre" },
          { label: "Nuestro Equipo", href: "/equipo" },
          { label: "Testimonios", href: "#testimonios" },
          { label: "Privacidad", href: "/privacidad" },
          { label: "Términos", href: "/terminos" }
        ]
      }
    ],
    bottomText: "© 2024 FuturoSeguro PR. Todos los derechos reservados. | Agentes Licenciados en Puerto Rico | License #PR-12345",
    showSocials: true
  },

  // ==================== SECCIONES ACTIVAS ====================
  sections: {
    order: [
      "header",
      "hero",
      "stats",
      "whyChooseUs",
      "services",
      "testimonials",
      "ctaIntermediate",
      "faq",
      "ctaFinal",
      "footer"
    ],
    
    visibility: {
      header: true,
      hero: true,
      stats: true,
      whyChooseUs: true,
      features: false,
      services: true,
      howItWorks: false,
      pricing: false,
      testimonials: true,
      caseStudies: false,
      gallery: false,
      ctaIntermediate: true,
      team: false,
      faq: true,
      newsletter: false,
      contactForm: false,
      map: false,
      partners: false,
      ctaFinal: true,
      footer: true
    }
  },

  // ==================== CONFIGURACIÓN DEL FUNNEL ====================
  funnel: {
    title: "Protege tu Familia con el Seguro Ideal",
    description: "Más de 15 años ayudando a familias puertorriqueñas a asegurar su futuro financiero. Seguros de vida, anualidades e incapacidad con las mejores tasas del mercado.",
    logo: "/img/seguros/logo.png",
    images: [
      { src: "/img/seguros/banner1.jpg", alt: "Familia protegida con FuturoSeguro PR" },
      { src: "/img/seguros/banner2.jpg", alt: "Planificación de retiro segura" }
    ],
    socialProof: "Más de 5,000 familias protegidas en todo Puerto Rico",
    ctaText: "Cotización Gratis",
    modalContext: "cotización de seguro de vida"
  }
};

export default segurosConfig;

/**
 * NOTAS DE USO:
 * 
 * 1. Para activar esta config:
 *    - Copia todo el contenido
 *    - Pega en src/config/landingConfig.ts
 *    - Guarda y refresca
 * 
 * 2. Colores del branding:
 *    - Azul navy (#0a2463) - Confianza y seguridad
 *    - Verde esmeralda (#2a9d8f) - Crecimiento y estabilidad
 *    - Dorado suave (#f4a261) - Prosperidad
 * 
 * 3. Imágenes requeridas en /public/img/seguros/:
    *    - logo.png (circular, 200x200px)
 *    - banner1.jpg (1200x400px) - Familia feliz
 *    - banner2.jpg (1200x400px) - Pareja de retirados
 *    - hero.jpg (1920x1080px) - Familia protegida
 *    - testimonial1-4.jpg (300x300px) - Fotos de clientes
 * 
 * 4. Para personalizar:
 *    - Ajusta las coberturas y precios según tu mercado
 *    - Modifica testimonios con clientes reales
 *    - Actualiza estadísticas con tus números
 *    - Cambia número de licencia en footer
 */
