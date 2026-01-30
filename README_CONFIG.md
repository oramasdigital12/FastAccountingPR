# 🎨 Landing Page Configurable - README

## 🚀 Sistema de Landing Page Universal

Un sistema completo para crear landing pages profesionales para **cualquier nicho** sin tocar código.

---

## ⚡ Inicio Rápido (3 Pasos)

### 1. Ejecutar
```bash
npm install  # Solo la primera vez
npm run dev
```

### 2. Abrir
http://localhost:5173/

### 3. Personalizar
Edita: `src/config/landingConfig.ts`

**¡Eso es todo!** ✨

---

## 📁 Archivo Principal

```
src/config/landingConfig.ts  ← EDITA AQUÍ
```

Este archivo controla **TODO**:
- ✅ Información del negocio (nombre, teléfono, email, redes sociales)
- ✅ Colores y tema (primary, secondary, accent, fuentes)
- ✅ Secciones (habilitar/deshabilitar, reordenar)
- ✅ Contenido (textos, imágenes, CTAs)

---

## 📚 Secciones Disponibles

### ✅ Siempre Incluidas
- **Hero** - Sección principal con título y CTA
- **Stats** - Números que impresionan (15+ años, 500+ clientes)
- **Services** - Servicios o productos principales
- **Testimonials** - Opiniones de clientes
- **FAQ** - Preguntas frecuentes
- **CTA Final** - Llamada a la acción final
- **Footer** - Pie de página con contacto

### 🔧 Opcionales (Habilitar en config)
- **Why Choose Us** - Por qué elegirnos
- **Features** - Características del producto/servicio
- **How It Works** - Cómo funciona (proceso paso a paso)
- **Pricing** - Planes y precios
- **Case Studies** - Casos de éxito
- **Gallery** - Galería de imágenes
- **Team** - Equipo de trabajo
- **CTA Intermediate** - CTA adicional entre secciones
- **Newsletter** - Suscripción a newsletter
- **Contact Form** - Formulario de contacto
- **Map** - Mapa de ubicación
- **Partners** - Logos de clientes/partners

---

## 🎯 Ejemplos por Nicho

### 🏢 Abogados (Actual)
```typescript
visibility: {
  hero: true,
  stats: true,
  whyChooseUs: true,
  services: true,
  testimonials: true,
  faq: true,
  ctaFinal: true
}
```

### 🍕 Restaurante
```typescript
visibility: {
  hero: true,
  stats: true,
  services: true,      // Menú
  gallery: true,       // Fotos de platillos
  testimonials: true,
  pricing: true,       // Precios
  ctaFinal: true
}
```

### 💪 Gym/Fitness
```typescript
visibility: {
  hero: true,
  stats: true,
  services: true,      // Clases
  pricing: true,       // Planes
  team: true,          // Entrenadores
  testimonials: true,
  ctaFinal: true
}
```

### 🏠 Bienes Raíces
```typescript
visibility: {
  hero: true,
  stats: true,
  services: true,      // Propiedades
  gallery: true,       // Fotos
  caseStudies: true,   // Ventas exitosas
  team: true,          // Agentes
  ctaFinal: true
}
```

---

## 🎨 Paleta de Colores por Nicho

| Nicho | Primary | Secondary | Accent | Uso |
|-------|---------|-----------|--------|-----|
| **Abogados** | `#1a365d` | `#2c5282` | `#d4af37` | Profesional y confiable |
| **Restaurante** | `#d32f2f` | `#f44336` | `#ff9800` | Apetitoso y cálido |
| **Gym** | `#1976d2` | `#2196f3` | `#00e676` | Energético y motivador |
| **Spa** | `#880e4f` | `#ad1457` | `#ec407a` | Relajante y elegante |
| **Tech/SaaS** | `#0d47a1` | `#1976d2` | `#00b0ff` | Moderno y tecnológico |
| **Real Estate** | `#1b5e20` | `#388e3c` | `#fdd835` | Confiable y próspero |

---

## 📖 Documentación Completa

Lee el archivo completo: **`CONFIGURACION.md`**

Incluye:
- ✅ Guía detallada de cada sección
- ✅ Ejemplos de código
- ✅ Mejores prácticas
- ✅ Troubleshooting
- ✅ Tips y trucos

---

## 🔄 Cambiar de Nicho (Rápido)

1. **Abre:** `src/config/landingConfig.ts`

2. **Cambia business info:**
   ```typescript
   business: {
     name: "Tu Negocio",
     tagline: "Tu eslogan",
     // ...
   }
   ```

3. **Cambia colores:**
   ```typescript
   theme: {
     colors: {
       primary: "#TU_COLOR",
       // ...
     }
   }
   ```

4. **Ajusta secciones:**
   ```typescript
   sections: {
     visibility: {
       // true = mostrar
       // false = ocultar
     }
   }
   ```

5. **Guarda y refresca** (Ctrl + F5)

---

## 🛠️ Estructura del Proyecto

```
src/
├── config/
│   └── landingConfig.ts       ← ⭐ EDITA AQUÍ
│
├── components/
│   ├── sections/              ← Componentes (NO TOCAR)
│   │   ├── HeroSection.tsx
│   │   ├── StatsSection.tsx
│   │   └── ... (9 secciones)
│   │
│   ├── LeadModal.tsx          ← Modal de captura
│   └── WhatsAppButton.tsx     ← Botón flotante
│
├── pages/
│   ├── ConfigurableLanding.tsx ← Landing principal
│   ├── LandingPage.tsx        ← Landing original
│   └── Funnel1.tsx            ← Funnel alternativo
│
└── App.tsx                     ← Router
```

---

## ✅ Checklist de Personalización

- [ ] Cambiar nombre del negocio
- [ ] Actualizar teléfono y email
- [ ] Configurar redes sociales
- [ ] Cambiar colores del tema
- [ ] Habilitar/deshabilitar secciones
- [ ] Personalizar textos del Hero
- [ ] Actualizar servicios/productos
- [ ] Añadir testimonios reales
- [ ] Configurar preguntas FAQ
- [ ] Cambiar imágenes en `public/img/`
- [ ] Probar en móvil y desktop
- [ ] Verificar enlaces y CTAs

---

## 🎯 Ventajas del Sistema

### Para Desarrolladores
- ✅ **Sin código**: Todo desde config
- ✅ **Reutilizable**: Mismo código, múltiples nichos
- ✅ **Escalable**: Fácil añadir secciones
- ✅ **Mantenible**: Todo centralizado

### Para Clientes
- ✅ **Editable**: Pueden cambiar textos
- ✅ **Flexible**: Habilitar/deshabilitar secciones
- ✅ **Profesional**: Diseño moderno
- ✅ **Responsive**: Funciona en todos los dispositivos

### Para el Negocio
- ✅ **Vender plantillas**: A múltiples clientes
- ✅ **Crear variaciones**: Rápidamente
- ✅ **A/B Testing**: Cambiar configs fácil
- ✅ **Multi-tenant**: Diferentes configs por cliente

---

## 🚨 Importante

### ✅ Archivos QUE DEBES Editar
- `src/config/landingConfig.ts` ← Tu archivo principal
- `public/img/*.jpg` ← Tus imágenes

### ❌ Archivos QUE NO DEBES Tocar
- `src/components/sections/*.tsx` ← Componentes
- `src/pages/ConfigurableLanding.tsx` ← Landing engine
- Todo lo demás (a menos que sepas qué haces)

---

## 🐛 ¿Problemas?

1. **Los cambios no se ven:**
   - Guarda el archivo
   - Refresca con Ctrl + F5

2. **Error en consola:**
   - Verifica sintaxis en `landingConfig.ts`
   - Busca comas faltantes o mal cerradas

3. **Sección no aparece:**
   - Verifica `visibility: true`
   - Verifica que esté en `order`

4. **Más ayuda:**
   - Lee `CONFIGURACION.md` (guía completa)
   - Revisa ejemplos en el código

---

## 📞 Rutas del Proyecto

- **Landing Configurable**: http://localhost:5173/
- **Landing Original**: http://localhost:5173/original
- **Funnel**: http://localhost:5173/funnel1

---

## 🎉 ¡Listo para Producción!

### Build para Producción
```bash
npm run build
```

### Vista Previa del Build
```bash
npm run preview
```

---

**¡Tu sistema de landing page está completo y listo para usar!** 🚀

Edita `landingConfig.ts` y crea landing pages increíbles sin tocar código.
