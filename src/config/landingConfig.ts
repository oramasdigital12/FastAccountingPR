/**
 * CONFIGURACIÓN COMPLETA - CONTABILIDAD / ACCOUNTING
 * FastAccountingPR - Servicios de Contabilidad Profesional
 * 
 * INSTRUCCIONES PARA USAR:
 * 1. Copia TODO este archivo
 * 2. Pega en: src/config/landingConfig.ts (reemplaza todo)
 * 3. Al final, asegúrate que diga: export default landingConfig;
 * 4. Guarda y refresca el navegador
 * 
 * IMÁGENES GENERADAS:
 * - /public/img/contabilidad/logo.png
 * - /public/img/contabilidad/banner1.jpg
 * - /public/img/contabilidad/banner2.jpg
 * - /public/img/contabilidad/hero.jpg
 * - /public/img/contabilidad/calculadora.jpg
 * - /public/img/contabilidad/equipo.jpg
 */

export interface LandingConfig {
  business: any;
  theme: any;
  sections: any;
  header?: any;
  hero?: any;
  stats?: any;
  whyChooseUs?: any;
  features?: any;
  services?: any;
  howItWorks?: any;
  pricing?: any;
  testimonials?: any;
  caseStudies?: any;
  gallery?: any;
  team?: any;
  faq?: any;
  ctaIntermediate?: any;
  ctaFinal?: any;
  newsletter?: any;
  contactForm?: any;
  map?: any;
  partners?: any;
  footer?: any;
  funnel?: any;
}

const landingConfig: LandingConfig = {
  // ==================== INFORMACIÓN DEL NEGOCIO ====================
  business: {
    name: "FastAccountingPR",
    tagline: "Tu Socio Estratégico en Contabilidad",
    industry: "contabilidad",
    phone: "7879990000",
    email: "info@fastaccountingpr.com",
    whatsapp: "7879990000",
    location: {
      text: "San Juan, Puerto Rico",
      mapsUrl: "https://maps.app.goo.gl/RdWtajo13S1nbTvs6"
    },
    social: {
      instagram: "https://www.instagram.com/fastaccountingpr",
      facebook: "https://www.facebook.com/fastaccountingpr"
    }
  },

  // ==================== TEMA - COLORES PROFESIONALES CONTABILIDAD ====================
  theme: {
    colors: {
      primary: "#0d47a1",        // Azul corporativo profundo
      secondary: "#1565c0",      // Azul medio confiable
      accent: "#00897b",         // Verde esmeralda (crecimiento/dinero)
      background: "#ffffff",
      surface: "#f5f7fa",        // Gris muy claro profesional
      text: "#1a1a1a",
      textSecondary: "#546e7a",
      success: "#00897b",
      warning: "#ff6f00",
      error: "#d32f2f"
    },
    fonts: {
      heading: "'Montserrat', 'Arial', sans-serif",
      body: "'Inter', 'Helvetica', sans-serif"
    }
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

  // ==================== HEADER ====================
  header: {
    logo: {
      type: "image",
      src: "/img/contabilidad/logo.png",
      alt: "FastAccountingPR Logo"
    },
    navigation: {
      enabled: true,
      links: [
        { text: "Inicio", href: "#hero" },
        { text: "Servicios", href: "#services" },
        { text: "Planes", href: "#pricing" },
        { text: "Testimonios", href: "#testimonials" },
        { text: "FAQ", href: "#faq" },
        { text: "Contacto", href: "#ctaFinal" }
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
        { platform: "instagram", url: "https://instagram.com/fastaccountingpr" },
        { platform: "facebook", url: "https://facebook.com/fastaccountingpr" }
      ]
    },
    sticky: true,
    transparent: false
  },

  // ==================== HERO ====================
  hero: {
    title: {
      main: "Contabilidad Clara",
      highlight: "para tu Negocio"
    },
    subtitle: "Más de 10 años ayudando a empresas en Puerto Rico a crecer con servicios contables profesionales, planificación tributaria estratégica y cumplimiento total.",
    background: {
      type: "image",
      image: {
        src: "/img/contabilidad/hero.jpg",
        alt: "Servicios de Contabilidad Profesional"
      },
      gradient: "linear-gradient(135deg, rgba(26, 54, 93, 0.90) 0%, rgba(44, 82, 130, 0.85) 100%)"
    },
    cta: [
      {
        text: "Consulta Gratuita",
        action: "openModal",
        style: "primary"
      },
      {
        text: "📞 (787) 555-0000",
        href: "tel:7875550000",
        style: "secondary"
      }
    ],
    features: [
      { icon: "✓", text: "Declaraciones precisas" },
      { icon: "✓", text: "Planificación tributaria" },
      { icon: "✓", text: "Estados financieros" }
    ]
  },

  // ==================== ESTADÍSTICAS ====================
  stats: {
    title: "Resultados que Hablan por Sí Mismos",
    items: [
      {
        value: "500+",
        label: "Clientes Satisfechos",
        icon: "👥"
      },
      {
        value: "10+",
        label: "Años de Experiencia",
        icon: "📅"
      },
      {
        value: "$2M+",
        label: "Ahorros en Impuestos",
        icon: "💰"
      },
      {
        value: "99%",
        label: "Satisfacción del Cliente",
        icon: "⭐"
      }
    ]
  },

  // ==================== POR QUÉ ELEGIRNOS ====================
  whyChooseUs: {
    title: "¿Por Qué Elegir FastAccountingPR?",
    subtitle: "Somos más que contadores, somos tus socios estratégicos para el éxito financiero",
    reasons: [
      {
        icon: "🎯",
        title: "Enfoque Personalizado",
        description: "Cada negocio es único. Diseñamos estrategias contables específicas para tus necesidades y objetivos."
      },
      {
        icon: "⚡",
        title: "Tecnología Avanzada",
        description: "Utilizamos software contable de última generación para mayor eficiencia, precisión y reportes en tiempo real."
      },
      {
        icon: "💼",
        title: "Experiencia Multisectorial",
        description: "Hemos trabajado con retail, restaurantes, servicios profesionales, construcción y más. Conocemos tu industria."
      },
      {
        icon: "🛡️",
        title: "Cumplimiento Garantizado",
        description: "Mantenemos tu negocio 100% cumplidor con Hacienda federal y estatal. Cero sorpresas, cero multas."
      },
      {
        icon: "📈",
        title: "Análisis Financiero Proactivo",
        description: "No solo registramos números. Te damos insights accionables para mejorar tu rentabilidad."
      },
      {
        icon: "🤝",
        title: "Atención Directa",
        description: "Siempre hablarás con tu contador asignado. Respuestas rápidas cuando más las necesitas."
      }
    ]
  },

  // ==================== SERVICIOS ====================
  services: {
    title: "Nuestros Servicios",
    subtitle: "Soluciones contables completas para cada etapa de tu negocio",
    items: [
      {
        id: "contabilidad",
        icon: "📊",
        title: "Contabilidad Mensual",
        description: "Registro de transacciones, conciliación bancaria, estados financieros y reportes mensuales detallados.",
        features: [
          "Balance general y P&L",
          "Conciliación de cuentas",
          "Análisis de flujo de caja",
          "Dashboard financiero online"
        ],
        cta: {
          text: "Solicitar Cotización",
          action: "openModal:contabilidad"
        }
      },
      {
        id: "nomina",
        icon: "📋",
        title: "Planillas y Nómina",
        description: "Procesamiento completo de nómina, cálculo de contribuciones, y reportes de empleados.",
        features: [
          "Cálculo de nómina quincenal/mensual",
          "Formularios 499R-2/3, W-2",
          "Depósito de retenciones",
          "Beneficios y vacaciones"
        ],
        cta: {
          text: "Solicitar Cotización",
          action: "openModal:nomina"
        }
      },
      {
        id: "tributaria",
        icon: "🧾",
        title: "Planificación Tributaria",
        description: "Estrategias proactivas para minimizar tu carga fiscal legalmente y maximizar deducciones.",
        features: [
          "Análisis fiscal anual",
          "Estrategias de ahorro",
          "Proyecciones de impuestos",
          "Optimización de deducciones"
        ],
        badge: "Recomendado",
        cta: {
          text: "Solicitar Cotización",
          action: "openModal:tributaria"
        }
      },
      {
        id: "impuestos",
        icon: "📝",
        title: "Declaraciones de Impuestos",
        description: "Preparación y radicación de todas tus declaraciones corporativas, personales y de ventas.",
        features: [
          "Planilla corporativa (1120, 1065)",
          "Planilla personal (1040, 1040-PR)",
          "Impuesto sobre ventas y uso",
          "Extensiones y enmiendas"
        ],
        cta: {
          text: "Solicitar Cotización",
          action: "openModal:impuestos"
        }
      },
      {
        id: "consultoria",
        icon: "🏢",
        title: "Consultoría Financiera",
        description: "Asesoría estratégica para tomar decisiones inteligentes que impulsen el crecimiento.",
        features: [
          "Análisis de rentabilidad",
          "Presupuestos y proyecciones",
          "Evaluación de inversiones",
          "Financiamiento y crédito"
        ],
        cta: {
          text: "Agendar Consulta",
          action: "openModal:consultoria"
        }
      },
      {
        id: "incorporacion",
        icon: "🚀",
        title: "Incorporación de Empresas",
        description: "Te ayudamos a establecer tu negocio correctamente desde el día uno.",
        features: [
          "Registro de LLC, Corp, Partnership",
          "EIN y permisos",
          "Setup contable inicial",
          "Asesoría en estructura fiscal"
        ],
        cta: {
          text: "Comenzar Ahora",
          action: "openModal:incorporacion"
        }
      }
    ]
  },

  // ==================== CÓMO FUNCIONA ====================
  howItWorks: {
    title: "Cómo Trabajamos Contigo",
    subtitle: "Proceso simple y transparente en 4 pasos",
    steps: [
      {
        number: "01",
        title: "Consulta Inicial Gratuita",
        description: "Conversamos sobre tu negocio, necesidades contables y objetivos financieros. Sin compromiso.",
        icon: "💬"
      },
      {
        number: "02",
        title: "Propuesta Personalizada",
        description: "Diseñamos un plan de servicios y pricing transparente adaptado a tu situación específica.",
        icon: "📋"
      },
      {
        number: "03",
        title: "Onboarding Eficiente",
        description: "Configuramos tu sistema contable, migramos data histórica y te capacitamos en nuestras herramientas.",
        icon: "⚙️"
      },
      {
        number: "04",
        title: "Soporte Continuo",
        description: "Servicios mensuales recurrentes con reportes, reuniones de revisión y acceso directo a tu contador.",
        icon: "🤝"
      }
    ]
  },

  // ==================== PRICING ====================
  pricing: {
    title: "Planes Flexibles para Cada Negocio",
    subtitle: "Sin costos ocultos. Cancela cuando quieras.",
    plans: [
      {
        name: "Starter",
        subtitle: "Para freelancers y solopreneurs",
        price: "$199",
        period: "/mes",
        description: "Lo esencial para mantener tus finanzas en orden",
        features: [
          "Contabilidad básica mensual",
          "Estados financieros (P&L, Balance)",
          "Preparación de planilla personal",
          "Declaración de impuestos anual",
          "Soporte por email",
          "1 reunión de revisión al año"
        ],
        cta: "Comenzar Ahora",
        popular: false
      },
      {
        name: "Professional",
        subtitle: "Para pequeñas empresas en crecimiento",
        price: "$499",
        period: "/mes",
        description: "Todo lo que necesitas para escalar con confianza",
        features: [
          "Todo en Starter, más:",
          "Procesamiento de nómina (hasta 10 empleados)",
          "Planificación tributaria trimestral",
          "Conciliación bancaria ilimitada",
          "Dashboard financiero en tiempo real",
          "Soporte prioritario por teléfono",
          "4 reuniones de revisión al año",
          "Acceso a software contable premium"
        ],
        cta: "Plan Más Popular",
        popular: true,
        highlight: "Más Elegido"
      },
      {
        name: "Enterprise",
        subtitle: "Para empresas establecidas",
        price: "Personalizado",
        period: "",
        description: "Solución completa con CFO virtual incluido",
        features: [
          "Todo en Professional, más:",
          "Nómina ilimitada",
          "CFO virtual (consultoría estratégica)",
          "Análisis financiero avanzado",
          "Auditoría interna",
          "Multi-entidades y consolidación",
          "Soporte dedicado 24/7",
          "Reuniones mensuales ejecutivas",
          "Implementación de ERP/Software"
        ],
        cta: "Contactar Ventas",
        popular: false
      }
    ],
    note: "Todos los planes incluyen preparación de impuestos anual y cumplimiento con Hacienda. Precios + IVU."
  },

  // ==================== TESTIMONIOS ====================
  testimonials: {
    title: "Lo Que Dicen Nuestros Clientes",
    subtitle: "Historias reales de negocios que transformamos",
    items: [
      {
        name: "Carlos Méndez",
        role: "Dueño de Café Boricua",
        company: "Restaurante en Ponce",
        image: "https://i.pravatar.cc/150?img=12",
        rating: 5,
        text: "FastAccounting nos ayudó a organizar nuestras finanzas completamente. Antes era un desastre, ahora tenemos reportes claros cada mes y hemos ahorrado miles en impuestos con su planificación estratégica. ¡Son increíbles!",
        highlight: "Ahorro de $15K en impuestos"
      },
      {
        name: "María Torres",
        role: "CEO",
        company: "TechSolutions PR",
        image: "https://i.pravatar.cc/150?img=45",
        rating: 5,
        text: "Como startup tecnológica, necesitábamos contadores que entendieran nuestro modelo de negocio. El equipo de FastAccounting no solo maneja nuestra contabilidad, sino que nos asesora estratégicamente para escalar de forma inteligente.",
        highlight: "Crecimiento del 200%"
      },
      {
        name: "José Rivera",
        role: "Contractor",
        company: "Rivera Construction LLC",
        image: "https://i.pravatar.cc/150?img=33",
        rating: 5,
        text: "Trabajar en construcción significa muchas facturas, nómina variable y equipo. FastAccounting maneja todo sin problemas. Su dashboard me permite ver mi cash flow en tiempo real desde mi celular. Súper profesionales.",
        highlight: "100% cumplimiento fiscal"
      },
      {
        name: "Ana Rodríguez",
        role: "Dentista",
        company: "Clínica Dental Sonrisas",
        image: "https://i.pravatar.cc/150?img=20",
        rating: 5,
        text: "Me quitaron un peso enorme de encima. Ya no me preocupo por planillas, impuestos ni reportes. Ellos se encargan de todo y me explican mis números en términos simples. Puedo enfocarme 100% en mis pacientes.",
        highlight: "Paz mental total"
      }
    ]
  },

  // ==================== FAQ ====================
  faq: {
    title: "Preguntas Frecuentes",
    subtitle: "Todo lo que necesitas saber sobre nuestros servicios",
    items: [
      {
        question: "¿Cuánto cuestan sus servicios?",
        answer: "Nuestros planes comienzan desde $199/mes para freelancers hasta soluciones personalizadas enterprise. El precio depende del tamaño de tu negocio, volumen de transacciones y servicios requeridos. Te damos una cotización transparente en la consulta inicial gratuita."
      },
      {
        question: "¿Trabajan con todo tipo de negocios?",
        answer: "Sí, tenemos experiencia en múltiples industrias: retail, restaurantes, construcción, servicios profesionales (médicos, abogados, dentistas), tecnología, ecommerce y más. Cada industria tiene sus particularidades y las conocemos bien."
      },
      {
        question: "¿Qué necesito para empezar?",
        answer: "Solo tus estados bancarios, facturas recientes y acceso a tus cuentas. Si vienes de otro contador, manejamos toda la transición. Si estás empezando desde cero, te guiamos paso a paso en el setup inicial."
      },
      {
        question: "¿Debo ir a su oficina?",
        answer: "No necesariamente. Trabajamos 90% remoto con comunicación por email, videollamadas y nuestro portal online. Pero si prefieres reuniones presenciales en San Juan, también las ofrecemos."
      },
      {
        question: "¿Qué software contable usan?",
        answer: "Trabajamos principalmente con QuickBooks Online y Xero, las plataformas líderes. Si usas otro software, podemos adaptarnos. También te damos acceso completo a tu dashboard financiero en tiempo real."
      },
      {
        question: "¿Puedo cambiar de plan después?",
        answer: "¡Absolutamente! A medida que tu negocio crece, tus necesidades cambian. Puedes upgrade o downgrade tu plan en cualquier momento sin penalidades. Queremos ser tu socio a largo plazo."
      },
      {
        question: "¿Qué pasa si Hacienda me audita?",
        answer: "Te representamos y defendemos. Si surgen preguntas de Hacienda, manejamos toda la comunicación y documentación. Tenemos un historial impecable en auditorías porque todo lo hacemos correctamente desde el principio."
      },
      {
        question: "¿Ofrecen garantía?",
        answer: "Sí. Si no estás satisfecho en los primeros 30 días, te devolvemos tu dinero completo, sin preguntas. Además, garantizamos la precisión de todas nuestras declaraciones de impuestos."
      }
    ]
  },

  // ==================== CTA INTERMEDIO ====================
  ctaIntermediate: {
    title: "¿Listo para Simplificar tu Contabilidad?",
    subtitle: "Agenda una consulta gratuita de 30 minutos. Hablemos de cómo podemos ayudar a tu negocio a crecer.",
    cta: {
      text: "Agendar Consulta Gratis",
      action: "openModal",
      icon: "📅"
    },
    features: [
      "✓ Sin compromiso",
      "✓ Cotización transparente",
      "✓ Respuesta en 24 horas"
    ],
    background: "accent"
  },

  // ==================== MAPA ====================
  map: {
    title: "Visítanos en San Juan",
    subtitle: "O comunícate por teléfono, email o WhatsApp",
    embedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3784.8277581234567!2d-66.105721!3d18.465299!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTjCsDI3JzU1LjEiTiA2NsKwMDYnMjAuNiJX!5e0!3m2!1sen!2spr!4v1234567890",
    showContactInfo: true
  },

  // ==================== CTA FINAL ====================
  ctaFinal: {
    title: "Tu Éxito Financiero Comienza Aquí",
    subtitle: "Únete a más de 500 negocios en Puerto Rico que confían en FastAccountingPR para su contabilidad",
    cta: {
      primary: {
        text: "Comenzar Ahora - Es Gratis",
        action: "openModal",
        icon: "🚀"
      },
      secondary: {
        text: "📞 (787) 555-0000",
        href: "tel:7875550000"
      }
    }
  },

  // ==================== FOOTER ====================
  footer: {
    columns: [
      {
        title: "Servicios",
        links: [
          { label: "Contabilidad Mensual", href: "#services" },
          { label: "Planillas y Nómina", href: "#services" },
          { label: "Declaraciones de Impuestos", href: "#services" },
          { label: "Consultoría Financiera", href: "#services" },
          { label: "Incorporación", href: "#services" }
        ]
      },
      {
        title: "Recursos",
        links: [
          { label: "Blog Contable", href: "/blog" },
          { label: "Calculadora de Impuestos", href: "/calculadora" },
          { label: "Guías Gratis", href: "/recursos" },
          { label: "Preguntas Frecuentes", href: "#faq" }
        ]
      },
      {
        title: "Empresa",
        links: [
          { label: "Sobre Nosotros", href: "/sobre" },
          { label: "Nuestro Equipo", href: "/equipo" },
          { label: "Careers", href: "/careers" },
          { label: "Privacidad", href: "/privacidad" },
          { label: "Términos", href: "/terminos" }
        ]
      }
    ],
    bottomText: "© 2024 FastAccountingPR. Todos los derechos reservados. | CPA Firm License #12345",
    showSocials: true
  },

  // ==================== CONFIGURACIÓN DEL FUNNEL ====================
  funnel: {
    title: "Tu Socio Estratégico en Contabilidad",
    description: "Más de 10 años ayudando a empresas en PR con servicios contables profesionales, planificación tributaria estratégica y cumplimiento total con Hacienda.",
    logo: "/img/contabilidad/logo.png",
    images: [
      { src: "/img/contabilidad/banner1.jpg", alt: "Servicios Contables FastAccountingPR" },
      { src: "/img/contabilidad/banner2.jpg", alt: "Equipo de Contadores Profesionales" }
    ],
    socialProof: "Más de 500 empresas confían en nosotros para su contabilidad",
    ctaText: "Agendar Consulta Gratis",
    modalContext: "consulta contable gratuita"
  }
};

export default landingConfig;

/**
 * NOTAS DE USO:
 * 
 * 1. Para activar esta config:
 *    - Copia todo el contenido
 *    - Pega en src/config/landingConfig.ts
 *    - Guarda y refresca
 * 
 * 2. Colores del branding:
 *    - Azul corporativo (#0d47a1) - Confianza y profesionalismo
 *    - Verde esmeralda (#00897b) - Crecimiento y finanzas saludables
 *    - Toques de blanco/gris - Claridad y transparencia
 * 
 * 3. Imágenes requeridas en /public/img/contabilidad/:
 *    - logo.png (circular, 200x200px)
 *    - banner1.jpg (1200x400px)
 *    - banner2.jpg (1200x400px)
 *    - hero.jpg (1920x1080px)
 * 
 * 4. Para personalizar:
 *    - Ajusta los precios en la sección "pricing"
 *    - Modifica testimonios con datos reales
 *    - Actualiza estadísticas según tu negocio
 *    - Cambia ubicación en el mapa
 */
