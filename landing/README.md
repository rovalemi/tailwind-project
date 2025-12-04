# Landing de Videojuegos Multiplataforma

Implementación completa del encargo de la Parte 10 del tutorial de Tailwind v4.1.

## Estructura

```
landing/
├── index.html          # Landing page principal
├── src/
│   ├── style.css      # Tailwind v4.1 con @theme y @layer components
│   └── main.js        # Funcionalidad: dark mode, filtros, validación
└── public/
    └── img/           # Imágenes de juegos (placeholders)
```

## Características implementadas

✅ **Hero section** con CTA de suscripción  
✅ **Newsletter** con formulario de suscripción  
✅ **Catálogo de juegos** con filtros por plataforma (PC, PS, Xbox, Switch, Mobile)  
✅ **Calendario de torneos** del mes en curso  
✅ **Ranking** de muestra con tabla accesible  
✅ **Formulario** para prensa y creadores con validación nativa  
✅ **FAQ** con 4 preguntas frecuentes  

## Accesibilidad (WCAG AA)

- ✅ Contraste adecuado en todos los textos
- ✅ Focus visible en todos los elementos interactivos
- ✅ Semántica HTML correcta (header, main, section, nav, footer)
- ✅ Labels y aria-labels en formularios
- ✅ Navegación por teclado funcional
- ✅ Tabla accesible con roles y aria-labels

## Dark Mode

- ✅ Respeta la preferencia del sistema automáticamente
- ✅ Toggle manual persistente (localStorage)
- ✅ Botón de toggle en el header

## Responsive

- ✅ Diseño desde 360px
- ✅ 1 columna en móvil
- ✅ 2 columnas en md (768px+)
- ✅ 3 columnas en lg (1024px+) para el catálogo

## Componentes Tailwind

Todos los componentes están definidos en `@layer components`:

- `.btn` / `.btn-primary` / `.btn-ghost` - Botones
- `.chip` - Chips para filtros y tags
- `.panel` - Paneles/cards
- `.table-lite` - Tabla accesible
- `.cta-glow` - Efecto glow en hover
- `.card` / `.card-title` - Cards de sección

## Cómo ejecutar

1. Asegúrate de tener el servidor de desarrollo corriendo (Vite)
2. Navega a `/landing/index.html`
3. O abre directamente el archivo en el navegador

## Notas

- Las imágenes usan placeholders de `via.placeholder.com` por ahora
- El formulario muestra alertas de demo (no envía datos reales)
- El dark mode se guarda en localStorage del navegador

