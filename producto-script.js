// ===================================
// PRODUCT DETAIL PAGE - JAVASCRIPT
// ===================================

// ===================================
// 1. SIZE SELECTOR
// ===================================
let selectedSize = null;
const sizeButtons = document.querySelectorAll('.size-btn');
const addToCartBtn = document.getElementById('addToCartBtn');

// Initially disable add to cart button
if (addToCartBtn) {
    addToCartBtn.disabled = true;
    addToCartBtn.style.opacity = '0.5';
}

sizeButtons.forEach(btn => {
    btn.addEventListener('click', function() {
        // Remove selected class from all buttons
        sizeButtons.forEach(b => b.classList.remove('selected'));

        // Add selected class to clicked button
        this.classList.add('selected');

        // Store selected size
        selectedSize = this.dataset.size;

        // Enable add to cart button
        if (addToCartBtn) {
            addToCartBtn.disabled = false;
            addToCartBtn.style.opacity = '1';
        }

        console.log('Talla seleccionada:', selectedSize);
    });
});

// ===================================
// 2. ADD TO CART FUNCTIONALITY
// ===================================
if (addToCartBtn) {
    addToCartBtn.addEventListener('click', function() {
        if (!selectedSize) {
            alert('Por favor, selecciona una talla');
            return;
        }

        // Get product info
        const productName = document.querySelector('.product-title-detail').textContent;
        const productPrice = document.querySelector('.product-price-detail').textContent;

        console.log('Agregando al carrito:', {
            producto: productName,
            talla: selectedSize,
            precio: productPrice
        });

        // Visual feedback
        this.textContent = '✓ Agregado al Carrito';
        this.style.backgroundColor = '#4A5043';

        // Update cart count
        const cartCount = document.querySelector('.cart-count');
        if (cartCount) {
            const currentCount = parseInt(cartCount.textContent) || 0;
            cartCount.textContent = currentCount + 1;

            // Animate cart icon
            cartCount.style.transform = 'scale(1.5)';
            setTimeout(() => {
                cartCount.style.transform = 'scale(1)';
            }, 300);
        }

        // Reset button after 2 seconds
        setTimeout(() => {
            this.innerHTML = `
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <circle cx="9" cy="21" r="1"></circle>
                    <circle cx="20" cy="21" r="1"></circle>
                    <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
                </svg>
                Añadir al Carrito
            `;
            this.style.backgroundColor = '#AAB396';
        }, 2000);

        // Here you would typically send the data to your backend/cart system
        // For now, we'll just store it in localStorage
        const cart = JSON.parse(localStorage.getItem('cart')) || [];
        cart.push({
            name: productName,
            size: selectedSize,
            price: productPrice,
            quantity: 1
        });
        localStorage.setItem('cart', JSON.stringify(cart));
    });
}

// ===================================
// 3. THUMBNAIL IMAGE SWITCHING
// ===================================
const thumbnails = document.querySelectorAll('.thumbnail');
const mainImage = document.querySelector('.product-main-image .image-placeholder');

thumbnails.forEach((thumbnail, index) => {
    thumbnail.addEventListener('click', function() {
        // Remove active class from all thumbnails
        thumbnails.forEach(t => t.classList.remove('active'));

        // Add active class to clicked thumbnail
        this.classList.add('active');

        // Update main image
        // In a real implementation, you would change the src of the main image
        if (mainImage) {
            mainImage.innerHTML = `<p>Imagen ${index + 1} de la sandalia Atenas</p>`;

            // Add fade effect
            mainImage.style.opacity = '0';
            setTimeout(() => {
                mainImage.style.opacity = '1';
            }, 100);
        }

        console.log('Mostrando imagen', index + 1);
    });
});

// ===================================
// 4. SIZE GUIDE MODAL
// ===================================
const sizeGuideLink = document.querySelector('.size-guide-link');
const modal = document.getElementById('sizeGuideModal');
const modalClose = document.querySelector('.modal-close');

if (sizeGuideLink && modal) {
    sizeGuideLink.addEventListener('click', function() {
        modal.classList.add('active');
        document.body.style.overflow = 'hidden'; // Prevent background scrolling
    });
}

if (modalClose && modal) {
    modalClose.addEventListener('click', function() {
        modal.classList.remove('active');
        document.body.style.overflow = 'auto';
    });
}

// Close modal when clicking outside
if (modal) {
    modal.addEventListener('click', function(e) {
        if (e.target === modal) {
            modal.classList.remove('active');
            document.body.style.overflow = 'auto';
        }
    });
}

// Close modal with Escape key
document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape' && modal && modal.classList.contains('active')) {
        modal.classList.remove('active');
        document.body.style.overflow = 'auto';
    }
});

// ===================================
// 5. IMAGE ZOOM ON HOVER (Optional)
// ===================================
const mainImageContainer = document.querySelector('.product-main-image');

if (mainImageContainer) {
    mainImageContainer.addEventListener('mouseenter', function() {
        this.style.cursor = 'zoom-in';
    });

    mainImageContainer.addEventListener('click', function() {
        // In a real implementation, you would open a lightbox or zoom view
        console.log('Abrir vista ampliada de la imagen');
    });
}

// ===================================
// 6. UPDATE WHATSAPP LINK WITH PRODUCT INFO
// ===================================
const whatsappBtn = document.querySelector('.whatsapp-btn');
if (whatsappBtn) {
    const productName = document.querySelector('.product-title-detail')?.textContent || 'Atenas';

    // Update WhatsApp link with product info
    const baseUrl = 'https://wa.me/TUNUMERO';
    const message = `Hola, estoy viendo el modelo ${productName} y tengo una duda`;
    whatsappBtn.href = `${baseUrl}?text=${encodeURIComponent(message)}`;
}

// ===================================
// 7. SCROLL ANIMATION FOR PRODUCT INFO
// ===================================
const productInfoDetail = document.querySelector('.product-info-detail');

if (productInfoDetail) {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateX(0)';
            }
        });
    }, { threshold: 0.2 });

    productInfoDetail.style.opacity = '0';
    productInfoDetail.style.transform = 'translateX(20px)';
    productInfoDetail.style.transition = 'opacity 0.6s ease, transform 0.6s ease';

    observer.observe(productInfoDetail);
}

// ===================================
// 8. RELATED PRODUCTS CLICK
// ===================================
const relatedProductCards = document.querySelectorAll('.related-products .product-card');

relatedProductCards.forEach(card => {
    card.addEventListener('click', function() {
        const productName = this.querySelector('.product-name')?.textContent;
        console.log('Navegando a producto relacionado:', productName);

        // In a real implementation, you would navigate to the product page
        // window.location.href = `producto.html?name=${productName}`;
    });

    // Add cursor pointer
    card.style.cursor = 'pointer';
});

// ===================================
// 9. CONSOLE LOG
// ===================================
console.log('%c📦 Página de Producto Cargada', 'color: #AAB396; font-size: 16px; font-weight: bold;');
if (selectedSize) {
    console.log('Talla seleccionada:', selectedSize);
} else {
    console.log('Por favor, selecciona una talla');
}
