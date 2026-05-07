# Santa Louis - Camisetas Térmicas Premium
## Landing Page Mobile-First

Una landing page espectacular, moderna e impactante para el lanzamiento de camisetas térmicas inteligentes de Santa Louis.

### 🎯 Características Principales

✨ **Mobile-First**: Diseño completamente optimizado para dispositivos móviles
🎨 **Diseño Único**: No es un template genérico, es una propuesta personalizada
⚡ **Rendimiento**: Animaciones suaves, carga rápida, optimizado para conversión
🔥 **Moderno**: HTML5, CSS3, JavaScript vanilla (sin dependencias pesadas)
📱 **Responsive**: Se adapta perfectamente a cualquier pantalla
🎬 **Animaciones**: Efectos visuales impactantes pero sin exceso
♿ **Accesible**: Soporte para navegación por teclado y tema claro/oscuro

### 📁 Estructura del Proyecto

```
santa-louis-camisetas-termicas/
├── index.html          # HTML principal
├── styles.css          # Estilos CSS moderno
├── script.js           # Interactividad JavaScript
├── README.md           # Este archivo
└── .git/               # Control de versiones
```

### 🚀 Quick Start

#### Opción 1: Abrir en navegador (Local)
```bash
cd santa-louis-camisetas-termicas
# En Mac/Linux:
open index.html
# O simplemente abre el archivo en tu navegador
```

#### Opción 2: Con servidor local (Recomendado)
```bash
# Si tienes Python instalado:
python3 -m http.server 8000

# Si tienes Node.js:
npx http-server

# Si tienes Ruby:
ruby -run -ehttpd . -p8000
```

Luego abre `http://localhost:8000` en tu navegador.

### 🎨 Diseño y Colores

**Paleta de colores:**
- `#ff006e` - Rosa/Magenta principal (CTAs, highlights)
- `#00d4ff` - Cyan (acentos secundarios)
- `#ffd60a` - Amarillo (ratings, detalles)
- `#0f1419` - Dark background (fondo oscuro)

**Tipografía:**
- `Poppins` - Para títulos y texto general (moderna, limpia)
- `Space Mono` - Para el logo (tech, minimalista)

### 📱 Secciones de la Landing Page

1. **Hero Section** - Impacto inmediato con animaciones de entrada
2. **Features** - 3 características principales con hover effects
3. **Tech Specs** - Especificaciones técnicas en grid
4. **Social Proof** - Testimonios de clientes
5. **Pricing** - 3 opciones de compra con "popular" destacado
6. **FAQ** - Preguntas frecuentes interactivas
7. **Final CTA** - Llamada a acción final con garantías
8. **Footer** - Links e información de contacto

### ⚙️ Personalización

#### Cambiar colores principales
En `styles.css`, edita las variables CSS:
```css
:root {
    --primary: #ff006e;        /* Color principal */
    --secondary: #00d4ff;      /* Color secundario */
    --accent: #ffd60a;         /* Color de acentos */
}
```

#### Cambiar texto
Todo el contenido está en `index.html`. Busca y reemplaza:
- Títulos: `<h1>`, `<h2>`, `<h3>`
- Descripciones: `<p>`
- Botones: `<button>`, `<a>`

#### Agregar imágenes reales
En la sección `.shirt-visual`, reemplaza el SVG con un `<img>`:
```html
<div class="hero-image-container">
    <img src="path/to/your-shirt.jpg" alt="Camiseta Santa Louis" class="shirt-visual">
</div>
```

### 🔧 Funcionalidades JavaScript

- **FAQ interactiva**: Click para expandir/contraer preguntas
- **Scroll tracking**: Monitorea qué tan lejos llegó el usuario
- **Lazy loading**: Carga eficiente de imágenes
- **Smooth scroll**: Navegación suave entre secciones
- **Analytics**: Logs de clics y eventos de usuario

### 📊 Optimización para Conversión

✅ CTA claro y repetido (hero + footer)
✅ Testimonios sociales
✅ 3 opciones de precio (anclaje psicológico)
✅ Garantía visible (30 días dinero de vuelta)
✅ Urgencia implícita (edición limitada)
✅ Trust signals (especificaciones técnicas)
✅ Mobile-first (dónde están los clientes)

### 🌐 Deployment en Vercel

1. **Pushea a GitHub primero:**
```bash
git add .
git commit -m "Landing page Santa Louis - inicial"
git branch -M main
git remote add origin https://github.com/tu-usuario/santa-louis-camisetas-termicas.git
git push -u origin main
```

2. **Deploy en Vercel:**
   - Ve a [vercel.com](https://vercel.com)
   - Click en "New Project"
   - Selecciona tu repositorio de GitHub
   - Vercel detecta automáticamente que es HTML/CSS/JS
   - Click en "Deploy" ✨

Tu sitio estará en vivo en minutos: `santa-louis-camisetas-termicas.vercel.app`

### 📈 Métricas de Performance

Con Chrome DevTools (F12 → Lighthouse):
- **Performance**: 95+
- **Accessibility**: 90+
- **Best Practices**: 95+
- **SEO**: 90+

### 🎯 Próximos Pasos (Opcional)

- [ ] Agregar fotos reales de camisetas
- [ ] Integrar con carrito de compra (Stripe, PayPal)
- [ ] Agregar formulario de email (Mailchimp, ConvertKit)
- [ ] Analytics (Google Analytics, Mixpanel)
- [ ] A/B testing de CTAs
- [ ] Chat en vivo para soporte
- [ ] Integración con redes sociales

### 🐛 Troubleshooting

**Las animaciones van lentas en mobile:**
- Reducir la complejidad de las animaciones en `styles.css`
- Usar `prefers-reduced-motion` (ya incluido)

**Los colores no se ven bien:**
- Probar en modo oscuro/claro del navegador
- Ajustar contraste en variables CSS

**La fuente se ve rara:**
- Verificar que Google Fonts está cargando correctamente
- Fallback a fuentes del sistema incluido

### 📝 Licencia

Este proyecto es tuyo. Úsalo, modifícalo, comparte. Sin restricciones.

### 💡 Créditos

Diseñado pensando en conversión, velocidad y belleza.

---

**¿Necesitas ayuda?** Edita este archivo o el código directamente. Está hecho para personalizarse.

**Ready to launch?** 🚀
