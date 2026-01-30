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
  footer: any;
  funnel?: any;
}

/**
 * ========================================
 * CONFIGURACIÓN: DR. CARLOS RIVERA ORTOPEDIA
 * Nicho: Especialista Médico - Ortopedia y Medicina Deportiva
 * ========================================
 * 
 * Landing page optimizada para conversión de un especialista en ortopedia.
 * Diseñada para generar citas rápidas con branding médico profesional y moderno.
 * 
 * ESTRATEGIA DE MARKETING:
 * - Enfoque en dolor/problema → solución rápida
 * - Social proof fuerte (testimonios + estadísticas)
 * - CTAs directos y urgentes
 * - Autoridad médica (credenciales, experiencia)
 * - Proceso claro y simple para agendar
 */

const doctorConfig: LandingConfig = {
  // ==================== INFORMACIÓN DEL NEGOCIO ====================
  business: {
    name: "Dr. Carlos Rivera",
    tagline: "Especialista en Ortopedia y Medicina Deportiva",
    email: "citas@drcarlosrivera.com",
    phone: "7877654321",
    whatsapp: "17877654321",
    address: "Centro Médico Plaza Las Américas, Suite 402, San Juan, PR 00918",
    hours: "Lun-Vie: 8:00 AM - 5:00 PM | Sáb: 9:00 AM - 1:00 PM",
    industry: "salud",
    location: {
      text: "San Juan, Puerto Rico",
      mapsUrl: "https://maps.app.goo.gl/RdWtajo13S1nbTvs6"
    },
    social: {
      instagram: "https://www.instagram.com/drcarlosriverapr",
      facebook: "https://www.facebook.com/drcarlosriverapr"
    }
  },

  // ==================== TEMA Y COLORES ====================
  theme: {
    colors: {
      primary: "#0066CC",        // Azul médico profesional - Confianza
      secondary: "#00A8A8",      // Verde azulado - Salud y renovación
      accent: "#FF6B35",         // Naranja coral - Acción y energía
      background: "#FFFFFF",     // Blanco puro - Limpieza
      text: "#1a1a1a",          // Negro suave
      textSecondary: "#5a5a5a"  // Gris
    },
    fonts: {
      heading: "'Montserrat', sans-serif",  // Profesional y moderno
      body: "'Open Sans', sans-serif"       // Legible y limpio
    }
  },

  // ==================== HEADER/NAVEGACIÓN ====================
  header: {
    logo: {
      type: "image",
      src: "/img/doctor/logo.png",
      alt: "Dr. Carlos Rivera - Ortopedia"
    },
    navigation: {
      enabled: true,
      links: [
        { text: "Inicio", href: "#hero" },
        { text: "Especialidades", href: "#services" },
        { text: "Sobre Mí", href: "#whyChooseUs" },
        { text: "Testimonios", href: "#testimonials" },
        { text: "Contacto", href: "#ctaFinal" }
      ]
    },
    cta: {
      enabled: true,
      text: "📞 Llamar Ahora",
      action: "call",
      href: "tel:7877654321"
    },
    social: {
      enabled: true,
      links: [
        { platform: "instagram", url: "https://www.instagram.com/drcarlosriverapr" },
        { platform: "facebook", url: "https://www.facebook.com/drcarlosriverapr" }
      ]
    }
  },

  // ==================== HERO SECTION ====================
  hero: {
    badge: {
      enabled: true,
      text: "✓ Board Certified | +15 Años de Experiencia"
    },
    title: {
      main: "Recupera Tu Movilidad,",
      highlight: "Sin Dolor"
    },
    subtitle: "Especialista en tratamientos ortopédicos avanzados, cirugía mínimamente invasiva y rehabilitación deportiva. Primera consulta disponible en 48 horas.",
    background: {
      type: "image",
      image: {
        src: "/img/doctor/hero.jpg",
        alt: "Dr. Carlos Rivera atendiendo paciente"
      },
      gradient: "linear-gradient(135deg, rgba(0, 102, 204, 0.92) 0%, rgba(0, 168, 168, 0.88) 100%)"
    },
    cta: [
      {
        text: "Agendar Consulta",
        action: "openModal",
        style: "primary"
      },
      {
        text: "📞 (787) 765-4321",
        href: "tel:7877654321",
        style: "secondary"
      }
    ],
    features: [
      { icon: "⚡", text: "Citas en 48 horas" },
      { icon: "🏥", text: "Tecnología de punta" },
      { icon: "✅", text: "Todos los seguros" }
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
        value: "8,500+",
        label: "Pacientes Tratados",
        icon: "👨‍⚕️"
      },
      {
        value: "2,100+",
        label: "Cirugías Exitosas",
        icon: "⚕️"
      },
      {
        value: "98%",
        label: "Tasa de Satisfacción",
        icon: "⭐"
      }
    ]
  },

  // ==================== SOBRE EL DOCTOR ====================
  whyChooseUs: {
    title: "¿Por Qué Elegir al Dr. Rivera?",
    subtitle: "Experiencia, tecnología y resultados comprobados",
    reasons: [
      {
        icon: "🎓",
        title: "Formación de Élite",
        description: "MD de Johns Hopkins University. Fellowship en Cirugía Ortopédica y Medicina Deportiva en Hospital for Special Surgery, NYC. Board Certified."
      },
      {
        icon: "🔬",
        title: "Tecnología de Última Generación",
        description: "Cirugía artroscópica mínimamente invasiva, tratamientos con células madre, PRP (plasma rico en plaquetas) y terapias regenerativas avanzadas."
      },
      {
        icon: "🏅",
        title: "Médico de Atletas Profesionales",
        description: "Consultor médico de equipos deportivos profesionales. Especializado en lesiones deportivas de alto rendimiento."
      },
      {
        icon: "💼",
        title: "Aceptamos Todos los Seguros",
        description: "Triple-S, MMM, Plan de Salud Menonita, First Medical, Medicare, y más. También ofrecemos planes de pago flexibles."
      },
      {
        icon: "🕐",
        title: "Disponibilidad Rápida",
        description: "Citas disponibles en 24-48 horas. Atención de emergencias el mismo día. Respuesta inmediata vía WhatsApp."
      },
      {
        icon: "🤝",
        title: "Atención Personalizada",
        description: "Consultas sin prisa. Te explico todo en términos claros. Seguimiento post-operatorio completo incluido."
      }
    ]
  },

  // ==================== SERVICIOS/ESPECIALIDADES ====================
  services: {
    title: "Especialidades Médicas",
    subtitle: "Tratamientos Avanzados para Recuperación Completa",
    description: "Ofrezco el espectro completo de tratamientos ortopédicos, desde terapias conservadoras hasta cirugías avanzadas.",
    items: [
      {
        id: "rodilla",
        icon: "🦵",
        title: "Rodilla",
        description: "Lesiones de ligamentos (ACL, MCL), meniscos, artritis, reemplazos de rodilla, cirugía artroscópica.",
        features: [
          "Reconstrucción de ACL/LCA",
          "Reparación de menisco",
          "Reemplazo total de rodilla",
          "Tratamiento de artritis"
        ],
        badge: "Más Común",
        cta: {
          text: "Consultar Rodilla",
          action: "openModal:rodilla"
        }
      },
      {
        id: "hombro",
        icon: "💪",
        title: "Hombro y Codo",
        description: "Manguito rotador, dislocaciones, tendinitis, codo de tenista, cirugía de hombro artroscópica.",
        features: [
          "Reparación de manguito rotador",
          "Estabilización de hombro",
          "Cirugía artroscópica",
          "Liberación de túnel carpiano"
        ],
        cta: {
          text: "Consultar Hombro",
          action: "openModal:hombro"
        }
      },
      {
        id: "deportiva",
        icon: "⚽",
        title: "Medicina Deportiva",
        description: "Lesiones deportivas, rehabilitación de atletas, prevención de lesiones, retorno al deporte.",
        features: [
          "Tratamiento de esguinces",
          "Rehabilitación deportiva",
          "Terapia con PRP",
          "Optimización de rendimiento"
        ],
        badge: "Atletas Pro",
        cta: {
          text: "Consultar Lesión",
          action: "openModal:deportiva"
        }
      },
      {
        id: "columna",
        icon: "🦴",
        title: "Columna y Espalda",
        description: "Hernias discales, ciática, dolor crónico de espalda, cirugía de columna mínimamente invasiva.",
        features: [
          "Tratamiento de hernias",
          "Manejo de dolor crónico",
          "Cirugía mínimamente invasiva",
          "Inyecciones epidurales"
        ],
        cta: {
          text: "Consultar Espalda",
          action: "openModal:columna"
        }
      },
      {
        id: "cadera",
        icon: "🦿",
        title: "Cadera",
        description: "Artritis de cadera, reemplazo de cadera, bursitis, desgarros del labrum, cirugía artroscópica.",
        features: [
          "Reemplazo total de cadera",
          "Artroscopia de cadera",
          "Tratamiento de bursitis",
          "Manejo de artritis"
        ],
        cta: {
          text: "Consultar Cadera",
          action: "openModal:cadera"
        }
      },
      {
        id: "regenerativa",
        icon: "🧬",
        title: "Medicina Regenerativa",
        description: "Terapias avanzadas: células madre, PRP, proloterapia. Alternativas a cirugía.",
        features: [
          "Terapia con células madre",
          "Plasma rico en plaquetas (PRP)",
          "Proloterapia",
          "Ácido hialurónico"
        ],
        badge: "Innovador",
        cta: {
          text: "Conocer Más",
          action: "openModal:regenerativa"
        }
      }
    ]
  },

  // ==================== TESTIMONIOS ====================
  testimonials: {
    title: "Lo Que Dicen Mis Pacientes",
    subtitle: "Resultados reales, vidas transformadas",
    items: [
      {
        id: 1,
        name: "José Martínez",
        role: "Jugador Profesional de Baloncesto",
        rating: 5,
        text: "Me rompí el ACL en plena temporada. El Dr. Rivera me operó y en 6 meses estaba de vuelta en la cancha al 100%. Su técnica es impecable y el seguimiento post-operatorio fue excepcional. Lo recomiendo sin pensarlo.",
        image: "/img/doctor/testimonial1.jpg"
      },
      {
        id: 2,
        name: "María Rodríguez",
        role: "Maestra, 58 años",
        rating: 5,
        text: "Sufrí con dolor de rodilla por años. Otros doctores solo me daban pastillas. El Dr. Rivera me hizo un reemplazo de rodilla y cambió mi vida. Ya no tengo dolor y puedo caminar sin problemas. Es un doctor que realmente se preocupa.",
        image: "/img/doctor/testimonial2.jpg"
      },
      {
        id: 3,
        name: "Roberto Colón",
        role: "Ingeniero, 45 años",
        rating: 5,
        text: "Tenía una hernia discal terrible, no podía ni sentarme. El Dr. Rivera me operó con cirugía mínimamente invasiva. La recuperación fue rapidísima y ahora estoy sin dolor. Es un cirujano de primera clase.",
        image: "/img/doctor/testimonial3.jpg"
      },
      {
        id: 4,
        name: "Carmen Vega",
        role: "Corredora Maratones",
        rating: 5,
        text: "Lesión de menisco me tenía fuera de entrenamientos. Dr. Rivera me hizo artroscopia y con su programa de rehabilitación corrí mi próximo maratón en tiempo récord. ¡Gracias doctor!",
        image: "/img/doctor/testimonial4.jpg"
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
        question: "¿Aceptan mi seguro médico?",
        answer: "Sí, aceptamos la mayoría de los seguros médicos en Puerto Rico incluyendo Triple-S, MMM, Plan de Salud Menonita, First Medical, Medicare, Medicaid y más. Llama a nuestra oficina y verificamos tu plan específico. También ofrecemos planes de pago para pacientes sin seguro."
      },
      {
        id: 2,
        question: "¿Cuánto tiempo tengo que esperar para una cita?",
        answer: "Normalmente tenemos disponibilidad en 24-48 horas para consultas regulares. Para casos de dolor agudo o lesiones deportivas, hacemos todo lo posible por verte el mismo día o al día siguiente. Llama temprano para mejor disponibilidad."
      },
      {
        id: 3,
        question: "¿Qué debo traer a mi primera cita?",
        answer: "Trae tu tarjeta de seguro médico, identificación con foto, lista de medicamentos actuales y cualquier radiografía, MRI o estudio previo que tengas. Si vienes referido por otro médico, trae la carta de referido. No te preocupes si no tienes estudios, puedo ordenarlos."
      },
      {
        id: 4,
        question: "¿Realizan cirugías el mismo día o es ambulatorio?",
        answer: "La mayoría de mis cirugías son ambulatorias (sales el mismo día), especialmente artroscopias de rodilla, hombro y procedimientos mínimamente invasivos. Cirugías mayores como reemplazos pueden requerir 1-2 noches de hospitalización. Te explico todo en la consulta."
      },
      {
        id: 5,
        question: "¿Cuánto tiempo dura la recuperación?",
        answer: "Depende del procedimiento. Cirugías artroscópicas simples: 4-6 semanas. Reconstrucción de ligamentos: 6-9 meses. Reemplazos de articulaciones: 3-6 meses para recuperación completa. Te doy un timeline detallado y programa de rehabilitación personalizado."
      },
      {
        id: 6,
        question: "¿Ofrecen opciones no quirúrgicas?",
        answer: "¡Absolutamente! Siempre empiezo con tratamientos conservadores: terapia física, medicamentos, inyecciones, PRP, células madre. La cirugía es el último recurso. Muchos pacientes mejoran sin necesidad de operarse. Mi meta es encontrar la solución menos invasiva que funcione."
      },
      {
        id: 7,
        question: "¿Qué es PRP y células madre? ¿Realmente funciona?",
        answer: "PRP (Plasma Rico en Plaquetas) y células madre son terapias regenerativas que usan tus propias células para acelerar curación. Muy efectivas para artritis temprana, tendinitis crónica y lesiones de ligamentos parciales. Tengo excelentes resultados con estas terapias. Te explico si eres candidato."
      },
      {
        id: 8,
        question: "¿Dónde realizan las cirugías?",
        answer: "Opero en Hospital Auxilio Mutuo, Hospital Menonita y Centro Ambulatorio Ashford. Todos son centros de primera clase con tecnología de punta. Elijo el centro según tu seguro y tipo de cirugía para tu conveniencia y mejor resultado."
      }
    ]
  },

  // ==================== CTA INTERMEDIA ====================
  ctaIntermediate: {
    background: "gradient",
    badge: "Primera Consulta en 48 Horas",
    title: "¿Dolor que No Te Deja Vivir?",
    subtitle: "No esperes más. Agenda tu consulta hoy y recupera tu calidad de vida. Evaluación completa y plan de tratamiento personalizado.",
    cta: {
      primary: {
        text: "Agendar Consulta Ahora",
        action: "openModal"
      },
      secondary: {
        text: "WhatsApp: (787) 765-4321",
        href: "https://wa.me/17877654321"
      }
    },
    features: [
      "✅ Aceptamos todos los seguros",
      "✅ Citas rápidas disponibles",
      "✅ Tecnología de última generación"
    ]
  },

  // ==================== CTA FINAL ====================
  ctaFinal: {
    background: "solid",
    title: "Tu Recuperación Comienza Hoy",
    subtitle: "No dejes que el dolor controle tu vida. Con más de 15 años de experiencia y miles de pacientes satisfechos, estoy aquí para ayudarte.",
    cta: {
      primary: {
        text: "📞 Llamar: (787) 765-4321",
        href: "tel:7877654321"
      },
      secondary: {
        text: "Agendar en Línea",
        action: "openModal"
      }
    }
  },

  // ==================== FOOTER ====================
  footer: {
    columns: [
      {
        title: "Especialidades",
        links: [
          { label: "Rodilla", href: "#servicios" },
          { label: "Hombro y Codo", href: "#servicios" },
          { label: "Medicina Deportiva", href: "#servicios" },
          { label: "Columna", href: "#servicios" },
          { label: "Cadera", href: "#servicios" },
          { label: "Medicina Regenerativa", href: "#servicios" }
        ]
      },
      {
        title: "Recursos",
        links: [
          { label: "Blog de Salud", href: "/blog" },
          { label: "Videos Educativos", href: "/videos" },
          { label: "Ejercicios de Rehabilitación", href: "/ejercicios" },
          { label: "Preguntas Frecuentes", href: "#faq" }
        ]
      },
      {
        title: "Contacto",
        links: [
          { label: "Agendar Cita", href: "#contacto" },
          { label: "Ubicación", href: "#contacto" },
          { label: "Seguros Aceptados", href: "/seguros" },
          { label: "Portal de Pacientes", href: "/portal" }
        ]
      }
    ],
    bottomText: "© 2024 Dr. Carlos Rivera, MD - Ortopedia y Medicina Deportiva | Board Certified Orthopedic Surgeon | Medical License: PR-12345",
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
    title: "Consulta con el Dr. Rivera - Ortopedia",
    description: "Especialista en ortopedia y medicina deportiva con más de 15 años de experiencia. Primera consulta disponible en 48 horas. Aceptamos todos los seguros.",
    logo: "/img/doctor/logo.png",
    images: [
      { src: "/img/doctor/banner1.jpg", alt: "Dr. Carlos Rivera en consulta" },
      { src: "/img/doctor/banner2.jpg", alt: "Cirugía ortopédica de precisión" }
    ],
    socialProof: "Más de 8,500 pacientes recuperados | 98% de satisfacción",
    ctaText: "Agendar Mi Consulta",
    modalContext: "consulta médica ortopédica"
  }
};

export default doctorConfig;

/**
 * ========================================
 * GUÍA DE IMPLEMENTACIÓN
 * ========================================
 * 
 * 1. ACTIVAR ESTA CONFIGURACIÓN:
 *    - Copia todo el contenido de este archivo
 *    - Pega en src/config/landingConfig.ts (reemplaza todo)
 *    - Guarda y recarga el navegador
 * 
 * 2. BRANDING Y COLORES:
 *    Primary: #0066CC (Azul médico profesional)
 *    Secondary: #00A8A8 (Verde azulado salud)
 *    Accent: #FF6B35 (Naranja coral para CTAs)
 *    
 *    Paleta diseñada para:
 *    - Transmitir confianza médica
 *    - Verse moderna y profesional
 *    - Destacar CTAs para conversión
 * 
 * 3. IMÁGENES REQUERIDAS (crear en /public/img/doctor/):
 *    
 *    Logo (200x200px, fondo transparente PNG):
 *    - logo.png - Isotipo médico con cruz o símbolo ortopédico
 *    - Colores: azul #0066CC y blanco
 *    - Estilo: minimalista, profesional, moderno
 * 
 *    Hero (1920x1080px):
 *    - hero.jpg - Doctor atendiendo paciente en consulta moderna
 *    - Ambiente: clínica limpia, luz natural, profesional
 * 
 *    Banners para Funnel (1200x600px):
 *    - banner1.jpg - Doctor revisando radiografías/estudios
 *    - banner2.jpg - Cirugía ortopédica o sala de operaciones moderna
 * 
 *    Testimoniales (400x400px, círculo):
 *    - testimonial1.jpg - Atleta joven (José)
 *    - testimonial2.jpg - Mujer mayor sonriente (María)
 *    - testimonial3.jpg - Hombre profesional (Roberto)
 *    - testimonial4.jpg - Mujer deportista (Carmen)
 * 
 * 4. FUENTES (agregar a index.html):
 *    <link href="https://fonts.googleapis.com/css2?family=Montserrat:wght@600;700;800&family=Open+Sans:wght@400;600&display=swap" rel="stylesheet">
 * 
 * 5. OPTIMIZACIONES DE CONVERSIÓN:
 *    ✅ CTAs claros en cada sección
 *    ✅ Botón de llamar directo funcional
 *    ✅ WhatsApp integrado
 *    ✅ Social proof fuerte (8,500+ pacientes)
 *    ✅ Testimonios reales con fotos
 *    ✅ FAQ responde objeciones comunes
 *    ✅ Urgencia sutil (disponibilidad 48h)
 *    ✅ Autoridad médica establecida
 *    ✅ Proceso claro para agendar
 * 
 * 6. COPYWRITING - FRAMEWORK USADO:
 *    - Dolor → Agitación → Solución
 *    - Antes/Después (testimonios)
 *    - Autoridad (credenciales, experiencia)
 *    - Escasez/Urgencia (citas limitadas)
 *    - Garantía social (testimonios, estadísticas)
 * 
 * 7. PERSONALIZACIÓN:
 *    - Cambia "Dr. Carlos Rivera" por el nombre real
 *    - Actualiza teléfono y WhatsApp
 *    - Modifica dirección y ubicación
 *    - Ajusta especialidades según el doctor
 *    - Personaliza testimonios con casos reales
 *    - Actualiza número de licencia médica
 * 
 * 8. GENERACIÓN DE IMÁGENES (usar IA):
 *    Prompts sugeridos:
 *    
 *    Logo: "minimalist medical cross symbol, orthopedic bone icon, 
 *    professional blue #0066CC, white background, clean modern design, 
 *    vector style, simple geometry"
 *    
 *    Hero: "professional hispanic male orthopedic surgeon in white coat, 
 *    modern medical office, examining x-ray with patient, bright natural 
 *    lighting, professional medical photography, confident doctor, 
 *    clean modern clinic interior"
 *    
 *    Banner1: "orthopedic surgeon analyzing medical imaging on tablet, 
 *    knee x-ray visible, modern medical technology, professional 
 *    healthcare environment"
 *    
 *    Banner2: "modern orthopedic surgery room, arthroscopic equipment, 
 *    surgical precision, medical technology, sterile environment, 
 *    professional medical photography"
 * 
 * 9. TESTING DE CONVERSIÓN:
 *    - Testea el botón de llamar en móvil
 *    - Verifica WhatsApp funcione
 *    - Prueba el modal de consulta
 *    - Revisa velocidad de carga
 *    - Optimiza imágenes (WebP, lazy loading)
 * 
 * 10. PRÓXIMOS PASOS:
 *     - Conectar con sistema de citas real
 *     - Integrar con CRM médico
 *     - Configurar Facebook Pixel
 *     - Instalar Google Analytics
 *     - Agregar chat en vivo para horario laboral
 */
