// ===================================
// VERANO ORGÁNICO - BOUTIQUE DE SANDALIAS
// JavaScript para Interactividad
// ===================================

// ===================================
// 1. MOBILE MENU TOGGLE
// ===================================
const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
const nav = document.querySelector('.nav');

if (mobileMenuBtn) {
    mobileMenuBtn.addEventListener('click', () => {
        nav.classList.toggle('active');
        mobileMenuBtn.classList.toggle('active');
    });

    // Cerrar menú al hacer click en un enlace
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            nav.classList.remove('active');
            mobileMenuBtn.classList.remove('active');
        });
    });
}

// ===================================
// 2. STICKY HEADER - Efecto al Scroll
// ===================================
const header = document.getElementById('header');
let lastScroll = 0;

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;

    if (currentScroll > 100) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }

    lastScroll = currentScroll;
});

// ===================================
// 3. SMOOTH SCROLL para Enlaces
// ===================================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));

        if (target) {
            const headerOffset = 80;
            const elementPosition = target.getBoundingClientRect().top;
            const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

            window.scrollTo({
                top: offsetPosition,
                behavior: 'smooth'
            });
        }
    });
});

// ===================================
// 4. CARRITO - Funcionalidad Básica
// ===================================
let cartCount = 0;
const cartCountElement = document.querySelector('.cart-count');

// Función para actualizar el contador del carrito
function updateCartCount(count) {
    cartCount = count;
    if (cartCountElement) {
        cartCountElement.textContent = cartCount;

        // Animación al agregar
        cartCountElement.style.transform = 'scale(1.3)';
        setTimeout(() => {
            cartCountElement.style.transform = 'scale(1)';
        }, 200);
    }
}

// Ejemplo: agregar al carrito (click en productos)
const productCards = document.querySelectorAll('.product-card');
productCards.forEach(card => {
    card.addEventListener('click', (e) => {
        // Solo si no es un enlace o botón específico
        if (!e.target.closest('a') && !e.target.closest('button')) {
            console.log('Producto clickeado:', card.querySelector('.product-name').textContent);
            // Aquí iría la lógica para agregar al carrito
            // updateCartCount(cartCount + 1);
        }
    });
});

// ===================================
// 5. NEWSLETTER FORM
// ===================================
const newsletterForm = document.querySelector('.newsletter-form');

if (newsletterForm) {
    newsletterForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const emailInput = newsletterForm.querySelector('.newsletter-input');
        const email = emailInput.value;

        if (email) {
            // Aquí iría la lógica para enviar el email
            console.log('Newsletter suscripción:', email);

            // Mostrar mensaje de éxito
            alert('¡Gracias por suscribirte! Pronto recibirás nuestras novedades.');
            emailInput.value = '';
        }
    });
}

// ===================================
// 6. INTERSECTION OBSERVER - Animaciones
// ===================================
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observar elementos para animación
document.querySelectorAll('.product-card, .trust-item').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
});

// ===================================
// 7. WHATSAPP BUTTON - Mensaje Dinámico
// ===================================
const whatsappBtn = document.querySelector('.whatsapp-btn');

if (whatsappBtn) {
    // Actualizar el enlace de WhatsApp basado en el producto
    // Este es un ejemplo básico
    whatsappBtn.addEventListener('click', (e) => {
        // El href ya está configurado en el HTML
        // Pero podríamos modificarlo dinámicamente aquí
        console.log('Abriendo WhatsApp...');
    });
}

// ===================================
// 8. LAZY LOADING PARA IMÁGENES (si se agregan)
// ===================================
if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                if (img.dataset.src) {
                    img.src = img.dataset.src;
                    img.classList.remove('lazy');
                    imageObserver.unobserve(img);
                }
            }
        });
    });

    document.querySelectorAll('img.lazy').forEach(img => {
        imageObserver.observe(img);
    });
}

// ===================================
// 9. SCROLL TO TOP BUTTON (Opcional)
// ===================================
function createScrollTopButton() {
    const scrollBtn = document.createElement('button');
    scrollBtn.className = 'scroll-top-btn';
    scrollBtn.innerHTML = '↑';
    scrollBtn.setAttribute('aria-label', 'Volver arriba');
    scrollBtn.style.cssText = `
        position: fixed;
        bottom: 100px;
        right: 30px;
        width: 45px;
        height: 45px;
        background-color: var(--bosque-profundo);
        color: white;
        border: none;
        border-radius: 50%;
        cursor: pointer;
        opacity: 0;
        visibility: hidden;
        transition: all 0.3s ease;
        z-index: 999;
        font-size: 20px;
    `;

    document.body.appendChild(scrollBtn);

    window.addEventListener('scroll', () => {
        if (window.pageYOffset > 500) {
            scrollBtn.style.opacity = '1';
            scrollBtn.style.visibility = 'visible';
        } else {
            scrollBtn.style.opacity = '0';
            scrollBtn.style.visibility = 'hidden';
        }
    });

    scrollBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

// Descomentar para habilitar el botón de scroll to top
// createScrollTopButton();

// ===================================
// 10. CONSOLE LOG - Información
// ===================================
console.log('%c🌿 Verano Orgánico 🌿', 'color: #AAB396; font-size: 20px; font-weight: bold;');
console.log('%cBoutique de Sandalias Artesanales', 'color: #4A5043; font-size: 14px;');
console.log('%cDiseño cargado correctamente', 'color: #AAB396; font-size: 12px;');
