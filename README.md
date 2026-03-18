# Repuestos Honda Lineales Perú

Sitio web profesional, responsivo y optimizado para ventas de **repuestos originales y de calidad** para motos lineales Honda. Pensado para el mercado peruano (español Perú, móvil primero).

## Características

- **Página de inicio**: Hero, categorías, modelos compatibles, promociones, sección de confianza y testimonios.
- **Catálogo**: Filtros por categoría, modelo de moto y precio; vista cuadrícula o lista.
- **Ficha de producto**: Imagen, descripción, compatibilidad, precio, añadir al carrito y comprar ahora.
- **Carrito y checkout**: Resumen, cantidades, envío (domicilio o retiro), métodos de pago (transferencia, Yape, Plin, tarjeta).
- **Diseño**: Paleta Honda (rojo, negro, blanco), tipografía Roboto, 100 % responsivo (móvil primero).
- **SEO**: Meta título y descripción con palabras clave (repuestos Honda Perú, repuestos originales motos Honda, etc.), `lang="es-PE"`.

## Requisitos técnicos

- **Plataforma**: React + Vite (código exportable/adaptable a WordPress + Elementor si se desea).
- **Responsividad**: Adaptable a móvil, tablet y escritorio; prioridad en experiencia móvil.
- **Velocidad**: Carga optimizada (imágenes con `aspect-ratio` y placeholders, CSS modular, build minificado).
- **Seguridad**: Preparado para SSL; integración de pasarelas de pago según normativa peruana.

## Instalación y configuración

### 1. Clonar e instalar dependencias

```bash
git clone <url-del-repositorio>
cd respuestos_moto
npm install
```

### 2. Ejecutar en desarrollo

```bash
npm run dev
```

Abre [http://localhost:5173](http://localhost:5173) en el navegador.

### 3. Build para producción

```bash
npm run build
```

La salida queda en `dist/`. Despliega ese contenido en tu hosting (HTTPS recomendado).

### 4. Configuración recomendada

- **WhatsApp**: En `src/components/Header.jsx` cambia `WHATSAPP_NUMERO` (ej: `51987654321`) y el mensaje por defecto.
- **Datos de productos**: Sustituye o amplía `src/data/products.js` por una API o CMS (WordPress REST, Strapi, etc.).
- **Imágenes**: Añade imágenes en `public/img/` (ej: `repuesto-freno.jpg`) y actualiza las rutas en los datos; usa formatos WebP y tamaños adecuados para carga rápida.
- **Pasarelas de pago**: En checkout, integra Webpay Plus, PayU o Mercado Pago según tu proveedor; el flujo actual es un formulario de datos + confirmación simulada.
- **Envíos**: Conecta con Servientrega, Oca u otra API de envíos para calcular costos en el paso de checkout.

## Estructura del proyecto

```
respuestos_moto/
├── public/           # Assets estáticos (favicon, imágenes)
├── src/
│   ├── components/   # Header, Footer, Hero, Categories, etc.
│   ├── context/     # CartContext (carrito global)
│   ├── data/        # products.js (catálogo y modelos)
│   ├── pages/       # Home, Catalog, Product, Cart, Checkout
│   ├── App.jsx      # Rutas principales
│   ├── main.jsx
│   └── index.css    # Estilos globales y variables Honda
├── index.html       # SEO: meta, title, lang=es-PE
├── vite.config.js
└── package.json
```

## Rutas

| Ruta | Descripción |
|------|-------------|
| `/` | Inicio |
| `/catalogo` | Catálogo con filtros (query: `?categoria=`, `?modelo=`, `?q=`) |
| `/producto/:id` | Ficha de producto |
| `/carrito` | Carrito de compras |
| `/checkout` | Datos de envío y pago, confirmación |

## Integraciones sugeridas

- **Pagos**: Webpay Plus (Transbank), PayU, Mercado Pago (Yape, Plin, tarjeta).
- **Envíos**: APIs de Servientrega, Oca u otras para cálculo de costo.
- **WhatsApp Business**: Enlace en header; opcional: widget flotante y API para notificaciones.
- **Analytics**: Google Analytics 4 o similar para conversiones y tráfico.

## Licencia

Uso interno / proyecto privado. Ajustar según necesidad.
