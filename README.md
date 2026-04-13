# 🍽️ POINT Restaurant — Menú Online

Landing page de menú digital para el restaurante **POINT**, construida con Astro + Tailwind CSS + TypeScript. Optimizada para **LCP < 1.2s**, alta concurrencia via SSG y experiencia offline con Service Worker.

---

## ✨ Features

| Feature              | Detalle                                                            |
| -------------------- | ------------------------------------------------------------------ |
| ⚡ **SSG puro**      | `output: 'static'` — HTML/CSS/JS pre-generados, sin runtime        |
| 🎯 **LCP < 1.2s**    | Imágenes lazy + `decoding="async"` + Critical CSS inline           |
| 🔍 **Búsqueda live** | Filtro client-side en < 150ms con debounce                         |
| 📱 **Mobile First**  | Breakpoints `xs → sm → md`, diseño táctil                          |
| 🧭 **Nav sticky**    | Scroll horizontal + Intersection Observer para highlight activo    |
| 🟤 **Sin stock**     | Grayscale + overlay + badge automático                             |
| ♿ **Accesibilidad** | ARIA labels, roles, live regions, focus-visible                    |
| 📴 **Offline PWA**   | Service Worker con Cache-first + Network-first por tipo de recurso |
| 🔎 **SEO técnico**   | JSON-LD Schema.org, OG/Twitter cards, canonical, robots            |
| 🎨 **Tipografía**    | Commissioner (display) + Barlow (body) con `font-display: swap`    |

---

## 🗂️ Estructura del Proyecto

```
POINT-restaurant/
├── public/
│   ├── favicon.svg               # Favicon SVG
│   ├── manifest.json             # PWA manifest
│   ├── sw.js                     # Service Worker
│   └── icons/                    # → Agregar icon-192.png, icon-512.png
│
├── src/
│   ├── data/
│   │   └── menu.ts               # ★ Datos del menú + helpers
│   │
│   ├── types/
│   │   └── menu.ts               # Interfaces TypeScript (Producto, Categoria, Menu)
│   │
│   ├── layouts/
│   │   └── Layout.astro          # HTML base, SEO meta, PWA, JSON-LD
│   │
│   ├── components/
│   │   ├── Header.astro          # Hero con logo POINT + botones de contacto
│   │   ├── CategoryNav.astro     # Barra sticky con scroll + Intersection Observer
│   │   ├── ProductCard.astro     # Card de producto con badges y estado
│   │   ├── SearchBar.astro       # Input de búsqueda live + limpiar
│   │   └── Footer.astro          # Información de contacto + legal
│   │
│   ├── pages/
│   │   └── index.astro           # Página principal — ensambla todo
│   │
│   └── styles/
│       └── global.css            # Tailwind base + fuentes + componentes custom
│
├── astro.config.mjs              # Config Astro (static, sharp, compressHTML)
├── tailwind.config.mjs           # Tema POINT (colores, fuentes, animaciones)
├── tsconfig.json                 # TypeScript estricto + path aliases
├── vercel.json                   # Headers de caché + seguridad para Vercel
└── netlify.toml                  # Config equivalente para Netlify
```

---

## 🚀 Setup y Desarrollo

### Requisitos

- **Node.js** ≥ 18.17.0
- **npm** ≥ 9 (o pnpm / yarn)

### Instalación

```bash
# 1. Clonar o descomprimir el proyecto
cd POINT-restaurant

# 2. Instalar dependencias
npm install

# 3. Servidor de desarrollo
npm run dev
# → http://localhost:4321

# 4. Build de producción
npm run build
# → genera /dist con todo estático

# 5. Preview del build
npm run preview
```

---

## 📦 Deployment

### Vercel (recomendado)

```bash
# Con Vercel CLI
npm i -g vercel
vercel deploy

# O conectar el repositorio en vercel.com
# Framework: Astro → detectado automáticamente
```

El archivo `vercel.json` ya configura:

- Headers `Cache-Control: immutable` para `/_astro/*`
- `Cache-Control: no-cache` para `sw.js`
- Headers de seguridad (X-Frame-Options, CSP básico, etc.)

### Netlify

Conectar el repositorio. El `netlify.toml` configura automáticamente build + headers.

---

## 🍽️ Cómo agregar / editar el menú

Todo el contenido vive en **`src/data/menu.ts`**.

### Agregar un producto

```ts
// En src/data/menu.ts, dentro de la categoría correspondiente:
{
  id: 'p-nuevo',                          // único, kebab-case
  nombre: 'Mi nuevo plato',
  descripcion: 'Descripción apetitosa...',
  precio: 6500,                           // en ARS, sin decimales
  imagenUrl: '/images/mi-plato.webp',     // local o URL externa
  disponible: true,
  esVegetariano: false,
  esSinTacc: true,
  esDestacado: false,                     // optional: badge "Chef recomienda"
}
```

### Agregar una categoría

```ts
{
  id: 'sushi',            // kebab-case, usado como anchor y data-attribute
  nombre: 'Sushi',
  descripcion: 'Rolls y nigiri de autor',
  emoji: '🍣',           // aparece en la nav pill
  productos: [ /* ... */ ],
}
```

### Marcar sin stock

Cambiar `disponible: false` en el producto. La card se renderizará con:

- `filter: grayscale(100%)`
- `opacity: 0.5`
- Badge rojo "Sin Stock"
- `aria-label` actualizado para lectores de pantalla

---

## 🖼️ Imágenes — Guía de producción

Las imágenes de ejemplo usan URLs de **Unsplash**. Para producción:

1. Agregar imágenes optimizadas a `/public/images/`
2. Formato recomendado: **WebP**, relación 4:3, mínimo 800×600px
3. Actualizar `imagenUrl` en `menu.ts` a rutas locales: `/images/mi-plato.webp`

> **Opcional**: Si usás el componente `<Image />` de Astro en lugar de `<img>`,
> Astro convierte automáticamente a WebP y genera srcsets. Ver [docs de Astro Image](https://docs.astro.build/en/guides/images/).

---

## 🎨 Personalización del tema

Editar `tailwind.config.mjs`:

```js
colors: {
  POINT: {
    amber: '#D4841A',   // Color acento principal → cambiar acá
    gold:  '#E9A83A',   // Precios y highlights
    ivory: '#F0EDE6',   // Texto principal
    // ...
  }
}
```

---

## 📐 Interfaces TypeScript

```ts
interface Producto {
  id: string;
  nombre: string;
  descripcion: string;
  precio: number;
  imagenUrl: string;
  disponible: boolean;
  esVegetariano: boolean;
  esSinTacc: boolean;
  esDestacado?: boolean; // opcional
  picante?: 0 | 1 | 2 | 3; // opcional
}

interface Categoria {
  id: string;
  nombre: string;
  descripcion: string;
  emoji: string;
  productos: Producto[];
}
```

---

## ⚡ Performance: por qué es rápido

| Técnica                      | Impacto en LCP                  |
| ---------------------------- | ------------------------------- |
| `output: 'static'`           | Sin TTFB de servidor, CDN edge  |
| `compressHTML: true`         | HTML minificado automáticamente |
| `loading="lazy"` en imágenes | Solo carga imágenes visibles    |
| `decoding="async"`           | No bloquea el hilo principal    |
| `font-display: swap`         | Texto visible inmediatamente    |
| CSS inline (critical)        | 0 render-blocking stylesheets   |
| Sin JS para renderizado      | Todo el HTML viene pre-generado |
| Debounce en búsqueda         | 0 re-renders mientras se tipea  |
| Intersection Observer        | Sin `scroll` listener costoso   |

---

## 🛠️ Scripts disponibles

```bash
npm run dev       # Dev server con HMR
npm run build     # Build estático → /dist
npm run preview   # Sirve /dist localmente
npm run astro     # CLI de Astro (astro add, astro check, etc.)
```

---

## 📄 Licencia

MIT — Libre para uso comercial y personal.
