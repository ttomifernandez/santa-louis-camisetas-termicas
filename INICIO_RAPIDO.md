# ⚡ Inicio Rápido - Santa Louis Landing Page

**¿Quieres empezar en 5 minutos? Aquí va.**

---

## 🚀 3 Pasos para Lanzar

### Paso 1: Ver tu sitio localmente (2 min)

```bash
cd santa-louis-camisetas-termicas

# Opción A: Si tienes Python 3
python3 -m http.server 8000

# Opción B: Si tienes Node.js
npx http-server

# Opción C: Si tienes Ruby
ruby -run -ehttpd . -p8000
```

Luego abre en el navegador:
```
http://localhost:8000
```

**✅ Verás la landing page completa, animaciones y todo.**

---

### Paso 2: Pushear a GitHub (3 min)

1. **Crea un repo en GitHub:**
   - Ve a https://github.com/new
   - Nombre: `santa-louis-camisetas-termicas`
   - NO inicialices con README
   - Click "Create repository"

2. **Copia estos comandos:**
   ```bash
   cd santa-louis-camisetas-termicas
   
   # Configura git
   git config user.email "tu-email@example.com"
   git config user.name "Tu Nombre"
   
   # Añade el repositorio (reemplaza USUARIO)
   git remote add origin https://github.com/USUARIO/santa-louis-camisetas-termicas.git
   git branch -M main
   git push -u origin main
   ```

**✅ Tu código está en GitHub.**

---

### Paso 3: Deploy en Vercel (1 min)

1. Ve a https://vercel.com
2. Click **"New Project"**
3. Selecciona **"Import Git Repository"**
4. Busca y elige `santa-louis-camisetas-termicas`
5. Click **"Deploy"** ✨

**✅ Tu sitio está en vivo en ~2 minutos.**

Tu URL será algo como:
```
https://santa-louis-camisetas-termicas.vercel.app
```

---

## 📝 Personalización Rápida

### Cambiar el título/nombre
En `index.html`, línea 4:
```html
<title>Santa Louis - Camisetas Térmicas Premium</title>
```

### Cambiar colores
En `styles.css`, líneas 2-10:
```css
--primary: #ff006e;          /* Rosa - Cambiar aquí */
--secondary: #00d4ff;        /* Cyan - Cambiar aquí */
```

### Cambiar texto del hero
En `index.html`, busca:
```html
<h1 class="hero-title">
    <span class="word">Temperatura</span>
    <span class="word">bajo</span>
    <span class="word">control</span>
</h1>
```

### Cambiar precio
En `index.html`, busca `<p class="price">` y edita:
```html
<p class="price"><span class="currency">$</span>49</p>
```

---

## 🎯 Checklist Mínimo

- [ ] Probé localmente (veo las animaciones)
- [ ] Pusheé a GitHub
- [ ] Deployé en Vercel
- [ ] El sitio está en vivo en HTTPS
- [ ] Probé en celular (se ve bien)
- [ ] Los botones funcionan

---

## 📚 Documentación Completa

Cuando necesites más detalles:

- **Cómo funciona el proyecto:** → `README.md`
- **GitHub + Vercel paso a paso:** → `DEPLOYMENT.md`
- **Estrategia de marketing:** → `MARKETING.md`
- **Validación completa:** → `CHECKLIST.md`

---

## 🆘 Troubleshooting Rápido

### "No puedo abrir localhost:8000"
```bash
# Asegúrate de estar en la carpeta correcta
cd santa-louis-camisetas-termicas

# Intenta en puerto diferente
python3 -m http.server 3000
# Abre http://localhost:3000
```

### "El push a GitHub falla"
```bash
# Verifica que git está configurado
git config user.email
git config user.name

# Si no está, configura:
git config user.email "tu-email@example.com"
git config user.name "Tu Nombre"
```

### "Vercel dice 'Build failed'"
- Espera 2-3 minutos (a veces tarda)
- Recarga la página
- Verifica que los archivos están en el repo

### "Mobile se ve roto"
- Abre DevTools (F12)
- Toggle Device Toolbar (Ctrl+Shift+M)
- Prueba en diferentes resoluciones

---

## 🎨 ¿Quieres cambiar el diseño?

**Sin tocar código:**
1. Colores: Edita variables en `styles.css`
2. Texto: Edita `index.html`
3. Fuentes: Busca "Poppins" en `styles.css`

**Con código:**
- CSS: `styles.css` (está bien comentado)
- HTML: `index.html` (estructura clara)
- JavaScript: `script.js` (sin dependencias)

---

## ✨ Lo Mejor del Proyecto

✅ **Sin dependencias pesadas** - Solo HTML, CSS, JavaScript
✅ **Animaciones impactantes** - Se ve profesional
✅ **Mobile-first de verdad** - Se ve bien en celular
✅ **Listo para convertir** - Diseño pensado para ventas
✅ **Fácil de personalizar** - Todo es editable
✅ **Git + GitHub ready** - Control de versiones limpio
✅ **Documentación completa** - No te quedas sin saber qué hacer

---

## 🚀 ¿Qué hacer después?

**Esta semana:**
- [ ] Lanza el sitio (GitHub + Vercel)
- [ ] Comparte el link
- [ ] Recopila feedback

**Este mes:**
- [ ] Reemplaza imágenes/texto
- [ ] Instala Google Analytics
- [ ] Haz A/B testing de precios

**A largo plazo:**
- [ ] Integra pagos (Stripe)
- [ ] Añade email capture (Mailchimp)
- [ ] Corre campañas de ads
- [ ] Optimize constantemente

---

## 💬 ¿Preguntas?

Lee la documentación en orden:
1. **DEPLOYMENT.md** - Si quieres usar GitHub/Vercel
2. **README.md** - Si quieres entender el proyecto
3. **MARKETING.md** - Si quieres vender más
4. **CHECKLIST.md** - Si quieres validar todo

---

## 🎉 ¡Listo!

Tu landing page está lista. Solo:
1. Personaliza si quieres
2. Pushea a GitHub
3. Deploy en Vercel
4. ¡A vender!

```bash
# Último comando para confirmar que todo está OK
git log --oneline && echo "✅ Proyecto listo!"
```

---

**Made with ❤️ para Santa Louis**

🚀 **¡A conquistar el mundo con camisetas térmicas!**
