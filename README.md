# 🌿 Verano Orgánico - Boutique de Sandalias

Sitio web semi-minimalista, cálido y natural para una boutique de sandalias artesanales.

## 📋 Descripción del Proyecto

**Verano Orgánico** es un sitio web diseñado para una boutique de sandalias artesanales que evoca materiales naturales como lino, piel y yute. El diseño se aleja del blanco clínico para ofrecer una experiencia más acogedora y orgánica.

### Concepto de Diseño

- **Estilo**: Semi-minimalista, cálido y natural
- **Objetivo**: Que el producto respire y la navegación transmita calma
- **Inspiración**: Materiales naturales, verano mediterráneo, artesanía

## 🎨 Paleta de Colores "Verano Orgánico"

| Rol | Nombre | Código HEX | Uso Principal |
|-----|--------|------------|---------------|
| Base (60%) | Vainilla Suave | `#F9F7F2` | Fondo general de la página |
| Marca (30%) | Verde Salvia | `#AAB396` | Botones, iconos, elementos interactivos |
| Soporte | Beige Arena | `#EBE5D9` | Fondos secundarios, tarjetas |
| Texto (10%) | Bosque Profundo | `#4A5043` | Textos, títulos, bordes |

### Variables CSS

```css
--vainilla-suave: #F9F7F2;
--verde-salvia: #AAB396;
--beige-arena: #EBE5D9;
--bosque-profundo: #4A5043;
```

## 🔤 Tipografía

- **Títulos (H1, H2, H3)**: Playfair Display (Serif elegante)
- **Cuerpo de texto**: Lato (Sans Serif limpia)
- **Color de texto**: Bosque Profundo (#4A5043)

## 📁 Estructura del Proyecto

```
sandalias-boutique-muestra/
├── index.html                 # Página principal
├── producto.html              # Página de detalle de producto
├── styles.css                 # Estilos principales
├── producto-styles.css        # Estilos de página de producto
├── script.js                  # JavaScript principal
├── producto-script.js         # JavaScript de producto
└── README.md                  # Este archivo
```

## 🌐 Páginas del Sitio

### 1. Página Principal (index.html)

Incluye:

- **Header Sticky**: Navegación que se mantiene visible al hacer scroll
- **Hero Section**: Imagen lifestyle con CTA principal
- **Trust Section**: Información de envío, devoluciones y artesanía
- **Grid de Productos**: Catálogo de 6 productos con efectos hover
- **About Section**: Historia de la marca
- **Footer**: Enlaces, newsletter y redes sociales
- **WhatsApp Button**: Botón flotante para contacto directo

### 2. Página de Producto (producto.html)

Incluye:

- **Breadcrumb**: Navegación contextual
- **Galería de Imágenes**: Imagen principal + thumbnails
- **Información del Producto**: Título, precio, descripción
- **Selector de Tallas**: Botones interactivos (35-42)
- **Guía de Tallas**: Modal con tabla de medidas
- **Botón "Añadir al Carrito"**: Ancho completo en móvil
- **Features**: Envío, devoluciones, artesanía
- **Accordion de Detalles**: Materiales, cuidados, envíos
- **Productos Relacionados**: Sugerencias adicionales

## 🎯 Características Principales

### Design Features

1. **Mobile First**: Diseño optimizado para dispositivos móviles
2. **Sticky Header**: Navegación siempre visible
3. **Product Hover Effects**: Cambio de imagen al pasar el mouse
4. **Smooth Scroll**: Navegación suave entre secciones
5. **Responsive Grid**: Se adapta a diferentes tamaños de pantalla
6. **WhatsApp Integration**: Botón flotante con colores de marca

### UX Features

1. **Size Guide Modal**: Guía interactiva para medir el pie
2. **Interactive Size Selector**: Visual feedback en selección de talla
3. **Cart Counter**: Actualización en tiempo real
4. **Smooth Animations**: Transiciones suaves y elegantes
5. **Accessibility**: Focus states y aria-labels
6. **Newsletter Form**: Suscripción al pie de página

## 🚀 Cómo Usar

### Instalación

1. Clona el repositorio:
   ```bash
   git clone [URL_DEL_REPOSITORIO]
   ```

2. Abre `index.html` en tu navegador
   - No requiere instalación de dependencias
   - No requiere servidor local (aunque se recomienda)

### Servidor Local (Recomendado)

Para desarrollo, puedes usar cualquier servidor local:

```bash
# Python 3
python -m http.server 8000

# Node.js (http-server)
npx http-server

# PHP
php -S localhost:8000
```

Luego abre `http://localhost:8000` en tu navegador.

## 🛠️ Personalización

### Cambiar Colores

Edita las variables CSS en `styles.css`:

```css
:root {
    --vainilla-suave: #F9F7F2;    /* Tu color base */
    --verde-salvia: #AAB396;       /* Tu color de marca */
    --beige-arena: #EBE5D9;        /* Tu color de soporte */
    --bosque-profundo: #4A5043;    /* Tu color de texto */
}
```

### Cambiar Tipografía

1. Actualiza los enlaces de Google Fonts en el `<head>`:
   ```html
   <link href="https://fonts.googleapis.com/css2?family=TU_FUENTE&display=swap" rel="stylesheet">
   ```

2. Modifica las variables en `styles.css`:
   ```css
   --font-serif: 'Tu Fuente Serif', serif;
   --font-sans: 'Tu Fuente Sans', sans-serif;
   ```

### Personalizar WhatsApp

Reemplaza `TUNUMERO` con tu número de WhatsApp (con código de país):

```html
<a href="https://wa.me/521234567890?text=Hola..."
```

Formato: `521234567890` (52 para México, 1 para USA, etc.)

### Agregar Productos

En `index.html`, duplica este bloque dentro de `.products-grid`:

```html
<article class="product-card">
    <div class="product-image-wrapper">
        <div class="product-image" style="background-image: url('ruta/imagen.jpg')"></div>
        <div class="product-image-hover" style="background-image: url('ruta/imagen-hover.jpg')"></div>
    </div>
    <div class="product-info">
        <h3 class="product-name">Nombre del Producto</h3>
        <p class="product-price">$XX.00</p>
    </div>
</article>
```

### Agregar Imágenes Reales

1. Crea una carpeta `images/` en la raíz del proyecto
2. Coloca tus imágenes (recomendado formato .webp para mejor rendimiento)
3. Reemplaza los placeholders:

```html
<!-- Antes -->
<div class="product-image product-image-1"></div>

<!-- Después -->
<div class="product-image" style="background-image: url('images/sandalia-atenas.webp')"></div>
```

## 📱 Responsive Breakpoints

- **Mobile Small**: < 480px
- **Mobile**: < 768px
- **Tablet**: 768px - 992px
- **Desktop**: > 992px
- **Large Desktop**: > 1400px

## 🎨 Componentes Principales

### Header
- Logo
- Navegación
- Iconos (Búsqueda, Cuenta, Carrito)
- Menu móvil (hamburguesa)

### Hero
- Título principal
- Subtítulo
- CTA button
- Imagen lifestyle

### Product Grid
- Cards con hover effect
- Badges "Nuevo"
- Nombre y precio

### Product Detail
- Galería de imágenes
- Selector de tallas
- Add to cart button
- Product features
- Details accordion

### Footer
- 4 columnas (Info, Enlaces, Legal, Newsletter)
- Redes sociales
- Copyright

## ⚡ Optimizaciones

### Rendimiento

1. **Usa imágenes .webp**: Mejor compresión que JPG/PNG
2. **Lazy loading**: Implementado para imágenes
3. **Minificación**: Minifica CSS y JS para producción
4. **CDN**: Considera usar CDN para Google Fonts

### SEO

1. **Meta tags**: Incluidos en el `<head>`
2. **Semantic HTML**: Uso de etiquetas semánticas
3. **Alt texts**: Agrega alt text a todas las imágenes
4. **Structured data**: Considera agregar Schema.org para productos

## 🔐 Seguridad

- No incluye procesamiento de pagos (integrar según necesidad)
- localStorage solo para demo del carrito
- Implementar HTTPS en producción
- Validar inputs en formularios

## 📝 Notas de Fotografía

- Usa fondos similares a `#F9F7F2` (Vainilla Suave)
- O recorta productos en PNG transparente
- Evita cuadros blancos sobre el fondo crema
- Iluminación natural para mantener la estética orgánica

## 🛒 Próximos Pasos / Roadmap

- [ ] Integración con sistema de e-commerce (Shopify, WooCommerce, etc.)
- [ ] Implementar carrito de compras funcional
- [ ] Sistema de pagos (Stripe, PayPal, MercadoPago)
- [ ] Backend para gestión de productos
- [ ] Panel de administración
- [ ] Sistema de usuarios y login
- [ ] Wishlist / Lista de deseos
- [ ] Búsqueda y filtros de productos
- [ ] Sistema de reviews y calificaciones
- [ ] Multi-idioma

## 🤝 Contribuir

Si deseas contribuir al proyecto:

1. Fork el repositorio
2. Crea una rama para tu feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

## 📄 Licencia

Este proyecto es un ejemplo de diseño para propósitos educativos y de demostración.

## 📞 Contacto

Para preguntas sobre el diseño o implementación, contacta a través de:
- WhatsApp: [Tu número]
- Email: [Tu email]
- Instagram: [@verano_organico]

---

**Hecho con ❤️ para Verano Orgánico**

*Sandalias artesanales hechas a mano con materiales naturales*
