# 📚 Guía de Configuración - Landing Page Configurable

## 🎯 Visión General

Este proyecto incluye un sistema completo de **Landing Page Configurable** que te permite crear y personalizar landing pages para cualquier nicho **SIN tocar código**.

Todo se controla desde un solo archivo: `src/config/landingConfig.ts`

---

## 🚀 Inicio Rápido

### 1. Ejecutar el Proyecto

```bash
npm run dev
```

### 2. Abrir la Landing Page

- **Landing Configurable**: http://localhost:5173/
- **Landing Original**: http://localhost:5173/original
- **Funnel**: http://localhost:5173/funnel1

### 3. Personalizar tu Landing Page

Edita el archivo: `src/config/landingConfig.ts`

¡Eso es todo! Tus cambios se reflejarán automáticamente.

---

## 📋 Estructura del Sistema

```
src/
├── config/
│   └── landingConfig.ts          ← ARCHIVO PRINCIPAL (EDITA AQUÍ)
│
├── components/sections/           ← Componentes (NO TOCAR)
│   ├── HeroSection.tsx
│   ├── StatsSection.tsx
│   ├── WhyChooseUsSection.tsx
│   ├── ServicesSection.tsx
│   ├── TestimonialsSection.tsx
│   ├── FAQSection.tsx
│   ├── CTASection.tsx
│   ├── GallerySection.tsx
│   └── FooterSection.tsx
│
└── pages/
    └── ConfigurableLanding.tsx   ← Landing principal (NO TOCAR)
```

---

## ⚙️ Configuración Completa

### 1️⃣ Información del Negocio

```typescript
business: {
  name: "Legal Partners",              // Nombre del negocio
  tagline: "Expertos en Servicios Legales",  // Eslogan
  industry: "abogados",                // Industria/nicho
  phone: "7879990000",                 // Teléfono
  email: "contacto@legalpartners.com", // Email
  whatsapp: "7879990000",              // WhatsApp
  location: {
    text: "San Juan, PR",
    mapsUrl: "https://maps.app.goo.gl/..."
  },
  social: {
    instagram: "https://...",
    facebook: "https://...",
    linkedin: "https://..."
  }
}
```

### 2️⃣ Colores y Tema

```typescript
theme: {
  colors: {
    primary: "#1a365d",      // Color principal
    secondary: "#2c5282",    // Color secundario
    accent: "#d4af37",       // Color de acento (oro, etc.)
    background: "#ffffff",   // Fondo
    surface: "#f8f9fa",      // Superficie (cards, etc.)
    text: "#1a1a1a",         // Texto principal
    textSecondary: "#666666" // Texto secundario
  },
  fonts: {
    heading: "'Inter', sans-serif",  // Fuente de títulos
    body: "system-ui, sans-serif"    // Fuente del cuerpo
  }
}
```

**Paletas de colores sugeridas por nicho:**

| Nicho | Primary | Secondary | Accent |
|-------|---------|-----------|--------|
| **Abogados** | #1a365d | #2c5282 | #d4af37 |
| **Restaurante** | #d32f2f | #f44336 | #ff9800 |
| **Gym/Fitness** | #1976d2 | #2196f3 | #00e676 |
| **Spa/Belleza** | #880e4f | #ad1457 | #ec407a |
| **Tecnología** | #0d47a1 | #1976d2 | #00b0ff |
| **Bienes Raíces** | #1b5e20 | #388e3c | #fdd835 |

### 3️⃣ Control de Secciones

#### Habilitar/Deshabilitar Secciones

```typescript
sections: {
  visibility: {
    header: true,           // ✅ Mostrar
    hero: true,             // ✅ Mostrar
    stats: true,            // ✅ Mostrar
    whyChooseUs: true,      // ✅ Mostrar
    services: true,         // ✅ Mostrar
    features: false,        // ❌ Ocultar
    howItWorks: false,      // ❌ Ocultar
    testimonials: true,     // ✅ Mostrar
    caseStudies: false,     // ❌ Ocultar
    gallery: true,          // ✅ Mostrar
    ctaIntermediate: false, // ❌ Ocultar
    team: false,            // ❌ Ocultar
    pricing: false,         // ❌ Ocultar
    faq: true,              // ✅ Mostrar
    ctaFinal: true,         // ✅ Mostrar
    footer: true            // ✅ Mostrar
  }
}
```

#### Reordenar Secciones

```typescript
sections: {
  order: [
    "header",
    "hero",
    "stats",
    "whyChooseUs",
    "services",
    "testimonials",
    "gallery",
    "faq",
    "ctaFinal",
    "footer"
  ]
}
```

**💡 Tip:** Arrastra y suelta el orden para reorganizar tu landing page.

---

## 📄 Secciones Disponibles

### 🦸 Hero Section
Primera impresión - Captura atención

```typescript
hero: {
  badge: { enabled: true, icon: "⚖️", text: "Expertos..." },
  title: { main: "Tu Título", highlight: "Destacado" },
  subtitle: "Descripción...",
  cta: {
    primary: { text: "Hablar con nosotros", action: "openModal" },
    secondary: { text: "Ver Servicios", action: "scroll:#servicios" }
  },
  socialProof: { enabled: true, text: "500+ clientes..." }
}
```

### 📊 Stats Section
Números que impresionan

```typescript
stats: {
  items: [
    { value: "15+", label: "Años de Experiencia", icon: "📅" },
    { value: "500+", label: "Clientes", icon: "👥" },
    { value: "100%", label: "Compromiso", icon: "⭐" }
  ]
}
```

### 🏆 Why Choose Us
Por qué elegirnos

```typescript
whyChooseUs: {
  title: "Por Qué Somos",
  subtitle: "Tu Mejor Opción",
  items: [
    { icon: "🏆", title: "Experiencia", description: "..." },
    { icon: "⚡", title: "Rapidez", description: "..." }
  ]
}
```

### 🛍️ Services Section
Servicios o productos

```typescript
services: {
  items: [
    {
      id: "service1",
      icon: "📄",
      title: "Servicio 1",
      description: "...",
      features: ["Feature 1", "Feature 2"],
      cta: { text: "Más info", action: "openModal:service1" }
    }
  ]
}
```

### 💬 Testimonials
Opiniones de clientes

```typescript
testimonials: {
  items: [
    {
      name: "Juan Pérez",
      rating: 5,
      text: "Excelente servicio...",
      location: "San Juan, PR"
    }
  ]
}
```

### ❓ FAQ Section
Preguntas frecuentes

```typescript
faq: {
  items: [
    {
      question: "¿Cuánto cuesta?",
      answer: "La primera consulta es gratis..."
    }
  ]
}
```

### 📸 Gallery Section
Imágenes del negocio

```typescript
gallery: {
  items: [
    { src: "/img/photo1.jpg", alt: "...", caption: "..." }
  ]
}
```

### 📞 CTA Sections
Llamadas a la acción

```typescript
ctaFinal: {
  title: "¿Listo para empezar?",
  description: "...",
  cta: {
    primary: { text: "Contactar", action: "openModal" }
  }
}
```

---

## 🎨 Casos de Uso por Nicho

### 🏢 Para Abogados
✅ Usar: Hero, Stats, WhyChooseUs, Services, Testimonials, FAQ, CTA, Footer
❌ Desactivar: Features, HowItWorks, Pricing, Team

### 🍕 Para Restaurantes
✅ Usar: Hero, Stats, Services (Menú), Gallery, Testimonials, CTA, Footer
❌ Desactivar: WhyChooseUs, FAQ, Pricing, Team

### 💪 Para Gym/Fitness
✅ Usar: Hero, Stats, Services (Planes), Pricing, Testimonials, CTA, Footer
✅ Añadir: Team (Entrenadores), HowItWorks (Proceso)

### 🏠 Para Bienes Raíces
✅ Usar: Hero, Stats, Services (Propiedades), Gallery, CaseStudies, CTA, Footer
✅ Añadir: Team (Agentes), Partners (Clientes)

### 💻 Para SaaS/Tecnología
✅ Usar: Hero, Features, HowItWorks, Pricing, Testimonials, FAQ, CTA
✅ Añadir: Partners (Logos de clientes)

---

## 🔄 Migrar a Nuevo Nicho

### Ejemplo: De Abogados a Restaurante

1. **Actualizar información del negocio:**
```typescript
business: {
  name: "La Cocina Perfecta",
  tagline: "Sabor Auténtico Italiano",
  industry: "restaurante",
  // ...
}
```

2. **Cambiar colores:**
```typescript
theme: {
  colors: {
    primary: "#d32f2f",    // Rojo restaurante
    secondary: "#f44336",
    accent: "#ff9800"      // Naranja
  }
}
```

3. **Adaptar secciones:**
```typescript
sections: {
  visibility: {
    services: true,        // Menu
    gallery: true,         // Fotos de platillos
    whyChooseUs: false,    // No necesario
    faq: false,            // No necesario
    pricing: true          // Precios/Menú
  }
}
```

4. **Personalizar contenido:**
```typescript
hero: {
  title: { main: "Auténtica Comida Italiana", highlight: "..." },
  subtitle: "Los mejores ingredientes frescos...",
  // ...
}

services: {
  title: "Nuestro Menú",
  items: [
    { title: "Pastas", description: "..." },
    { title: "Pizzas", description: "..." },
    { title: "Postres", description: "..." }
  ]
}
```

---

## 🎯 Mejores Prácticas

### ✅ DO (Hacer)

1. **Mantén los textos cortos y claros**
   - Títulos: máximo 10 palabras
   - Descripciones: 1-2 oraciones

2. **Usa íconos apropiados**
   - Profesionales: 📊, 💼, 🏆, ⚖️
   - Casual: 🎉, ✨, 🚀, 💪

3. **Imágenes de calidad**
   - Mínimo 1920x1080px
   - Formatos: JPG, PNG, WebP
   - Optimizadas (<500KB)

4. **Colores consistentes**
   - Usa la paleta definida en theme.colors
   - Máximo 3 colores principales

5. **CTAs claros**
   - "Hablar con nosotros" ✅
   - "Click aquí" ❌

### ❌ DON'T (No Hacer)

1. ❌ No uses más de 6 secciones visibles
2. ❌ No repitas información en múltiples secciones
3. ❌ No uses más de 3 servicios/productos en Services
4. ❌ No uses imágenes sin optimizar (>1MB)
5. ❌ No cambies código de los componentes

---

## 🐛 Troubleshooting

### Problema: Los cambios no se reflejan
**Solución:**
1. Guarda el archivo `landingConfig.ts`
2. Refresca el navegador (Ctrl + F5)
3. Verifica que no haya errores en consola (F12)

### Problema: Una sección no aparece
**Solución:**
1. Verifica `sections.visibility.nombreSeccion: true`
2. Verifica que esté en `sections.order`
3. Verifica que tenga configuración válida

### Problema: Colores no cambian
**Solución:**
1. Usa formato hexadecimal: `#1a365d` ✅
2. No uses nombres: `"blue"` ❌
3. Refresca con Ctrl + F5

### Problema: Imágenes no cargan
**Solución:**
1. Verifica la ruta: `/img/nombre.jpg`
2. Coloca imágenes en: `public/img/`
3. Verifica extensión (.jpg, .png, .webp)

---

## 📞 Soporte

¿Necesitas ayuda? Consulta:
- 📖 Este archivo: `CONFIGURACION.md`
- 💻 Código documentado: `src/config/landingConfig.ts`
- 🎨 Ejemplos en config

---

## 🚀 Próximos Pasos

1. ✅ Personaliza `landingConfig.ts` para tu nicho
2. ✅ Cambia imágenes en `public/img/`
3. ✅ Ajusta colores y fuentes
4. ✅ Prueba en móvil y desktop
5. ✅ Optimiza SEO (meta tags, títulos)
6. ✅ Despliega a producción

---

**¡Tu landing page configurable está lista! 🎉**

Para cualquier duda, todo está documentado en el código.
