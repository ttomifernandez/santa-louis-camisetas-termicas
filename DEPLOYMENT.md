# 🚀 Guía de Deployment - Santa Louis

Instrucciones paso a paso para pushear a GitHub y deployar en Vercel.

## Paso 1: Preparar el Repositorio en GitHub

### Si aún no existe el repositorio:

1. Ve a [github.com/new](https://github.com/new)
2. Crea un repositorio nuevo llamado `santa-louis-camisetas-termicas`
3. **NO inicialices con README** (ya lo tenemos)
4. Click en "Create repository"

### Si ya existe:

Simplemente copia la URL del repositorio. Será algo como:
```
https://github.com/tu-usuario/santa-louis-camisetas-termicas.git
```

## Paso 2: Push a GitHub

Ejecuta estos comandos en la carpeta del proyecto:

```bash
# Configura el usuario de git (una sola vez)
git config user.email "tu-email@example.com"
git config user.name "Tu Nombre"

# Añade el repositorio remoto
git remote add origin https://github.com/tu-usuario/santa-louis-camisetas-termicas.git

# Renombra la rama a 'main' (si es necesario)
git branch -M main

# Push de todos los commits
git push -u origin main
```

**✅ Tu código está en GitHub**

## Paso 3: Deploy en Vercel (Opción A - Recomendado)

### Método 1: Vercel.com (Visual, fácil)

1. Ve a [vercel.com](https://vercel.com)
2. Click en "New Project"
3. Selecciona "Import Git Repository"
4. Busca y selecciona `santa-louis-camisetas-termicas`
5. Vercel detectará automáticamente que es un sitio estático
6. Click en "Deploy" 🚀

**Listo en ~2 minutos**

Tu sitio estará disponible en:
```
https://santa-louis-camisetas-termicas.vercel.app
```

### Método 2: Vercel CLI (Terminal)

Si prefieres la línea de comandos:

```bash
# Instala Vercel CLI (una sola vez)
npm i -g vercel

# Desde la carpeta del proyecto
vercel

# Sigue las instrucciones interactivas
# Selecciona tu equipo/cuenta
# Deploy automático ✨
```

## Paso 4: Configurar Dominio Personalizado (Opcional)

Si compraste un dominio (ej: `santalouis.com`):

### En Vercel Dashboard:

1. Ve a "Settings" de tu proyecto
2. Click en "Domains"
3. Añade tu dominio personalizado
4. Sigue las instrucciones para apuntar tu DNS

### Configuración DNS (ejemplo con GoDaddy):

1. Ve a tu proveedor de dominios
2. Busca "DNS" o "Nameservers"
3. Apunta el dominio a Vercel:
   ```
   Type: CNAME
   Name: @
   Value: cname.vercel-dns.com
   ```

## Paso 5: Configuración Post-Deploy

### Actualizar meta tags de SEO

En `index.html`, edita la sección `<head>`:

```html
<meta name="description" content="Camisetas térmicas inteligentes. Regulación térmica avanzada...">
<meta name="keywords" content="camisetas térmicas, ropa inteligente...">
<meta name="author" content="Santa Louis">
<meta property="og:title" content="Santa Louis - Camisetas Térmicas">
<meta property="og:image" content="https://santalouis.com/og-image.jpg">
```

### Habilitar Analytics (Opcional)

Añade Google Analytics en el `<head>`:

```html
<script async src="https://www.googletagmanager.com/gtag/js?id=GA_ID"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'GA_ID');
</script>
```

## Verificaciones Finales

- [ ] Sitio carga en HTTPS (candado verde)
- [ ] Responsive en mobile (abre DevTools, Toggle Device Toolbar)
- [ ] Todas las animaciones funcionan
- [ ] Botones de CTA responden
- [ ] FAQ se abre/cierra correctamente
- [ ] Scroll suave funciona
- [ ] No hay errores en consola (F12 → Console)

## Actualizar Código Después del Deploy

Cada vez que hagas cambios:

```bash
# En tu carpeta local
git add .
git commit -m "Descripción del cambio"
git push origin main

# Vercel se actualiza automáticamente en ~1 minuto ⚡
```

## Rollback (Si algo sale mal)

```bash
# Ver historial de deploys
git log --oneline

# Volver a un commit anterior
git revert <commit-hash>
git push origin main

# O forzar un reset (usar con cuidado)
git reset --hard <commit-hash>
git push -f origin main
```

## Troubleshooting

### El sitio no carga después del push
- Espera 2-3 minutos (Vercel está compilando)
- Haz refresh en la página (Ctrl+Shift+R)
- Revisa "Deployments" en Vercel dashboard

### Las fuentes no cargan
- Google Fonts a veces es lento
- Usa DevTools (Network tab) para debuggear
- Fallback automático a fuentes del sistema

### Mobile se ve roto
- Abre DevTools (F12)
- Toggle "Device Toolbar"
- Prueba diferentes dispositivos
- Revisa el CSS responsive (media queries)

### Cambios no aparecen
- Hiciste push a GitHub? ✓
- Vercel detectó el cambio? (ver Deployments)
- Cache del navegador? (Ctrl+Shift+Del)

## Recursos Útiles

- [Vercel Docs](https://vercel.com/docs)
- [GitHub Help](https://docs.github.com)
- [SEO Checklist](https://pagespeed.web.dev/)
- [Chrome DevTools](https://developer.chrome.com/docs/devtools)

## ¿Necesitas Ayuda?

- Vercel: [Vercel Support](https://vercel.com/help)
- GitHub: [GitHub Discussions](https://github.com)
- Este proyecto: Lee el README.md

---

**Listo para lanzar?** 🎉

Después de seguir estos pasos, tu landing page estará en vivo y disponible al mundo.
