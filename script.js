// ==================== SMOOTHSCROLL Y INTERACTIVIDAD ====================

// Toggle FAQ
function toggleFAQ(element) {
    const item = element.parentElement;
    const isActive = item.classList.contains('active');
    
    // Cerrar todos los FAQs abiertos
    document.querySelectorAll('.faq-item').forEach(faqItem => {
        faqItem.classList.remove('active');
    });
    
    // Abrir el FAQ clickeado si no estaba abierto
    if (!isActive) {
        item.classList.add('active');
    }
}

// ==================== OBSERVADOR DE SCROLL ==================== 
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Animar elementos al scroll
document.querySelectorAll('.feature-card, .testimonial-card, .pricing-card').forEach(element => {
    element.style.opacity = '0';
    element.style.transform = 'translateY(20px)';
    element.style.transition = 'all 0.6s ease';
    observer.observe(element);
});

// ==================== FUNCIONALIDAD DE BOTONES ====================
const ctaButton = document.getElementById('ctaButton');
const finalCTA = document.getElementById('finalCTA');

function handleCTA() {
    console.log('🛒 Evento: Usuario iniciando compra');
    // Aquí iría la lógica real de compra o redirección
    alert('¡Gracias por tu interés! Pronto podrás comprar aquí. 🎉');
}

if (ctaButton) ctaButton.addEventListener('click', handleCTA);
if (finalCTA) finalCTA.addEventListener('click', handleCTA);

// ==================== ANALYTICS Y TRACKING ====================
// Rastrear clics y scroll
document.addEventListener('click', (e) => {
    if (e.target.tagName === 'BUTTON' || e.target.tagName === 'A') {
        const text = e.target.textContent || e.target.innerText;
        console.log('📊 Click en:', text);
    }
});

// Rastrear scroll depth
let maxScrollDepth = 0;
window.addEventListener('scroll', () => {
    const scrollDepth = (window.scrollY / (document.documentElement.scrollHeight - window.innerHeight)) * 100;
    if (scrollDepth > maxScrollDepth) {
        maxScrollDepth = scrollDepth;
        if (maxScrollDepth > 25 && maxScrollDepth < 26) console.log('📍 Usuario leyó 25% de la página');
        if (maxScrollDepth > 50 && maxScrollDepth < 51) console.log('📍 Usuario leyó 50% de la página');
        if (maxScrollDepth > 75 && maxScrollDepth < 76) console.log('📍 Usuario leyó 75% de la página');
    }
});

// ==================== ANIMACIÓN DE TIPOGRAFÍA ====================
function animateTitle() {
    const title = document.querySelector('.hero-title');
    if (!title) return;
    
    const words = title.querySelectorAll('.word');
    words.forEach((word, index) => {
        word.style.opacity = '0';
        word.style.transform = 'translateX(-30px)';
        setTimeout(() => {
            word.style.transition = 'all 0.8s ease';
            word.style.opacity = '1';
            word.style.transform = 'translateX(0)';
        }, 100 + index * 200);
    });
}

// Animar cuando carga la página
window.addEventListener('load', animateTitle);

// ==================== EFECTO PARALLAX LIGERO ====================
window.addEventListener('scroll', () => {
    const scrolled = window.scrollY;
    const hero = document.querySelector('.hero');
    const backgroundAnimation = document.querySelector('.background-animation');
    
    if (hero && scrolled < window.innerHeight) {
        hero.style.transform = `translateY(${scrolled * 0.5}px)`;
    }
});

// ==================== SMOOTH SCROLL PARA LINKS ====================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// ==================== DETECCIÓN DE USUARIO MÓVIL ====================
function isMobile() {
    return /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
}

if (isMobile()) {
    document.body.classList.add('is-mobile');
    console.log('📱 Dispositivo móvil detectado');
}

// ==================== PERFORMANCE: LAZY LOADING ====================
if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src || img.src;
                img.classList.add('loaded');
                observer.unobserve(img);
            }
        });
    });

    document.querySelectorAll('img[data-src]').forEach(img => imageObserver.observe(img));
}

// ==================== VALIDACIÓN Y FEEDBACK ====================
console.log('✅ Santa Louis Landing Page - Script cargado correctamente');
console.log('🚀 Optimizado para mobile-first');
console.log('⚡ Animaciones suaves y transiciones modernas');

// ==================== SERVICE WORKER (PARA PWA) ====================
if ('serviceWorker' in navigator && location.protocol === 'https:') {
    // Solo registrar en producción/HTTPS
    // navigator.serviceWorker.register('sw.js').catch(err => console.log('SW error:', err));
}

// ==================== KEYBOARD ACCESSIBILITY ====================
document.addEventListener('keydown', (e) => {
    // Cerrar FAQ con ESC
    if (e.key === 'Escape') {
        document.querySelectorAll('.faq-item').forEach(item => {
            item.classList.remove('active');
        });
    }
    
    // Navegar con Tab
    if (e.key === 'Tab') {
        document.body.classList.add('keyboard-user');
    }
});

// Quitar indicador de keyboard cuando se usa mouse
document.addEventListener('mousedown', () => {
    document.body.classList.remove('keyboard-user');
});
