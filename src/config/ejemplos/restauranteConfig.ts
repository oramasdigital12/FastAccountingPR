/**
 * CONFIGURACIÓN COMPLETA - RESTAURANTE ITALIANO
 * 
 * INSTRUCCIONES PARA USAR:
 * 1. Copia TODO este archivo
 * 2. Pega en: src/config/landingConfig.ts (reemplaza todo)
 * 3. Al final, asegúrate que diga: export default landingConfig;
 * 4. Guarda y refresca el navegador
 * 
 * IMÁGENES NECESARIAS (Generar con IA):
 * - /public/img/restaurante-logo.jpg (Logo del restaurante)
 * - /public/img/restaurante-hero.jpg (Plato italiano apetitoso)
 * - /public/img/pasta-carbonara.jpg (Pasta)
 * - /public/img/pizza-margherita.jpg (Pizza al horno)
 * - /public/img/tiramisu.jpg (Postre)
 * - /public/img/interior-restaurante.jpg (Interior acogedor)
 * - /public/img/chef-cocinando.jpg (Chef en acción)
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
    name: "La Cocina Perfecta",
    tagline: "Auténtico Sabor Italiano en San Juan",
    industry: "restaurante",
    phone: "7879990000",
    email: "info@lacocinperfecta.com",
    whatsapp: "7879990000",
    location: {
      text: "Viejo San Juan, PR",
      mapsUrl: "https://maps.app.goo.gl/RdWtajo13S1nbTvs6"
    },
    social: {
      instagram: "https://www.instagram.com/lacocinperfecta",
      facebook: "https://www.facebook.com/lacocinperfecta",
      tiktok: "https://www.tiktok.com/@lacocinperfecta"
    }
  },

  // ==================== TEMA - COLORES RESTAURANTE ====================
  theme: {
    colors: {
      primary: "#c62828",      // Rojo italiano intenso
      secondary: "#d32f2f",    // Rojo vibrante
      accent: "#ff6f00",       // Naranja cálido
      background: "#ffffff",
      surface: "#fff8f0",      // Crema suave
      text: "#1a1a1a",
      textSecondary: "#666666",
      success: "#4caf50",
      warning: "#ff9800",
      error: "#ef4444"
    },
    fonts: {
      heading: "'Playfair Display', 'Georgia', serif",
      body: "'Lato', 'Arial', sans-serif"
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
      src: "/img/restaurante/logo.jpg",
      alt: "La Cocina Perfecta"
    },
    navigation: {
      enabled: true,
      links: [
        { text: "Inicio", href: "#hero" },
        { text: "Menú", href: "#servicios" },
        { text: "Nosotros", href: "#nosotros" },
        { text: "Reservar", href: "#reservar" }
      ]
    },
    cta: {
      enabled: true,
      text: "Reservar Mesa",
      action: "openModal"
    },
    sticky: true,
    transparent: false
  },

  // ==================== HERO ====================
  hero: {
    badge: {
      enabled: true,
      icon: "🍝",
      text: "Auténtica Cocina Italiana"
    },
    title: {
      main: "Sabores que Enamoran",
      highlight: "Directo desde Italia",
      highlightColor: "gradient"
    },
    subtitle: "Recetas tradicionales italianas preparadas con ingredientes frescos y mucho amor. Cada platillo cuenta una historia de familia, tradición y pasión por la gastronomía.",
    cta: {
      primary: {
        text: "Reservar Mesa",
        icon: "🍽️",
        action: "openModal",
        style: "solid"
      },
      secondary: {
        text: "Ver Menú",
        action: "scroll:#servicios",
        style: "outline"
      }
    },
    background: {
      type: "gradient",
      gradient: "linear-gradient(135deg, #c62828 0%, #b71c1c 100%)"
    },
    socialProof: {
      enabled: true,
      text: "Más de 2,000 comensales felices cada mes",
      icon: "⭐"
    }
  },

  // ==================== STATS ====================
  stats: {
    items: [
      {
        value: "10+",
        label: "Años Deleitando Paladares",
        icon: "📅"
      },
      {
        value: "2K+",
        label: "Clientes Mensuales",
        icon: "👥"
      },
      {
        value: "4.9",
        label: "Calificación Google",
        icon: "⭐"
      }
    ]
  },

  // ==================== SERVICIOS (MENÚ) ====================
  services: {
    id: "servicios",
    badge: {
      enabled: true,
      text: "Nuestro Menú"
    },
    title: "Platillos",
    subtitle: "Irresistibles",
    description: "De nuestra cocina a tu mesa, con amor y tradición italiana.",
    items: [
      {
        id: "pastas",
        icon: "🍝",
        title: "Pastas Artesanales",
        description: "Hechas en casa con las mejores recetas de la Toscana. Masa fresca preparada diariamente.",
        features: [
          "Spaghetti Carbonara",
          "Fettuccine Alfredo",
          "Lasagna Bolognese",
          "Ravioli de Ricotta"
        ],
        badge: "Más Popular",
        cta: {
          text: "Ver Opciones",
          action: "openModal:pastas"
        }
      },
      {
        id: "pizzas",
        icon: "🍕",
        title: "Pizzas al Horno de Leña",
        description: "Horneadas a 450°C en horno de leña tradicional para ese sabor auténtico e inigualable.",
        features: [
          "Margherita Clásica",
          "Quattro Formaggi",
          "Pepperoni Premium",
          "Vegetariana Deluxe"
        ],
        cta: {
          text: "Ver Opciones",
          action: "openModal:pizzas"
        }
      },
      {
        id: "postres",
        icon: "🍰",
        title: "Postres Caseros",
        description: "El toque dulce perfecto para terminar tu experiencia culinaria italiana.",
        features: [
          "Tiramisú Original",
          "Panna Cotta",
          "Cannoli Siciliano",
          "Gelato Artesanal"
        ],
        cta: {
          text: "Ver Opciones",
          action: "openModal:postres"
        }
      }
    ]
  },

  // ==================== POR QUÉ ELEGIRNOS ====================
  whyChooseUs: {
    badge: {
      enabled: true,
      text: "¿Por qué visitarnos?"
    },
    title: "La Experiencia",
    subtitle: "Italiana Completa",
    description: "No solo servimos comida, creamos experiencias memorables que transportan a Italia.",
    items: [
      {
        icon: "🇮🇹",
        title: "Recetas Auténticas",
        description: "Traídas directamente de Italia por nuestro chef napolitano con 25 años de experiencia."
      },
      {
        icon: "🌿",
        title: "Ingredientes Frescos",
        description: "Productos locales y selectos ingredientes importados de Italia de la más alta calidad."
      },
      {
        icon: "👨‍🍳",
        title: "Chef Experto",
        description: "Chef Giovanni Rossi, formado en Nápoles y con reconocimiento internacional."
      },
      {
        icon: "🍷",
        title: "Vinos Selectos",
        description: "Carta de vinos italianos cuidadosamente seleccionados de las mejores regiones."
      },
      {
        icon: "🏡",
        title: "Ambiente Acogedor",
        description: "Decoración italiana auténtica que te hará sentir en el corazón de Toscana."
      },
      {
        icon: "⚡",
        title: "Servicio Impecable",
        description: "Atención personalizada y profesional que hace cada visita especial."
      }
    ]
  },

  // ==================== PRICING (MENÚ DEL DÍA) ====================
  pricing: {
    badge: {
      enabled: true,
      text: "Especiales"
    },
    title: "Menú del Día",
    subtitle: "Ofertas Especiales",
    description: "Disfruta de nuestros platillos especiales a precios increíbles.",
    items: [
      {
        id: "almuerzo",
        name: "Almuerzo Ejecutivo",
        description: "Lunes a Viernes 12PM - 3PM",
        price: "$12.99",
        period: "/persona",
        featured: false,
        features: [
          "Pasta o Pizza a elegir",
          "Ensalada fresca del día",
          "Pan de ajo casero",
          "Bebida incluida",
          "Café o té"
        ],
        cta: {
          text: "Reservar",
          action: "openModal:almuerzo"
        }
      },
      {
        id: "cena-romantica",
        name: "Cena Romántica",
        description: "Para 2 personas",
        price: "$54.99",
        period: "/pareja",
        featured: true,
        features: [
          "Entrada para compartir",
          "2 platillos principales premium",
          "Postre especial del chef",
          "Botella de vino italiano",
          "Ambiente con velas",
          "Música en vivo"
        ],
        cta: {
          text: "Más Popular",
          action: "openModal:cena-romantica"
        }
      },
      {
        id: "familiar",
        name: "Paquete Familiar",
        description: "Para 4-5 personas",
        price: "$89.99",
        period: "/familia",
        featured: false,
        features: [
          "2 Pizzas grandes premium",
          "Pasta para 4 personas",
          "Ensalada grande Caesar",
          "4 bebidas + 2 postres",
          "Pan de ajo familiar"
        ],
        cta: {
          text: "Ordenar",
          action: "openModal:familiar"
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
    title: "Lo que Dicen",
    subtitle: "Nuestros Clientes",
    items: [
      {
        id: 1,
        name: "Sofia Martínez",
        role: "Cliente Frecuente",
        location: "San Juan, PR",
        avatar: "S",
        rating: 5,
        text: "¡La mejor pasta que he probado fuera de Italia! El ambiente es acogedor, el servicio excelente y cada plato una obra de arte. Ya es nuestro restaurante favorito para ocasiones especiales.",
        date: "Enero 2026"
      },
      {
        id: 2,
        name: "Roberto García",
        role: "Cliente",
        location: "Bayamón, PR",
        avatar: "R",
        rating: 5,
        text: "Celebramos nuestro aniversario aquí y fue perfecto. La cena romántica superó todas nuestras expectativas. El tiramisú es el mejor que he probado. ¡100% recomendado!",
        date: "Diciembre 2025"
      },
      {
        id: 3,
        name: "Isabel Ramos",
        role: "Foodie",
        location: "Carolina, PR",
        avatar: "I",
        rating: 5,
        text: "Las pizzas al horno de leña son espectaculares. Se nota la calidad de los ingredientes y la pasión del chef. El servicio es atento sin ser invasivo. Volveremos muy pronto.",
        date: "Enero 2026"
      }
    ]
  },

  // ==================== GALERÍA ====================
  gallery: {
    badge: {
      enabled: true,
      text: "Galería"
    },
    title: "Nuestros",
    subtitle: "Platillos",
    description: "Un festín visual de nuestra cocina italiana.",
    columns: 3,
    items: [
      {
        id: 1,
        src: "/img/restaurante/banner1.jpg",
        alt: "Pasta Carbonara Cremosa",
        caption: "Nuestra famosa Carbonara"
      },
      {
        id: 2,
        src: "/img/restaurante/banner2.jpg",
        alt: "Pizza Margherita al Horno",
        caption: "Pizza al Horno de Leña"
      },
      {
        id: 3,
        src: "/img/restaurante/banner3.jpg",
        alt: "Interior Acogedor del Restaurante",
        caption: "Ambiente Italiano Auténtico"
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
        question: "¿Necesito reservar mesa?",
        answer: "Recomendamos hacer reservación, especialmente para fines de semana, días festivos y nuestra cena romántica. Puedes reservar por teléfono, WhatsApp o mediante nuestro formulario online."
      },
      {
        id: 2,
        question: "¿Tienen opciones vegetarianas y veganas?",
        answer: "¡Sí! Tenemos varias opciones vegetarianas en nuestro menú regular y podemos adaptar muchos platillos a dieta vegana. Consulta con nuestro personal para recomendaciones personalizadas."
      },
      {
        id: 3,
        question: "¿Hacen entregas a domicilio?",
        answer: "Sí, hacemos delivery en toda el área metro a través de nuestro servicio propio y apps de delivery. Llama directamente para mejores tiempos de entrega y ofertas especiales."
      },
      {
        id: 4,
        question: "¿Cuál es el horario del restaurante?",
        answer: "Lunes a Jueves: 11AM-10PM | Viernes y Sábado: 11AM-11PM | Domingo: 12PM-9PM. Cocina cierra 30 minutos antes del cierre."
      },
      {
        id: 5,
        question: "¿Aceptan grupos grandes?",
        answer: "Sí, tenemos capacidad para grupos de hasta 30 personas. Para grupos de más de 8 personas, por favor contacta con anticipación para preparar un área especial y menú personalizado."
      },
      {
        id: 6,
        question: "¿Tienen estacionamiento?",
        answer: "Contamos con valet parking gratuito para nuestros clientes. También hay estacionamiento público a 2 cuadras del restaurante."
      }
    ]
  },

  // ==================== CTA INTERMEDIO ====================
  ctaIntermediate: {
    id: "reservar",
    style: "banner",
    background: {
      type: "gradient",
      gradient: "linear-gradient(135deg, #c62828 0%, #b71c1c 100%)"
    },
    title: "¿Se te antoja?",
    subtitle: "Reserva tu Mesa Ahora",
    description: "Vive la experiencia italiana que tanto has esperado. ¡Te esperamos!",
    cta: {
      text: "Reservar Ahora",
      icon: "🍽️",
      action: "openModal",
      style: "solid"
    },
    features: [
      "Reserva en 30 segundos",
      "Confirmación inmediata",
      "Mesas disponibles hoy"
    ]
  },

  // ==================== MAPA ====================
  map: {
    title: "Encuéntranos",
    subtitle: "en Viejo San Juan",
    description: "Ubicados en el corazón histórico de San Juan, fácil acceso con estacionamiento disponible.",
    embedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3785.294!2d-66.1057!3d18.4655!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTjCsDI3JzU1LjgiTiA2NsKwMDYnMjAuNSJX!5e0!3m2!1sen!2spr!4v1234567890",
    height: "450px",
    showAddress: true,
    address: {
      street: "123 Calle del Cristo",
      city: "Viejo San Juan",
      state: "PR",
      zip: "00901"
    }
  },

  // ==================== CTA FINAL ====================
  ctaFinal: {
    title: "¿Listo para una Experiencia Inolvidable?",
    subtitle: "Te Esperamos",
    description: "Reserva tu mesa hoy y descubre por qué somos el restaurante italiano favorito de San Juan.",
    cta: {
      primary: {
        text: "Reservar por WhatsApp",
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
      { icon: "⭐", text: "4.9/5 Google" },
      { icon: "🏆", text: "10+ Años" },
      { icon: "👥", text: "2000+ Clientes/mes" }
    ]
  },

  // ==================== FOOTER ====================
  footer: {
    logo: {
      type: "image",
      src: "/img/restaurante/ISOTIPO VERS BLANCO.png",
      alt: "La Cocina Perfecta"
    },
    tagline: "Auténtica cocina italiana | Viejo San Juan, Puerto Rico",
    sections: [
      {
        title: "Menú",
        links: [
          { text: "Pastas", href: "#servicios" },
          { text: "Pizzas", href: "#servicios" },
          { text: "Postres", href: "#servicios" },
          { text: "Vinos", href: "#servicios" }
        ]
      },
      {
        title: "Información",
        links: [
          { text: "Nosotros", href: "#nosotros" },
          { text: "Reservar Mesa", href: "#reservar" },
          { text: "Delivery", href: "#delivery" },
          { text: "Eventos Privados", href: "#eventos" }
        ]
      },
      {
        title: "Horario",
        links: [
          { text: "Lun-Jue: 11AM-10PM", href: "#" },
          { text: "Vie-Sáb: 11AM-11PM", href: "#" },
          { text: "Domingo: 12PM-9PM", href: "#" }
        ]
      }
    ],
    contact: {
      enabled: true,
      title: "Contacto",
      items: [
        { icon: "📧", text: "info@lacocinperfecta.com", href: "mailto:info@lacocinperfecta.com" },
        { icon: "📞", text: "(787) 999-0000", href: "tel:7879990000" },
        { icon: "📍", text: "123 Calle del Cristo, Viejo San Juan", href: "#" }
      ]
    },
    social: {
      enabled: true,
      links: [
        { platform: "instagram", url: "https://www.instagram.com/lacocinperfecta", icon: "instagram" },
        { platform: "facebook", url: "https://www.facebook.com/lacocinperfecta", icon: "facebook" }
      ]
    },
    bottom: {
      copyright: "© 2026 La Cocina Perfecta. Todos los derechos reservados.",
      links: [
        { text: "Privacidad", href: "/privacidad" },
        { text: "Términos", href: "/terminos" }
      ]
    },
    background: "dark"
  },

  // ==================== FUNNEL CONFIGURATION ====================
  funnel: {
    title: "Auténtica Cocina Italiana",
    description: "Recetas tradicionales preparadas con ingredientes frescos. Reserva tu mesa y vive la experiencia italiana en el corazón de San Juan.",
    logo: "/img/restaurante/logo.jpg",
    images: [
      { src: "/img/restaurante/banner1.jpg", alt: "Pasta Carbonara Cremosa" },
      { src: "/img/restaurante/banner2.jpg", alt: "Pizza Margherita al Horno" }
    ],
    socialProof: "Más de 2,000 comensales felices cada mes",
    ctaText: "Reservar Mesa Ahora",
    modalContext: "reservación de mesa"
  }
};

export default landingConfig;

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
 *    - Logo: "Italian restaurant logo, elegant, red and orange colors, modern minimalist"
 *    - Pasta: "Creamy carbonara pasta, professional food photography, warm lighting"
 *    - Pizza: "Margherita pizza wood fired oven, professional food photography"
 *    - Interior: "Cozy Italian restaurant interior, warm ambiance, tuscan style"
 * 
 * 4. Personalización rápida:
 *    - Nombre: business.name
 *    - Teléfono: business.phone
 *    - Colores: theme.colors
 *    - Textos: hero.title, services.items, etc.
 */
