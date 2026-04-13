# /public/icons/

Agregar los siguientes archivos PNG para la PWA:

- `icon-16.png`   — Favicon small
- `icon-32.png`   — Favicon standard
- `icon-192.png`  — PWA icon (Android home screen)
- `icon-512.png`  — PWA splash screen / store listing

## Generación automática

Ejecutar desde la raíz del proyecto:

```bash
# Instalar sharp (solo para generación, no va al bundle)
npm install -D sharp

# Generar todos los tamaños desde el favicon.svg
node generate-icons.mjs
```

Esto creará todos los PNGs en esta carpeta a partir de `/public/favicon.svg`.

## Diseño personalizado

Para un logo de restaurante más elaborado, reemplazar `favicon.svg` con tu logo
y volver a ejecutar el script. Tamaño de canvas recomendado: 100×100px con padding interno.
