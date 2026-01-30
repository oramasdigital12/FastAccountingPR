/**
 * CONFIGURACIÓN COMPLETA - GYM / FITNESS
 * 
 * INSTRUCCIONES PARA USAR:
 * 1. Copia TODO este archivo
 * 2. Pega en: src/config/landingConfig.ts (reemplaza todo)
 * 3. Al final, asegúrate que diga: export default landingConfig;
 * 4. Guarda y refresca el navegador
 * 
 * IMÁGENES NECESARIAS (Generar con IA):
 * - /public/img/gym-logo.jpg (Logo del gym)
 * - /public/img/gym-hero.jpg (Persona entrenando, motivacional)
 * - /public/img/gym-weights.jpg (Área de pesas)
 * - /public/img/gym-cardio.jpg (Área de cardio)
 * - /public/img/gym-classes.jpg (Clase grupal)
 * - /public/img/gym-interior.jpg (Interior moderno del gym)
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
    name: "PowerFit Gym",
    tagline: "Transforma tu Cuerpo, Transforma tu Vida",
    industry: "fitness",
    phone: "7879990000",
    email: "info@powerfitgym.com",
    whatsapp: "7879990000",
    location: {
      text: "Condado, San Juan, PR",
      mapsUrl: "https://maps.app.goo.gl/RdWtajo13S1nbTvs6"
    },
    social: {
      instagram: "https://www.instagram.com/powerfitgym",
      facebook: "https://www.facebook.com/powerfitgym",
      youtube: "https://www.youtube.com/@powerfitgym"
    }
  },

  // ==================== TEMA - COLORES GYM ====================
  theme: {
    colors: {
      primary: "#0d47a1",      // Azul intenso energético
      secondary: "#1976d2",    // Azul vibrante
      accent: "#00e676",       // Verde neón fitness
      background: "#ffffff",
      surface: "#f5f5f5",
      text: "#1a1a1a",
      textSecondary: "#666666",
      success: "#00e676",
      warning: "#ff9800",
      error: "#ef4444"
    },
    fonts: {
      heading: "'Montserrat', 'Arial Black', sans-serif",
      body: "'Roboto', 'Arial', sans-serif"
    }
  },

  // ==================== SECCIONES ACTIVAS ====================
  sections: {
    order: [
      "header",
      "hero",
      "stats",
      "services",
      "whyChooseUs",
      "testimonials",
      "gallery",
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
      gallery: true,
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
      src: "/img/gym/logo.jpg",
      alt: "PowerFit Gym"
    },
    navigation: {
      enabled: true,
      links: [
        { text: "Inicio", href: "#hero" },
        { text: "Clases", href: "#servicios" },
        { text: "Planes", href: "#pricing" },
        { text: "Contacto", href: "#contacto" }
      ]
    },
    cta: {
      enabled: true,
      text: "Clase Gratis",
      action: "openModal"
    },
    sticky: true,
    transparent: false
  },

  // ==================== HERO ====================
  hero: {
    badge: {
      enabled: true,
      icon: "💪",
      text: "Tu Mejor Versión Te Espera"
    },
    title: {
      main: "Alcanza tus Metas",
      highlight: "Con PowerFit Gym",
      highlightColor: "gradient"
    },
    subtitle: "Entrenamientos personalizados, equipamiento de última generación y entrenadores certificados para ayudarte a lograr el cuerpo que siempre soñaste. ¡Tu transformación empieza hoy!",
    cta: {
      primary: {
        text: "Clase Gratis",
        icon: "🎯",
        action: "openModal",
        style: "solid"
      },
      secondary: {
        text: "Ver Planes",
        action: "scroll:#pricing",
        style: "outline"
      }
    },
    background: {
      type: "gradient",
      gradient: "linear-gradient(135deg, #0d47a1 0%, #01579b 100%)"
    },
    socialProof: {
      enabled: true,
      text: "Únete a más de 1,000 miembros activos",
      icon: "💪"
    }
  },

  // ==================== STATS ====================
  stats: {
    items: [
      {
        value: "5+",
        label: "Años Transformando Vidas",
        icon: "📅"
      },
      {
        value: "1K+",
        label: "Miembros Activos",
        icon: "👥"
      },
      {
        value: "98%",
        label: "Satisfacción",
        icon: "⭐"
      }
    ]
  },

  // ==================== SERVICIOS (CLASES) ====================
  services: {
    id: "servicios",
    badge: {
      enabled: true,
      text: "Nuestras Clases"
    },
    title: "Programas de",
    subtitle: "Entrenamiento",
    description: "Clases diseñadas para todos los niveles, desde principiantes hasta atletas avanzados.",
    items: [
      {
        id: "fuerza",
        icon: "🏋️",
        title: "Entrenamiento de Fuerza",
        description: "Construye músculo, aumenta tu fuerza y mejora tu metabolismo con programas personalizados.",
        features: [
          "Pesas libres y máquinas",
          "Entrenamiento funcional",
          "Plan personalizado",
          "Seguimiento semanal"
        ],
        badge: "Más Popular",
        cta: {
          text: "Empezar Ahora",
          action: "openModal:fuerza"
        }
      },
      {
        id: "cardio",
        icon: "🏃",
        title: "Cardio & Resistencia",
        description: "Quema calorías, mejora tu resistencia cardiovascular y alcanza tu peso ideal.",
        features: [
          "HIIT y cardio intenso",
          "Spinning y ciclismo",
          "Running personalizado",
          "Monitor de progreso"
        ],
        cta: {
          text: "Empezar Ahora",
          action: "openModal:cardio"
        }
      },
      {
        id: "grupal",
        icon: "👥",
        title: "Clases Grupales",
        description: "Entrena con energía en grupo. Yoga, Zumba, CrossFit, Spinning y más.",
        features: [
          "Yoga y Pilates",
          "Zumba y baile fitness",
          "CrossFit y funcional",
          "Spinning grupal"
        ],
        cta: {
          text: "Ver Horarios",
          action: "openModal:grupal"
        }
      }
    ]
  },

  // ==================== POR QUÉ ELEGIRNOS ====================
  whyChooseUs: {
    badge: {
      enabled: true,
      text: "¿Por qué PowerFit?"
    },
    title: "La Mejor Opción",
    subtitle: "para tu Transformación",
    description: "Más que un gym, somos una comunidad comprometida con tu éxito fitness.",
    items: [
      {
        icon: "🏆",
        title: "Entrenadores Certificados",
        description: "Profesionales con certificación internacional y años de experiencia transformando vidas."
      },
      {
        icon: "⚡",
        title: "Equipamiento Moderno",
        description: "Máquinas de última generación, pesas, cardio y área funcional completa."
      },
      {
        icon: "🎯",
        title: "Planes Personalizados",
        description: "Rutinas adaptadas a tu nivel, objetivos y disponibilidad de tiempo."
      },
      {
        icon: "📱",
        title: "App Exclusiva",
        description: "Seguimiento de progreso, rutinas en video y nutrición en tu celular."
      },
      {
        icon: "🕐",
        title: "Horario Flexible",
        description: "Abierto 5AM-11PM todos los días. Entrena cuando mejor te convenga."
      },
      {
        icon: "💪",
        title: "Resultados Garantizados",
        description: "Programa de 90 días con resultados visibles o te devolvemos tu dinero."
      }
    ]
  },

  // ==================== CÓMO FUNCIONA ====================
  howItWorks: {
    badge: {
      enabled: true,
      text: "Proceso"
    },
    title: "Tu Transformación",
    subtitle: "en 4 Pasos",
    description: "Nuestro método probado para que logres tus metas fitness.",
    layout: "timeline",
    items: [
      {
        step: 1,
        icon: "📞",
        title: "Agenda tu Clase Gratis",
        description: "Primera clase sin costo ni compromiso. Conoce nuestras instalaciones y entrenadores."
      },
      {
        step: 2,
        icon: "📋",
        title: "Evaluación Inicial",
        description: "Medimos tu composición corporal, fuerza y resistencia para crear tu plan."
      },
      {
        step: 3,
        icon: "🎯",
        title: "Plan Personalizado",
        description: "Creamos tu rutina de ejercicios y plan nutricional adaptado a tus metas."
      },
      {
        step: 4,
        icon: "💪",
        title: "Entrena y Transforma",
        description: "Seguimiento constante, ajustes según progreso y apoyo de tu entrenador."
      }
    ]
  },

  // ==================== PRICING ====================
  pricing: {
    badge: {
      enabled: true,
      text: "Planes"
    },
    title: "Membresías",
    subtitle: "sin Letra Pequeña",
    description: "Planes flexibles y transparentes. Sin cargos ocultos ni permanencias forzadas.",
    items: [
      {
        id: "basico",
        name: "Básico",
        description: "Ideal para empezar",
        price: "$29.99",
        period: "/mes",
        featured: false,
        features: [
          "Acceso ilimitado al gym",
          "Área de pesas y cardio",
          "1 clase grupal por semana",
          "App de seguimiento",
          "Casillero personal"
        ],
        cta: {
          text: "Comenzar",
          action: "openModal:basico"
        }
      },
      {
        id: "premium",
        name: "Premium",
        description: "El más elegido",
        price: "$49.99",
        period: "/mes",
        featured: true,
        features: [
          "Todo del plan Básico",
          "Clases grupales ilimitadas",
          "2 sesiones con entrenador/mes",
          "Plan nutricional incluido",
          "Acceso prioritario",
          "Toalla y bebida gratis"
        ],
        cta: {
          text: "Más Popular",
          action: "openModal:premium"
        }
      },
      {
        id: "vip",
        name: "VIP Elite",
        description: "Máximos resultados",
        price: "$79.99",
        period: "/mes",
        featured: false,
        features: [
          "Todo del plan Premium",
          "Entrenador personal dedicado",
          "8 sesiones personalizadas/mes",
          "Seguimiento nutricional semanal",
          "Acceso 24/7 al gym",
          "Invita a un amigo gratis"
        ],
        cta: {
          text: "Transformarse",
          action: "openModal:vip"
        }
      }
    ]
  },

  // ==================== TESTIMONIOS ====================
  testimonials: {
    badge: {
      enabled: true,
      text: "Transformaciones"
    },
    title: "Historias de",
    subtitle: "Éxito Reales",
    items: [
      {
        id: 1,
        name: "Carlos Rodríguez",
        role: "Miembro VIP",
        location: "San Juan, PR",
        avatar: "C",
        rating: 5,
        text: "Perdí 30 libras en 4 meses con PowerFit. Los entrenadores son increíbles, siempre motivándote y ajustando tu plan. El ambiente es super positivo y las instalaciones de primera.",
        date: "Enero 2026"
      },
      {
        id: 2,
        name: "María Santiago",
        role: "Miembro Premium",
        location: "Guaynabo, PR",
        avatar: "M",
        rating: 5,
        text: "Después de 2 hijos, recuperé mi figura y hasta mejoré mi fuerza. Las clases grupales son mi favoritas, especialmente Zumba. ¡Me encanta venir a entrenar!",
        date: "Diciembre 2025"
      },
      {
        id: 3,
        name: "José Pérez",
        role: "Miembro Básico",
        location: "Carolina, PR",
        avatar: "J",
        rating: 5,
        text: "Gané 15 libras de músculo en 6 meses. El equipamiento es de lo mejor que he visto en PR. Mi entrenador Luis es un crack, me ha ayudado muchísimo con la técnica.",
        date: "Noviembre 2025"
      }
    ]
  },

  // ==================== GALERÍA ====================
  gallery: {
    badge: {
      enabled: true,
      text: "Instalaciones"
    },
    title: "Nuestro",
    subtitle: "Gym",
    description: "Equipamiento de última generación en un ambiente motivador.",
    columns: 3,
    items: [
      {
        id: 1,
        src: "/img/gym/banner1.jpg",
        alt: "Área de Pesas PowerFit",
        caption: "Zona de Pesas Completa"
      },
      {
        id: 2,
        src: "/img/gym/banner2.jpg",
        alt: "Clases Grupales Energéticas",
        caption: "Clases con Entrenadores Expertos"
      },
      {
        id: 3,
        src: "/img/gym/banner3.jpg",
        alt: "Zona de Cardio Moderna",
        caption: "Equipamiento Cardiovascular Premium"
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
    items: [
      {
        id: 1,
        question: "¿La clase gratis tiene algún compromiso?",
        answer: "¡Para nada! La primera clase es completamente gratis y sin ningún compromiso. Queremos que conozcas nuestras instalaciones, entrenadores y ambiente antes de decidir."
      },
      {
        id: 2,
        question: "¿Necesito experiencia previa?",
        answer: "No se necesita experiencia. Tenemos programas para todos los niveles, desde personas que nunca han entrenado hasta atletas avanzados. Tu entrenador adaptará todo a tu nivel."
      },
      {
        id: 3,
        question: "¿Tienen duchas y vestuarios?",
        answer: "Sí, contamos con vestuarios amplios, duchas, casilleros y área de toallas. Todo limpio y bien mantenido."
      },
      {
        id: 4,
        question: "¿Cuál es el horario?",
        answer: "Lunes a Viernes: 5AM-11PM | Sábados: 6AM-8PM | Domingos: 7AM-6PM. Miembros VIP tienen acceso 24/7."
      },
      {
        id: 5,
        question: "¿Puedo cancelar mi membresía?",
        answer: "Sí, nuestras membresías son mensuales sin permanencia forzada. Puedes cancelar con 30 días de anticipación sin penalidad."
      },
      {
        id: 6,
        question: "¿Tienen estacionamiento?",
        answer: "Sí, tenemos estacionamiento gratuito para todos nuestros miembros con más de 50 espacios disponibles."
      }
    ]
  },

  // ==================== CTA INTERMEDIO ====================
  ctaIntermediate: {
    id: "contacto",
    style: "banner",
    background: {
      type: "gradient",
      gradient: "linear-gradient(135deg, #0d47a1 0%, #01579b 100%)"
    },
    title: "¿Listo para Transformarte?",
    subtitle: "Empieza Hoy Mismo",
    description: "Primera clase GRATIS para que compruebes por ti mismo por qué somos el #1 en PR.",
    cta: {
      text: "Agendar Clase Gratis",
      icon: "💪",
      action: "openModal",
      style: "solid"
    },
    features: [
      "Sin compromiso",
      "Evaluación incluida",
      "Conoce a tu entrenador"
    ]
  },

  // ==================== CTA FINAL ====================
  ctaFinal: {
    title: "Tu Transformación Empieza HOY",
    subtitle: "No lo Dejes para Mañana",
    description: "Únete a PowerFit Gym y descubre por qué más de 1,000 personas confían en nosotros para alcanzar sus metas fitness.",
    cta: {
      primary: {
        text: "Clase Gratis por WhatsApp",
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
      { icon: "⭐", text: "4.8/5 Google" },
      { icon: "🏆", text: "5+ Años" },
      { icon: "👥", text: "1000+ Miembros" }
    ]
  },

  // ==================== FOOTER ====================
  footer: {
    logo: {
      type: "image",
      src: "/img/gym/ISOTIPO VERS BLANCO.png",
      alt: "PowerFit Gym"
    },
    tagline: "Transforma tu cuerpo, transforma tu vida | Condado, Puerto Rico",
    sections: [
      {
        title: "Clases",
        links: [
          { text: "Fuerza", href: "#servicios" },
          { text: "Cardio", href: "#servicios" },
          { text: "Grupales", href: "#servicios" },
          { text: "Personal Training", href: "#servicios" }
        ]
      },
      {
        title: "Información",
        links: [
          { text: "Planes", href: "#pricing" },
          { text: "Clase Gratis", href: "#contacto" },
          { text: "Horarios", href: "#horarios" },
          { text: "Instalaciones", href: "#galeria" }
        ]
      },
      {
        title: "Horario",
        links: [
          { text: "Lun-Vie: 5AM-11PM", href: "#" },
          { text: "Sábado: 6AM-8PM", href: "#" },
          { text: "Domingo: 7AM-6PM", href: "#" }
        ]
      }
    ],
    contact: {
      enabled: true,
      title: "Contacto",
      items: [
        { icon: "📧", text: "info@powerfitgym.com", href: "mailto:info@powerfitgym.com" },
        { icon: "📞", text: "(787) 999-0000", href: "tel:7879990000" },
        { icon: "📍", text: "Av. Ashford, Condado, San Juan", href: "#" }
      ]
    },
    social: {
      enabled: true,
      links: [
        { platform: "instagram", url: "https://www.instagram.com/powerfitgym", icon: "instagram" },
        { platform: "facebook", url: "https://www.facebook.com/powerfitgym", icon: "facebook" },
        { platform: "youtube", url: "https://www.youtube.com/@powerfitgym", icon: "youtube" }
      ]
    },
    bottom: {
      copyright: "© 2026 PowerFit Gym. Todos los derechos reservados.",
      links: [
        { text: "Privacidad", href: "/privacidad" },
        { text: "Términos", href: "/terminos" }
      ]
    },
    background: "dark"
  },

  // ==================== FUNNEL CONFIGURATION ====================
  funnel: {
    title: "Transforma tu Cuerpo Hoy",
    description: "Entrenamientos personalizados, equipamiento de última generación y entrenadores certificados. Primera clase GRATIS sin compromiso.",
    logo: "/img/gym/logo.jpg",
    images: [
      { src: "/img/gym/banner1.jpg", alt: "Área de Pesas PowerFit Gym" },
      { src: "/img/gym/banner2.jpg", alt: "Clases Grupales Motivadoras" }
    ],
    socialProof: "Más de 1,000 miembros transformando sus vidas",
    ctaText: "Agendar Clase Gratis",
    modalContext: "clase gratis de prueba"
  }
};

export default landingConfig;

/**
 * ========================================
 * INSTRUCCIONES DE INSTALACIÓN
 * ========================================
 * 
 * PASO 1: Copiar Configuración
 * -----------------------------
 * 1. Selecciona TODO el contenido de este archivo (Ctrl + A)
 * 2. Copia (Ctrl + C)
 * 3. Abre: src/config/landingConfig.ts
 * 4. Selecciona todo (Ctrl + A)
 * 5. Pega (Ctrl + V)
 * 6. Guarda (Ctrl + S)
 * 
 * PASO 2: Imágenes (Ya generadas con IA)
 * ---------------------------------------
 * Las imágenes ya están en:
 * - /public/img/gym/logo.jpg
 * - /public/img/gym/banner1.jpg (Área de pesas)
 * - /public/img/gym/banner2.jpg (Clases grupales)
 * - /public/img/gym/banner3.jpg (Zona cardio)
 * 
 * PASO 3: Refrescar
 * -----------------
 * 1. Refresca el navegador (Ctrl + F5)
 * 2. Visita: http://localhost:5173/
 * 3. Visita funnel: http://localhost:5173/funnel1
 * 
 * ¡LISTO! Tu landing y funnel de gym están funcionando.
 * 
 * ========================================
 * QUÉ CAMBIA AUTOMÁTICAMENTE
 * ========================================
 * 
 * ✅ Landing Page (/)
 *    - Header con logo de gym
 *    - Hero: "Alcanza tus Metas"
 *    - Colores: Azul + Verde neón
 *    - Servicios: Fuerza, Cardio, Grupales
 *    - Pricing: 3 planes de membresía
 *    - Testimonios de transformaciones
 *    - Galería del gym
 *    - FAQ sobre membresías
 * 
 * ✅ Funnel (/funnel1)
 *    - Colores del gym (azul + verde)
 *    - Imágenes del gym
 *    - Texto: "Transforma tu Cuerpo"
 *    - CTA: "Agendar Clase Gratis"
 *    - Todo sincronizado automáticamente
 * 
 * ========================================
 * PERSONALIZACIÓN RÁPIDA
 * ========================================
 * 
 * Cambia estos valores en este archivo:
 * 
 * 1. Nombre del gym:
 *    business.name = "Tu Gym"
 * 
 * 2. Teléfono:
 *    business.phone = "tu teléfono"
 * 
 * 3. Precios:
 *    pricing.items[0].price = "$XX.XX"
 * 
 * 4. Horarios:
 *    footer.sections (sección Horario)
 * 
 * ========================================
 */

/**
 * NOTAS DE USO:
 * 
 * 1. Para activar esta config:
 *    - Copia todo el contenido
 *    - Pega en src/config/landingConfig.ts
 *    - Guarda (Ctrl + S)
 *    - Refresca navegador (Ctrl + F5)
 * 
 * 2. Rutas de acceso:
 *    - Landing: http://localhost:5173/
 *    - Funnel: http://localhost:5173/funnel1
 * 
 * 3. Imágenes a generar con IA:
 *    Prompts sugeridos:
 *    - Logo: "Modern gym logo, blue and green neon colors, fitness, strength"
 *    - Hero: "Person training gym, motivational, energetic, modern facility"
 *    - Weights: "Weight training area, modern gym equipment, blue lighting"
 *    - Classes: "Group fitness class, energetic atmosphere, people training together"
 * 
 * 4. Personalización rápida:
 *    - Nombre: business.name
 *    - Teléfono: business.phone
 *    - Colores: theme.colors
 *    - Precios: pricing.items
 */
