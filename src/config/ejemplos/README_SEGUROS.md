# 🛡️ FuturoSeguro PR - Configuración de Seguros de Vida

## 📋 Descripción

Configuración completa para una agencia de seguros de vida y anualidades en Puerto Rico. Diseñada para agentes independientes o agencias que ofrecen múltiples productos de protección familiar y planificación de retiro.

---

## 🎨 Branding

### Paleta de Colores
- **Azul Navy** (`#0a2463`) - Confianza, seguridad y profesionalismo
- **Verde Esmeralda** (`#2a9d8f`) - Crecimiento, estabilidad financiera
- **Dorado Suave** (`#f4a261`) - Prosperidad y calidad premium
- **Gris Claro** (`#f8f9fa`) - Claridad y limpieza
- **Negro** (`#1a1a1a`) - Texto principal

### Concepto Visual
- **Moderno y Profesional**: Layout limpio con espacios amplios
- **Confiable**: Uso de azul navy como color dominante
- **Familiar**: Imágenes de familias felices y protegidas
- **Orientado a Resultados**: Stats y testimonios prominentes

---

## 🖼️ Imágenes Requeridas

Todas las imágenes deben estar en: `/public/img/seguros/`

| Archivo | Dimensiones | Descripción |
|---------|-------------|-------------|
| `logo.jpg` | 200x200px | Logo circular con escudo de protección |
| `hero.jpg` | 1920x1080px | Familia feliz y protegida |
| `banner1.jpg` | 1200x400px | Familia con niños sonriendo |
| `banner2.jpg` | 1200x400px | Pareja de retirados disfrutando |
| `testimonial1.jpg` | 300x300px | María González - Maestra |
| `testimonial2.jpg` | 300x300px | Carlos Ortiz - Ingeniero |
| `testimonial3.jpg` | 300x300px | Ana Rodríguez - Empresaria |
| `testimonial4.jpg` | 300x300px | Luis Martínez - Contador |

---

## 🚀 Cómo Activar Esta Configuración

### Opción 1: Reemplazar Configuración Actual
```bash
# Copia el contenido completo de segurosConfig.ts
# Pega en src/config/landingConfig.ts
# Guarda el archivo
```

### Opción 2: Desde la Terminal
```bash
cp src/config/ejemplos/segurosConfig.ts src/config/landingConfig.ts
```

Luego refresca el navegador (Ctrl + Shift + R).

---

## 📦 Productos/Servicios Incluidos

### 1. **Seguro de Vida a Término**
- Protección temporal (10, 20, 30 años)
- Ideal para hipotecas y reemplazo de ingresos
- Desde $25/mes
- **Más Popular**

### 2. **Seguro de Vida Permanente**
- Cobertura de por vida
- Acumulación de valor en efectivo
- Whole Life, Universal Life, IUL

### 3. **Anualidades para el Retiro**
- Ingresos garantizados de por vida
- Fijas, indexadas y variables
- Protección contra volatilidad del mercado

### 4. **Seguro de Incapacidad**
- Protección de ingresos
- Reemplazo de 50-70% del salario
- Cobertura hasta edad de retiro

### 5. **Cuidado a Largo Plazo**
- Nursing home y assisted living
- Home care coverage
- Híbridos con seguro de vida

### 6. **Análisis de Necesidades GRATIS**
- Gap analysis profesional
- Revisión de pólizas actuales
- Sin costo ni compromiso

---

## 📊 Secciones Incluidas

✅ **Header** - Navegación con logo y CTA  
✅ **Hero** - Mensaje principal con dual CTAs  
✅ **Stats** - 15+ años, 5,000+ familias, $50M+ protección  
✅ **Por Qué Elegirnos** - 6 razones con iconos  
✅ **Servicios** - 6 productos con features y CTAs  
✅ **Testimonios** - 4 casos de éxito reales  
✅ **CTA Intermedio** - "Desde $25/mes"  
✅ **FAQ** - 8 preguntas frecuentes  
✅ **CTA Final** - Urgencia y dual action  
✅ **Footer** - 3 columnas + contacto  

---

## 🎯 Estrategia de Marketing

### Mensajes Clave
1. **Protección Familiar** - "Protege a los que más amas"
2. **Accesibilidad** - "Desde $25/mes" (para jóvenes)
3. **Experiencia Local** - "15+ años en Puerto Rico"
4. **Sin Presión** - "Sin compromiso ni visitas de presión"
5. **Múltiples Opciones** - "Comparamos 15+ aseguradoras"

### Buyer Personas

**Persona 1: Joven Profesional (25-35)**
- Recién casado o con hijos pequeños
- Preocupado por hipoteca y educación de hijos
- Busca: Término 20-30 años, cobertura $250K-$500K
- Pain Point: "¿Qué pasa con mi familia si me pasa algo?"

**Persona 2: Adulto Establecido (40-55)**
- Ingresos estables, pensando en retiro
- Busca: Vida permanente + anualidades
- Pain Point: "¿Tendré suficiente dinero en el retiro?"

**Persona 3: Pre-Retirado (55-65)**
- Cerca del retiro, preocupado por cuidado a largo plazo
- Busca: Anualidades + long-term care
- Pain Point: "¿Cómo pago nursing home sin arruinarme?"

### CTAs Principales
- **"Cotización Gratis"** (sin fricción)
- **"Consulta Gratis"** (para asesoría)
- **"Llamar: (787) 555-8888"** (acción inmediata)

---

## ✅ Checklist de Personalización

Antes de lanzar, actualiza:

- [ ] Nombre del negocio (si no te gusta "FuturoSeguro PR")
- [ ] Número de teléfono: `(787) 555-8888`
- [ ] WhatsApp: `17875558888`
- [ ] Email: `info@futuroseguropr.com`
- [ ] Dirección física real
- [ ] Número de licencia en footer
- [ ] Links de redes sociales
- [ ] Testimonios con clientes reales (nombres y fotos)
- [ ] Estadísticas reales (años, familias, protección)
- [ ] Precios según tu mercado actual
- [ ] Todas las imágenes en `/public/img/seguros/`

---

## 🧪 Testing

### Prueba Estos Flujos:

1. **Lead Generation**:
   - Click en "Cotización Gratis" → Modal abre
   - Llenar formulario → Datos van a CRM
   - WhatsApp button → Abre chat

2. **Navegación**:
   - Menú funciona en mobile y desktop
   - Todos los links internos (#servicios, #faq)
   - CTAs llevan a la acción correcta

3. **Responsive**:
   - Mobile (375px)
   - Tablet (768px)
   - Desktop (1920px)

4. **SEO Básico**:
   - Título de pestaña: "FuturoSeguro PR"
   - Favicon: Logo de seguros
   - Alt text en todas las imágenes

---

## 💡 Tips de Conversión

### Aumenta Conversiones Con:

1. **Urgencia Suave**
   - "Las primas aumentan con la edad"
   - "Protege tu familia hoy, no mañana"

2. **Social Proof**
   - "5,000+ familias protegidas"
   - Testimonios con nombres reales
   - Stats impresionantes ($50M+ protección)

3. **Reducir Fricción**
   - "Sin examen médico" (para ciertas pólizas)
   - "Sin compromiso"
   - "Cotización en 2 minutos"

4. **Educación**
   - FAQ extenso y claro
   - Blog con artículos útiles
   - Calculadora de necesidades

5. **Seguimiento**
   - Email con cotización en PDF
   - Recordatorio a los 3 días
   - Llamada de seguimiento (no agresiva)

---

## 📞 Integración CRM

Esta config envía leads con los siguientes campos:

```javascript
{
  fullName: "Nombre completo",
  email: "email@ejemplo.com",
  phone: "7875551234",
  message: "Interesado en seguro de vida a término",
  source: "Landing Page - segurosConfig",
  context: "cotización de seguro de vida" // o el servicio específico
}
```

Asegúrate de que tu CRM capture el campo `context` para saber qué producto interesa al lead.

---

## 🔄 Mantenimiento

### Actualiza Regularmente:

- **Testimonios**: Agrega nuevos casos de éxito cada 3-6 meses
- **Stats**: Actualiza números (familias, protección total) trimestralmente
- **Precios**: Revisa ejemplos de precios anualmente
- **FAQ**: Agrega nuevas preguntas según lo que clientes preguntan
- **Leyes**: Actualiza info legal si cambian regulaciones en PR

---

## 📈 Métricas a Monitorear

- **Tasa de Conversión**: Meta 2-5% (leads/visitantes)
- **CTR del Hero CTA**: Meta 15-25%
- **Tiempo en Página**: Meta 2+ minutos
- **Bounce Rate**: Meta <50%
- **Leads por Mes**: Depende de tu tráfico

---

## 🆘 Soporte

¿Necesitas ayuda?
- Revisa el código en `src/config/ejemplos/segurosConfig.ts`
- Compara con otros configs (abogado, gym, contabilidad)
- Todos los componentes son reutilizables y probados

---

**¡Buena suerte protegiendo familias en Puerto Rico! 🛡️🇵🇷**
