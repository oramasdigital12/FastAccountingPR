# ⚡ Guía Rápida - Cambio de Nicho en 5 Minutos

## 🎯 Objetivo
Cambiar tu landing page de un nicho a otro **sin tocar código**, solo editando configuración.

---

## 🚀 Proceso (5 Minutos)

### Paso 1: Elige tu Ejemplo Base (30 seg)

Tenemos ejemplos listos en `src/config/ejemplos/`:

- 🏢 `abogados` (actual) - Ya configurado
- 🍕 `restauranteConfig.ts` - Restaurante italiano
- 💪 `gymConfig.ts` - Gimnasio/Fitness

**O crea desde cero con esta guía.**

---

### Paso 2: Edita la Config (3 min)

Abre: `src/config/landingConfig.ts`

#### 2.1 Cambia Información del Negocio

```typescript
business: {
  name: "TU NOMBRE AQUÍ",           // ← Nombre del negocio
  tagline: "TU ESLOGAN",             // ← Tagline/eslogan
  industry: "tu-nicho",              // ← abogados, restaurante, gym, spa, etc.
  phone: "1234567890",               // ← Tu teléfono
  email: "tu@email.com",             // ← Tu email
  whatsapp: "1234567890",            // ← Tu WhatsApp
  location: {
    text: "Tu Ciudad, País",
    mapsUrl: "TU_LINK_GOOGLE_MAPS"
  },
  social: {
    instagram: "TU_INSTAGRAM",       // ← Links de redes sociales
    facebook: "TU_FACEBOOK"
  }
}
```

#### 2.2 Cambia Colores (Usa la Tabla Abajo)

```typescript
theme: {
  colors: {
    primary: "#XXXXXX",    // ← Color principal de tu nicho
    secondary: "#XXXXXX",  // ← Color secundario
    accent: "#XXXXXX",     // ← Color de acento
    // El resto déjalos como están
  }
}
```

**Paleta por Nicho:**

| Nicho | primary | secondary | accent |
|-------|---------|-----------|--------|
| Abogados | `#1a365d` | `#2c5282` | `#d4af37` |
| Restaurante | `#d32f2f` | `#f44336` | `#ff9800` |
| Gym/Fitness | `#1976d2` | `#2196f3` | `#00e676` |
| Spa/Belleza | `#880e4f` | `#ad1457` | `#ec407a` |
| Tecnología/SaaS | `#0d47a1` | `#1976d2` | `#00b0ff` |
| Bienes Raíces | `#1b5e20` | `#388e3c` | `#fdd835` |
| Médico/Salud | `#00796b` | `#009688` | `#4db6ac` |
| Educación | `#f57c00` | `#ff9800` | `#ffb74d` |
| Fotografía | `#5e35b1` | `#7e57c2` | `#b39ddb` |

#### 2.3 Habilita/Deshabilita Secciones

```typescript
sections: {
  visibility: {
    hero: true,           // Siempre true
    stats: true,          // Siempre true
    whyChooseUs: true,    // Recomendado
    services: true,       // Siempre true
    testimonials: true,   // Recomendado
    faq: true,            // Recomendado
    ctaFinal: true,       // Siempre true
    footer: true,         // Siempre true
    
    // Opcionales según tu nicho
    gallery: false,       // true para restaurante, gym, fotógrafo
    pricing: false,       // true para gym, SaaS, servicios
    team: false,          // true para agencias, consultoría
    howItWorks: false,    // true para SaaS, servicios complejos
    ctaIntermediate: false, // true para más conversión
    
    // Raramente usadas
    features: false,
    caseStudies: false,
    newsletter: false,
    contactForm: false,
    map: false,
    partners: false
  }
}
```

**Recomendaciones por Nicho:**

| Nicho | Gallery | Pricing | Team | HowItWorks |
|-------|---------|---------|------|------------|
| Abogados | ✅ | ❌ | ⚠️ | ❌ |
| Restaurante | ✅ | ✅ | ❌ | ❌ |
| Gym | ✅ | ✅ | ✅ | ⚠️ |
| SaaS/Tech | ❌ | ✅ | ⚠️ | ✅ |
| Bienes Raíces | ✅ | ❌ | ✅ | ⚠️ |

✅ = Recomendado | ⚠️ = Opcional | ❌ = No necesario

---

### Paso 3: Personaliza Contenido (2 min)

#### 3.1 Hero Section

```typescript
hero: {
  title: {
    main: "TU TÍTULO PRINCIPAL",
    highlight: "Texto Destacado"
  },
  subtitle: "Tu descripción atractiva aquí...",
  cta: {
    primary: {
      text: "TU CTA PRINCIPAL",  // Ej: "Reservar", "Contactar", "Empezar"
      action: "openModal"
    }
  }
}
```

#### 3.2 Stats (Números)

```typescript
stats: {
  items: [
    { value: "10+", label: "Años", icon: "📅" },
    { value: "1000+", label: "Clientes", icon: "👥" },
    { value: "5.0", label: "Rating", icon: "⭐" }
  ]
}
```

#### 3.3 Services (Tus Servicios/Productos)

```typescript
services: {
  title: "Nuestros XXXX",  // Servicios, Platillos, Planes, etc.
  items: [
    {
      icon: "🎯",
      title: "Servicio 1",
      description: "Descripción...",
      features: ["Feature 1", "Feature 2", "Feature 3"]
    },
    // Repite para cada servicio
  ]
}
```

#### 3.4 Testimonios

```typescript
testimonials: {
  items: [
    {
      name: "Juan Pérez",
      text: "Testimonio positivo aquí...",
      rating: 5
    },
    // Añade 2-3 testimonios
  ]
}
```

#### 3.5 FAQ

```typescript
faq: {
  items: [
    {
      question: "¿Pregunta común?",
      answer: "Respuesta clara y útil..."
    },
    // 4-6 preguntas recomendadas
  ]
}
```

---

### Paso 4: Cambia Imágenes (1 min)

Reemplaza las imágenes en: `public/img/`

**Imágenes necesarias:**
- `logo.jpg` (500x500px) - Tu logo
- `ISOTIPO VERS BLANCO.png` - Logo en blanco (para footer)
- `banner1.jpg` (1920x800px) - Imagen principal
- `banner3.jpg` (1920x800px) - Imagen secundaria

**Genera con IA o usa tus propias fotos.**

---

### Paso 5: Guarda y Prueba (30 seg)

1. **Guarda**: `landingConfig.ts`
2. **Refresca**: Navegador (Ctrl + F5)
3. **Prueba**: Desktop y móvil
4. **Ajusta**: Si es necesario

---

## 🎨 Íconos por Nicho

Usa emojis apropiados para cada sección:

### 🏢 Profesional/Corporativo
- `⚖️` Justicia/Legal
- `💼` Negocios
- `📊` Datos/Stats
- `🏆` Logros
- `🎯` Objetivos
- `📈` Crecimiento

### 🍕 Restaurante/Food
- `🍝` Pasta
- `🍕` Pizza
- `🍰` Postres
- `🍷` Vinos
- `👨‍🍳` Chef
- `🌿` Ingredientes

### 💪 Fitness/Gym
- `💪` Fuerza
- `🏃` Cardio
- `🥇` Logros
- `⚡` Energía
- `🎯` Metas
- `🔥` Motivación

### 💻 Tecnología/SaaS
- `🚀` Lanzamiento
- `⚡` Velocidad
- `🔒` Seguridad
- `📱` Apps
- `💻` Tech
- `🎨` Diseño

### 🏠 Bienes Raíces
- `🏠` Casa
- `🏢` Edificios
- `🔑` Llaves
- `📍` Ubicación
- `💰` Precio
- `📊` Inversión

---

## ✅ Checklist de Cambio de Nicho

- [ ] Cambiar `business.name`
- [ ] Cambiar `business.tagline`
- [ ] Actualizar `business.phone` y `email`
- [ ] Configurar `business.social` (redes)
- [ ] Cambiar `theme.colors` (usar tabla de colores)
- [ ] Ajustar `sections.visibility` (activar/desactivar)
- [ ] Personalizar `hero.title` y `subtitle`
- [ ] Actualizar `services.items` (3 servicios)
- [ ] Cambiar `stats.items` (3 números)
- [ ] Personalizar `testimonials.items` (3 testimonios)
- [ ] Actualizar `faq.items` (4-6 preguntas)
- [ ] Cambiar `ctaFinal.title` y `description`
- [ ] Actualizar `footer.tagline`
- [ ] Reemplazar imágenes en `public/img/`
- [ ] Guardar y refrescar navegador
- [ ] Probar en móvil
- [ ] Probar en desktop
- [ ] Verificar todos los enlaces
- [ ] ¡Listo para producción!

---

## 🔥 Tips Rápidos

### ✅ DO (Hacer)
1. ✅ **Usa la paleta de colores** de la tabla
2. ✅ **Activa solo 6-8 secciones** (no todas)
3. ✅ **Máximo 3 servicios** en Services
4. ✅ **3 testimonios** es ideal
5. ✅ **4-6 preguntas** en FAQ

### ❌ DON'T (No Hacer)
1. ❌ No actives todas las secciones (sobrecarga)
2. ❌ No uses más de 3 colores principales
3. ❌ No repitas información en secciones
4. ❌ No uses imágenes gigantes (>1MB)
5. ❌ No toques los archivos .tsx (componentes)

---

## 🎯 Ejemplo Completo (Abogados → Restaurante)

### ANTES (Abogados):
```typescript
name: "Legal Partners"
tagline: "Expertos en Servicios Legales"
primary: "#1a365d"  // Azul marino
hero.title: "Defendemos tus Derechos"
services: ["Derecho Civil", "Penal", "Familiar"]
```

### DESPUÉS (Restaurante):
```typescript
name: "La Cocina Perfecta"
tagline: "Sabor Auténtico Italiano"
primary: "#d32f2f"  // Rojo italiano
hero.title: "Sabores que Enamoran"
services: ["Pastas", "Pizzas", "Postres"]
```

**Tiempo total**: 5 minutos ⚡
**Resultado**: Landing page completamente nueva ✅

---

## 🆘 Si Algo Sale Mal

### Error: Página en blanco
**Solución**: 
1. Abre consola (F12)
2. Busca el error
3. Verifica sintaxis en `landingConfig.ts`
4. Asegúrate de cerrar todas las llaves `{}`

### Error: Sección no aparece
**Solución**:
1. Verifica `visibility: true` para esa sección
2. Verifica que esté en el array `order`
3. Verifica que tenga configuración completa

### Error: Colores no cambian
**Solución**:
1. Usa formato hexadecimal: `#ff0000` ✅
2. NO uses nombres: `"red"` ❌
3. Refresca con Ctrl + F5 (hard refresh)

---

## 📞 Rutas Útiles

- **Landing Nueva**: http://localhost:5173/
- **Landing Original**: http://localhost:5173/original
- **Funnel**: http://localhost:5173/funnel1

---

## 🎉 ¡Listo!

Con estos 5 pasos puedes cambiar de nicho en minutos.

**Recuerda:**
- ✅ Solo edita: `src/config/landingConfig.ts`
- ✅ Cambia imágenes: `public/img/`
- ❌ NO toques: Componentes .tsx

---

**¿Necesitas más ayuda?** Lee `CONFIGURACION.md` (guía completa)
